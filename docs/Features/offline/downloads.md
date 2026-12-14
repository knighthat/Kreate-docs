---
sidebar_position: 1
slug: /docs/features/offline/downloads
title: Downloads
description: "Download songs for offline listening, follow progress in notifications and manage the download queue."
---

Download YouTube Music and server songs to listen without a connection. Downloads are kept until you
delete them, separate from the [song cache](./storage.md#song-cache).

## Downloading

- A song: **Download** in its menu.
- A cached song: tap **Cached** in its menu and move it to your downloads. If the cached copy is
  worse than the download quality set now, the song is downloaded again in the better quality.

The button in the song menu shows where the song stands:

![Song menu button in its four states: Download, Downloading, Downloaded and Cached](./img/download-states.webp)

Downloads use the stream quality of the song's source for the current network.

Downloaded songs show a **downloaded** badge, cached ones a **cached** badge.

Deleting a download leaves a song you've played or added to a playlist in your library.

## Download buttons

To handle many songs without opening each menu, turn on the **Download** switch in the sheet of
the Songs tab, a playlist, an album, a server artist's list of songs, or the queue. A button appears over each YouTube Music and server song's cover (in place of the number on
album tracks):

| The song is | Tap to |
|-------------|--------|
| Not downloaded | Download it |
| Cached | Move it to your downloads, or remove it from the cache |
| Downloading or waiting | Cancel (a ring fills while it downloads and spins while it waits) |
| Paused | Resume |
| Downloaded | Delete the download |

The switch turns off while you move or remove songs.

## Notifications

Downloads show in notifications, grouped as downloading, downloaded and failed:

| Group | Buttons |
|-------|---------|
| Downloading | **Pause**, **Cancel** (**Resume** once paused) |
| Downloaded | **Play**, **Next**, **Queue** |
| Failed | **Retry** |

A download waiting for Wi-Fi or for the battery says so.

## The Downloaded page

**Account → Downloaded**:

- A **storage bar** with this profile's downloads, every profile's downloads and the size limit.
- **In progress**: the running download and the next in line; **See more** opens the
  [download queue](#the-download-queue).
- Every downloaded song with its size and quality, newest first. Tap the button in the bar to flip
  the order, long press it to [sort by something else](../library/sorting.md#liked-disliked-and-downloaded).
- A search bar above the songs matches title, artists or album, with
  [fuzzy search](../library/fuzzy-search.md) if you like.
- Tap a song to play the list from it.

The sheet has **Play**, **Shuffle**, **Add next**, **Add last**,
[source chips](../library/home.md#source-chips), the **Disliked** chip (disliked songs are hidden
at first) and **Delete all** (only what's shown when searched or filtered; asks first).

## The download queue

Every unfinished download in the order asked for, failed ones last. Each cover shows the state:
progress ring with percent, hourglass (waiting), pause, or warning. Above the title: bytes of total,
*Next in line*, *Paused at 40%*, or why it failed.

Tap a download to pause, resume or retry it; **Cancel** at the end of the row stops it.

## Settings

**Settings → Data → Downloads**:

| Setting | Default | What it does |
|---------|---------|--------------|
| **Downloads at once** | 2 | The others wait |
| **Download retries** | 5 | A failing download is tried this many more times before it fails |
| **Only download on Wi-Fi** | Off | Downloads wait for an unmetered network |
| **Download on low battery** | On | Off: all downloads pause while the battery is low |
| **Download lyrics** | Off | Keeps a song's lyrics from your lyrics source once it's fully downloaded |

The space downloads may take is set under [Storage](./storage.md#song-downloads).

## Exporting a song to a file

A downloaded song can be saved as an ordinary audio file, to use in another app or on another
device: open its [menu](../library/song-menu.md), tap **Export to file** and choose where to save
it. The suggested name is *Artists - Title*. Songs are exported one at a time.

The file is tagged with the title, artists, album, album artist, track number, year, lyrics (synced
ones as line-timed LRC), MusicBrainz recording and cover:

- tags the file already has are kept, and only missing ones are filled in;
- values you [edited](../library/editing.md) in Kreate replace the file's;
- loudness and source link tags are never added or changed.

On Android 10 and newer, Opus audio downloaded as WebM is saved as an `.opus` file, without
re-encoding. Older versions keep the downloaded format.

## Profiles

Each profile has its own downloads. A song downloaded by two profiles is stored once; deleting it
from one profile keeps the file for the other.

## Covers

A downloaded song's cover is saved with it, so it shows offline too.
