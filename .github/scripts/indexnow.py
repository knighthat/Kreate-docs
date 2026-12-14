"""Tell IndexNow (Bing, DuckDuckGo via Bing, Yandex, Seznam...) which pages changed.

Usage: indexnow.py <state file> [--all]

Reads the live sitemap and submits the pages that are new, or whose <lastmod> changed,
since the sitemap saved in <state file> by the previous run. Without a state file (first run)
or with --all, every page is submitted. The state file is then rewritten with the current sitemap.

The key is the name of the static/<32 hex>.txt file, which the site serves at its root
so search engines can check that the submission comes from the site's owner.
"""
import json
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

SITE = "https://kreate.knighthat.me"
HOST = "kreate.knighthat.me"
ENDPOINT = "https://api.indexnow.org/indexnow"
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
MAX_URLS = 10_000  # IndexNow limit per request
USER_AGENT = "kreate-docs-indexnow"


def find_key() -> str:
    keys = [p.stem for p in Path("static").glob("*.txt") if re.fullmatch(r"[0-9a-f]{32}", p.stem)]
    if len(keys) != 1:
        sys.exit(f"Expected exactly one static/<32 hex>.txt key file, found {len(keys)}")
    return keys[0]


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()


def read_sitemap() -> dict[str, str]:
    """URL -> lastmod ('' when the page has none)."""
    root = ET.fromstring(fetch(f"{SITE}/sitemap.xml"))
    return {
        url.findtext("s:loc", namespaces=NS).strip(): (url.findtext("s:lastmod", "", NS) or "").strip()
        for url in root.findall("s:url", NS)
    }


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        sys.exit(__doc__)
    state = Path(args[0])
    submit_all = "--all" in sys.argv

    key = find_key()

    # Make sure the deployed site serves the key, or IndexNow rejects the request.
    if fetch(f"{SITE}/{key}.txt").decode().strip() != key:
        sys.exit(f"{SITE}/{key}.txt doesn't contain the key")

    current = read_sitemap()
    previous = {} if submit_all or not state.exists() else json.loads(state.read_text())
    changed = [url for url, lastmod in current.items() if previous.get(url) != lastmod]

    if not changed:
        print("No new or changed pages.")
    else:
        print(f"Submitting {len(changed)} page(s):", *changed, sep="\n  ")
        for i in range(0, len(changed), MAX_URLS):
            body = json.dumps({
                "host": HOST,
                "key": key,
                "keyLocation": f"{SITE}/{key}.txt",
                "urlList": changed[i:i + MAX_URLS],
            }).encode()
            req = urllib.request.Request(
                ENDPOINT,
                data=body,
                headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": USER_AGENT},
            )
            try:
                with urllib.request.urlopen(req, timeout=30) as resp:
                    print(f"IndexNow answered {resp.status}")  # 200 OK, 202 Accepted (key check pending)
            except urllib.error.HTTPError as e:
                sys.exit(f"IndexNow answered {e.code}: {e.read().decode(errors='replace')}")

    # Only remember the sitemap once it was submitted, so failed pages are retried next time.
    state.parent.mkdir(parents=True, exist_ok=True)
    state.write_text(json.dumps(current, indent=0, sort_keys=True))


if __name__ == "__main__":
    main()
