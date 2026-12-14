---
sidebar_position: 1.5
slug: /docs/features/library/sorting
title: Sorting
description: "Sort the home tabs, playlists and the Liked, Disliked and Downloaded pages by one field or several, in either direction."
---

Lists with an arrow button can be turned around, and most of them can be sorted.

| Do this | What happens |
|---------|--------------|
| **Tap** the arrows | The list runs the other way |
| **Long press** the arrows | The **Sort by** sheet opens |

## The Sort by sheet

Tap a field to turn it on or off. You can use several at once: the list goes by the first one, items
that tie go by the second, and so on. Drag a field's icon to change which comes first. Changes apply
at once.

Items with nothing to sort by, such as a song without an album when sorting by **Album**, come last
in both directions.

Sorting by a play time reads your [history](../account/history.md), so the arrows may spin for a
moment.

## Home tabs

On the [Songs, Albums, Artists and Playlists tabs](./home.md), the arrows are beside the search bar.
Each tab keeps its own fields and direction, and starts by name, A to Z.

| Tab | Fields |
|-----|--------|
| **Songs** | Title, Artists, Album, Track number, Duration, Explicit, Source, Date liked, Total play time, Relative play time |
| **Albums** | Title, Artists, Year, Song count, Explicit, Source, Date bookmarked, Total play time |
| **Artists** | Name, Song count, Source, Date followed, Total play time |
| **Playlists** | Name, Source, Monthly, Date created, Date updated, Song count |

**Total play time** is how long you've listened in all. **Relative play time** is that time over the
song's length, so roughly how many times you've heard it.

Albums, artists and playlists from your accounts are sorted together with the ones on the device.
Where the source doesn't say something, such as your play time or a date, the items on the device
come first. Pinned playlists always stay on top.

**Add to playlist** menus list playlists in the order of the Playlists tab.

With [fuzzy search](./fuzzy-search.md) on, items containing what you typed come first in this order,
then the closest matches.

## Playlists

The arrows are before ⋮ on a playlist's page. With no field on, the songs follow the playlist's own
order, and a tap on the arrows flips it.

| Playlist | Fields |
|----------|--------|
| **Local** | Every field of the Songs tab |
| **OpenSubsonic** | Title, Artists, Album, Track number, Duration, Explicit |
| **YouTube Music** | Title, Artists, Album, Duration, Explicit |

- The direction is one setting for all playlists. The fields are kept per kind of playlist, in the
  three rows above.
- On a YouTube Music playlist both the tap and the long press need every song loaded, so Kreate asks
  to load the rest first.
- Sorting only changes what you see. It doesn't rearrange the playlist, and the arrows are off while
  you [move or remove songs](./playlists.md#moving-and-removing-songs).

## Liked, Disliked and Downloaded

| Page | Starts by | Fields |
|------|-----------|--------|
| **Liked** | Date liked, newest first | Every field of the Songs tab |
| **Disliked** | Date disliked, newest first | Title, Artists, Album, Track number, Duration, Explicit, Source, Date disliked |
| **Downloaded** | Date downloaded, newest first | Date downloaded, Title, Artists, Album, Duration, Source, File size |

These pages don't keep your choice: it starts over when you open them again.

## Songs by an artist

The **Songs by** page of an [OpenSubsonic](../sources/opensubsonic.md) artist has the same fields as
an OpenSubsonic playlist. With none on, the songs follow the server's order. The choice isn't kept.

## History

[History](../account/history.md) is grouped by day, so its button only switches between newest and
oldest first.
