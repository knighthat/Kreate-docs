---
sidebar_position: 3
slug: /docs/features/playback/lyrics
title: Lyrics
description: "Synced lyrics word by word or line by line, lyrics sources, lyrics from a file and lyrics settings."
---

import BuildSupport from '@components/BuildSupport';

<BuildSupport builds={['foss', 'github', 'patreon']} title='Some sources vary by build'>
**Better Lyrics** and **LyricsPlus** are only in the GitHub and Patreon builds. The FOSS build has
the other sources.
</BuildSupport>

The **Lyrics** page of the full player shows the playing song's lyrics.

## Synced lyrics

When a source has timing, lyrics follow the song:

- **Word by word**: each word fills in as it's sung.
- **Line by line**: the current line lights up.

<div className="screens">

![Lyrics page with synced lyrics](../img/lyrics.webp)

</div>

The list scrolls by itself, keeping the current line a third of the way down; drag it to look
around. **Tap a line** to jump to it.

Background vocals show as their own lines when the source marks them.

## Sources

| Source | Timing it usually has | Builds |
|--------|-----------------------|--------|
| **LRCLIB** (default) | Plain text or line by line, word by word for some songs | All |
| **Better Lyrics** | Mostly word by word | GitHub, Patreon |
| **LyricsPlus** | Mostly word by word | GitHub, Patreon |
| **YouTube Music** | Plain text, for YouTube Music songs | All |
| **Your OpenSubsonic server** | Line by line or plain text, for its own songs | All |

Kreate asks one source at a time, once the Lyrics page is on screen.

The server's source is named after its software, like *Navidrome*. It isn't asked by itself: pick it
with **Change source**, or set it as your **Lyrics source**. The server has to support the
OpenSubsonic `songLyrics` extension.

### Lyrics in your music files

For a song on your device, Kreate shows the lyrics stored in the file's tags, named **File tags**,
before it asks an online source. This happens when no lyrics are saved for the song yet, even with
**Always fetch lyrics** on. **Reload** and a search skip the file.

`.lrc` files next to your songs aren't read by themselves; [import](#lyrics-from-a-file) one by hand.

## The lyrics bar

The buttons above the tabs on the Lyrics page:

| Button | What it does |
|--------|--------------|
| **Change source** | Pick another source for this song, or [import lyrics from a file](#lyrics-from-a-file) |
| **Search** | Search lyrics with your own words, when the match is wrong or missing |
| **Timing** | Show the lyrics word by word, line by line or as plain text |
| **Text size** | Smaller / bigger |
| **Copy** | Copy the lyrics |

When a source has nothing, the page says so and points at **Change source**, with an **Import from
file** button.

## Lyrics from a file

Have the lyrics as a file? **Change source → Import from file** and pick it. Kreate reads:

- **`.lrc`** files, synced line by line, or word by word when the file times each word;
- **TTML** files;
- plain **text**, shown without timing.

Files up to 2 MB, in UTF-8, UTF-16 or the usual encoding of your device's language (for example
GBK, Big5, Shift_JIS, EUC-KR or Windows code pages).

Imported lyrics belong to that song and show first every time it plays, even with **Always fetch
lyrics** on; the file's name is credited under them. Picking a source in **Change source**, or a
search, shows that source instead for the moment; the **Imported file** row in the same menu goes
back to the file.

Importing another file replaces the old one. **Change source → Remove imported lyrics** drops it.

## Settings

**Settings → Player → Lyrics**:

| Setting | Default | What it does |
|---------|---------|--------------|
| **Lyrics source** | LRCLIB | Where lyrics come from first |
| **Preferred timing** | Word by word | The finest timing to show; finer lyrics are shown coarser |
| **Always fetch lyrics** | Off | On: lyrics are fetched every time they show. Off: saved lyrics are shown without fetching again. Fetched lyrics are saved either way. |
| **Add paddings to lyrics** | Off | Adds room above the first line and below the last, so they can reach the middle too. The highlighted line then stays in the middle. |
| **Centered lyrics** | Off | Centers every line across the page |
| **Text size** | 100% | Size of the lyrics text |

**Download lyrics** under **Settings → Data → Downloads** saves a song's lyrics once it's fully
downloaded, so they work offline.

A **Lyrics font** can be set under **Settings → UI → Font**.

## Picture in picture

The lyrics can follow you out of the app in a small window. See
[Picture in picture](./picture-in-picture.md).
