---
sidebar_position: 4
slug: /docs/features/library/albums-and-artists
title: Album and artist pages
description: "Album and artist pages: the page button, bookmarking albums, following artists and reordering device albums."
---

## Album page

The header takes its color from the album cover and shows the cover, name, artist, song count,
total length and description. Tap the artist line to open the artist. Scrolling shrinks the header
into the top bar.

<div className="screens">

![Album page, header tinted orange from its cover](../img/album-details.webp) ![Album page, header tinted gray-blue from its cover](../img/album-details-2.webp) ![Album page, header tinted blue from its cover](../img/album-details-3.webp)

</div>

- The **page button** before ⋮ plays, shuffles, plays next or adds the album to the queue. Pick
  which under **Settings → General → Albums → Page button** (default Play).
- **Bookmark** keeps the album: on YouTube Music it's saved to your library (when signed in), on a
  server it's starred, otherwise it's kept on the device. The **Bookmarked** chip on the Albums
  tab shows these.
- Tracks are numbered by position.

### Reordering a device album

Device albums can be put in your own order: turn on **Reorder** in the ⋮ menu, then drag the
handles. Long press **Reorder** to go back to the album's own order.

## Artist page

The artist's picture fills the top of the page and blurs as you scroll. The top bar shows the name
and, for YouTube Music artists, the monthly audience.

<div className="screens">

![Artist page with the albums and songs sections](../img/artist-details.webp) ![Artist page, picture filling the top](../img/artist-details-2.webp) ![Artist page with a city picture](../img/artist-details-3.webp)

</div>

Sections depend on the source: top songs, albums, singles and more. **See more** opens the full
list. A server artist's **See more** lists every song by the artist; **Play** and **Shuffle** there
start at once while the rest loads. That list's sheet has **Search bar** and **Download** switches; the bar has
[fuzzy search](./fuzzy-search.md).

- The **page button** before ⋮: **Settings → General → Artists → Page button** (default Play).
- **Follow**: subscribes on YouTube Music (signed in), stars on a server, otherwise kept on the
  device. The **Followed** chip on the Artists tab shows these.

## Opening animations

Albums and artists grow out of the card you tapped, with the card's picture standing in until the
full-size one loads.

## Bookmark and follow failures

A bookmark or follow flips at once. If the source refuses it, it flips back and a message tells
you why.
