---
sidebar_position: 7
slug: /docs/features/library/editing
title: Editing songs, albums and artists
description: "Give a song, album or artist your own title, artists and picture, or play only part of a song, without changing the source."
---

You can give any song, album or artist your **own** title or name, artists and picture, and pick
which part of a song plays. Your changes apply only to your profile and never change the source.

Open **Edit** from:

- a song's menu,
- the ⋮ menu of an album or artist page,
- the long-press menu of an album or artist.

## Fields

<div className="screens">

![Edit song screen with picture, title and artists](./img/edit-song.webp) ![Edit album screen with picture, title and artists](./img/edit-album.webp) ![Edit artist screen with picture and name](./img/edit-artist.webp)

</div>

| Field | Notes |
|-------|-------|
| **Title** / **Name** | |
| **Artists** | One artist per line (songs and albums) |
| **Picture** | Tap the pencil over the picture to choose an image from your device |
| **Playback range** | Songs only, see [below](#playback-range) |

Each field has **Use original** to go back to the source's value.

The top bar has **Reset** (drop your unsaved changes) and **Apply**. Leaving with unsaved changes
asks first.

## Playback range

Skip a long intro or cut off the silence at the end: drag the two ends of the **Playback range**
slider, in whole seconds. The times under it show where the song starts and stops.

- Once you tap **Apply**, the song plays only that part, including where it's already queued.
- The player's position and length count from the new start. Synced lyrics stay in step.
- Scrobbling ([ListenBrainz](../integrations/listenbrainz.md), [Last.fm](../integrations/lastfm.md) and your server) still
  counts it as the whole song.
- The audio itself isn't cut. Song lists, [exported files](../offline/downloads.md#exporting-a-song-to-a-file)
  and exported playlists ignore the range.
- Songs of unknown length have no slider.

## Items you haven't kept yet

Editing a YouTube Music or server item that isn't in your library yet fetches it when the screen
opens. It's stored, with your changes, only when you tap **Apply**.

## Backups

Pictures you chose are included in [backups](../backup/backup-and-restore.md).
