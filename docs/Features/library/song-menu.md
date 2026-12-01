---
sidebar_position: 3
slug: /docs/features/library/song-menu
title: Song and item menus
description: "Everything in the long-press menu of a song, album, artist or playlist, and the download button's states."
---

Long press a song, album, artist or playlist anywhere to open its menu. The item lifts out of the
list and the menu slides up under it. In the full player, the **more** button opens the playing
song's menu.

## Song menu

The top row:

| Button | What it does |
|--------|--------------|
| **Dislike** / **Like** | See [Likes and dislikes](./likes-and-dislikes.md) |
| **Share** | Shares the song's link (not for device songs) |
| **Download** | See below |

Then:

- **Play next**: right after the playing song (not shown in the full player).
- **Add to queue**: at the end (not shown in the full player).
- **Add to playlist**: a list of your playlists, newest first, with a button to create a new one.
  Adding a song a playlist already has tells you so.
- **Start radio**: plays songs like this one.
- **Go to album**, and the song's artists (with several, you pick one).
- **Details**: [MusicBrainz details](./details.md) of the song.
- **Edit**: [your own title, artists, cover and playback range](./editing.md).
- Actions of the list you're in, such as **Remove from playlist** or **Delete from history**.
- **Export to file** (YouTube Music and server songs): saves a downloaded song as a
  [tagged audio file](../offline/downloads.md#exporting-a-song-to-a-file). Grayed out until the
  song is downloaded.

YouTube songs found without an album or artist id look them up when you tap **Go to album** or an
artist, with a spinner while they do. Device songs whose album or artist isn't known show those
rows grayed out.

### The download button

Its label follows the song's state:

| State | Tap |
|-------|-----|
| **Download** | Downloads the song |
| **Cached** | Move the cached copy to your downloads, or remove it from the cache. If the cached copy is worse than the download quality set now, the song is downloaded again. |
| **Downloading** | Asks to stop the download |
| **Paused** | Stop, or **Resume** |
| **Downloaded** | Asks to delete the download; the song can still be streamed |

## Album, artist and playlist menus

Long press an album, artist or playlist card:

- **Play**, **Shuffle**, **Play next**, **Add to queue**
- **Add to playlist**: every song of the item
- **Share**
- **Details** (albums and artists): [MusicBrainz details](./details.md)
- **Edit**: [your own name and picture](./editing.md)
- **Export playlist** for local playlists, see [Import and export](./import-and-export.md)
- **Delete playlist** for local playlists and your own YouTube Music and server ones

<div className="screens">

![Album long-press menu](../img/album-menu.webp) ![Artist long-press menu](../img/artist-menu.webp) ![Playlist long-press menu](../img/playlist-menu.webp)

</div>

## Page menus (⋮)

The ⋮ button on an item's own page:

| Page | Buttons | Rows | Switches |
|------|---------|------|----------|
| Album | Play, Bookmark, Share | Shuffle, Play next, Add to queue, Go to artist, Statistics, Edit | Reorder (device albums), Download |
| Artist | Play, Follow, Share | Shuffle, Play next, Add to queue, Details, Statistics, Edit | |
| Playlist | Add next, Add last, Save (YouTube Music: add to your library), Share | Edit playlist, Export playlist (local), Delete playlist (your own) | Unlock to move songs, Remove songs, Search bar, Download |

A playlist's menu also has its [chips](./playlists.md#searching-and-filtering-a-playlist). On wide
screens, buttons already shown in the page's bar aren't repeated.

**Download** shows [download buttons](../offline/downloads.md#download-buttons) over the songs.
