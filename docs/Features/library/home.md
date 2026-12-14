---
sidebar_position: 1
slug: /docs/features/library/home
title: Home tabs
description: "The Songs, Albums, Artists and Playlists tabs: search bar, source and filter chips, pull to refresh and each tab's actions."
---

The main screen has four tabs: **Songs**, **Albums**, **Artists** and **Playlists**. Each shows your
library from every source together.

<div className="screens">

![Songs tab](../img/songs.webp) ![Albums tab](../img/albums.webp) ![Artists tab](../img/artists.webp) ![Playlists tab](../img/playlists.webp)

</div>

## Search bar

The bar in each tab's toolbar narrows that tab as you type. Songs match on title, artists or
album, albums on title or artists, artists and playlists on name. The button in the bar empties it.
The arrows beside the bar [sort the tab](./sorting.md), and the button inside it turns on
[fuzzy search](./fuzzy-search.md), which forgives typos.

This only narrows what's on the tab. To search a whole source, use [Search](./search.md).

## Chips

Chips at the top of each tab's sheet decide what the tab shows.

### Source chips

**On device**, **YouTube Music** and **OpenSubsonic**. They show when the tab has items from two or
more sources. Tap a chip to move through three states:

| Chip | Effect |
|------|--------|
| Off | No effect. With no chip picked, every source shows. |
| Selected | Show this source (together with any other selected one) |
| **Excluded** (red, with ✕) | Hide this source |

Your source choice is kept per tab.

### Filter chips

The chips beside them have three states too:

| Chip | Effect |
|------|--------|
| Off | No effect |
| Selected | Only items that match |
| Red, with ✕ | Leave out items that match |

On Songs, **Cached** and **Downloaded** can't both be selected: selecting one turns the other off.
Filter chips stay while you move around the app and reset when the tab is closed.

Whatever the search bar and the chips leave out is also left out of the sheet's buttons.

## Pull to refresh

Pull down on a tab to fetch its live items again. On **Songs**, pulling also syncs your liked songs
from YouTube Music and your server right away, even if they were synced a moment ago. Tabs that
only show device items don't pull.

## The tab's sheet

The settings button in each tab's toolbar opens a sheet of buttons, chips and more.

### Songs

| Item | What it does |
|------|--------------|
| **Play**, **Shuffle**, **Add next**, **Add last** | Act on the songs shown |
| **Disliked** chip | Starts red, so disliked songs are hidden. See [Likes and dislikes](./likes-and-dislikes.md#disliking). |
| **Cached** chip | Songs in the song cache |
| **Downloaded** chip | Downloaded songs |
| **Recognize song** | Find out what's playing around you, see [Song recognition](./song-recognition.md) |
| **Download** switch | Puts [download buttons](../offline/downloads.md#download-buttons) over the covers |

Tapping a song plays the list from that song. With **Settings → Player → Queue → Radio from Songs**
on, a tapped song plays with songs like it instead.

### Albums

| Item | What it does |
|------|--------------|
| **Random** | Opens a random album |
| **Play** | Plays a random album |
| **Bookmarked** chip | Albums you bookmarked |

### Artists

| Item | What it does |
|------|--------------|
| **Random** | Opens a random artist |
| **Followed** chip | Artists you follow |

### Playlists

| Item | What it does |
|------|--------------|
| **Create playlist** | Makes a [new playlist](./playlists.md#creating-a-playlist) |
| **Random** | Opens a random playlist |
| **Play** | Plays a random playlist |
| **Monthly** chip | Monthly playlists (grayed out unless you have some, for example from the [old app](../backup/import-from-old-kreate.md)) |
| **Import from file** | Imports playlists from a CSV file, see [Import and export playlists](./import-and-export.md) |

Pinned playlists come first.
