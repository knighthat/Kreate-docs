"""Post newly added blog posts to a Discord webhook.

Usage: blog_webhook.py <file.md> [<file.md> ...]
Requires DISCORD_WEBHOOK_BLOGS in the environment.
"""
import json
import os
import re
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

import yaml

SITE = "https://kreate.knighthat.me"
WORDS_PER_MINUTE = 300  # Docusaurus default
DEFAULT_COLOR = 9321923
# First matching tag wins, so order is priority.
TAG_COLORS = {
    "release": 0x3BA55D,
    "update-progress": 0xFAA61A,
    "news": DEFAULT_COLOR,
}
FILENAME = re.compile(r"^(\d{4})-(\d{2})-(\d{2})(?:-(.+))?$")


def frontmatter(path: Path) -> dict:
    m = re.match(r"^---\n(.*?)\n---", path.read_text(encoding="utf-8"), re.S)
    return yaml.safe_load(m.group(1)) if m else {}


def reading_time(path: Path) -> int:
    """Minutes to read the post body (frontmatter, imports and code fences excluded)."""
    text = re.sub(r"^---\n.*?\n---", "", path.read_text(encoding="utf-8"), count=1, flags=re.S)
    text = re.sub(r"```.*?```", "", text, flags=re.S)
    text = re.sub(r"^(import|export)\s.*$", "", text, flags=re.M)
    return max(1, round(len(text.split()) / WORDS_PER_MINUTE))


def tag_color(meta: dict) -> int:
    tags = {t if isinstance(t, str) else t.get("label") for t in meta.get("tags") or []}
    return next((c for t, c in TAG_COLORS.items() if t in tags), DEFAULT_COLOR)


def post_url(path: Path, meta: dict) -> str | None:
    m = FILENAME.match(path.stem)
    if not m:
        return None
    year, month, day, name = m.groups()
    slug = str(meta.get("slug") or name or "").strip("/")
    return f"{SITE}/blog/{year}/{month}/{day}/{slug}".rstrip("/")


def load_yaml(path: Path) -> dict:
    return yaml.safe_load(path.read_text(encoding="utf-8")) if path.exists() else {}


def author_embed(meta: dict, known: dict) -> dict | None:
    """Discord supports one author block: first author's profile, all names."""
    authors = []
    for a in meta.get("authors") or []:
        authors.append(known.get(a, {"name": a}) if isinstance(a, str) else a)
    if not authors:
        return None
    first = authors[0]
    author = {"name": ", ".join(str(a.get("name", "")) for a in authors if a.get("name"))}
    if first.get("url"):
        author["url"] = first["url"]
    if first.get("image_url"):
        author["icon_url"] = first["image_url"]
    return author if author["name"] else None


def send(webhook: str, embed: dict) -> None:
    req = urllib.request.Request(
        webhook,
        data=json.dumps({"embeds": [embed]}).encode(),
        headers={"Content-Type": "application/json", "User-Agent": "kreate-docs-blog-webhook"},
    )
    urllib.request.urlopen(req).read()


def main() -> None:
    webhook = os.environ["DISCORD_WEBHOOK_BLOGS"]
    for arg in sys.argv[1:]:
        path = Path(arg)
        meta = frontmatter(path)
        url = post_url(path, meta)
        if not url or not meta.get("title"):
            print(f"skip {path}: no title or date-prefixed filename")
            continue

        embed = {
            "title": str(meta["title"]),
            "url": url,
            "description": " ".join(str(meta.get("description", "")).split()),
            "color": tag_color(meta),
        }
        blog_dir = path.parent
        author = author_embed(meta, load_yaml(blog_dir / "authors.yml"))
        if author:
            embed["author"] = author

        embed["fields"] = [{"name": "Reading time", "value": f"{reading_time(path)} min read", "inline": True}]
        embed["footer"] = {"text": "Kreate Blog"}
        embed["timestamp"] = datetime.now(timezone.utc).isoformat()

        image = meta.get("image")
        if image:
            embed["image"] = {"url": image if image.startswith("http") else SITE + image}
        send(webhook, embed)
        print(f"posted {url}")


if __name__ == "__main__":
    main()
