---
id: intro
title: What is Kreate
description: "What Kreate is: one music library for files on your device, YouTube Music and your own OpenSubsonic server."
slug: /docs
sidebar_position: 0
---

Kreate is a music player for Android that puts three kinds of music in **one library**:

- **Music files on your device**, found by a background scan.
- **YouTube Music**, with or without signing in.
- **Your own OpenSubsonic server**, such as Navidrome.

Songs from every source sit side by side in the same lists, play in the same queue and count
toward the same history and statistics.

Coming from another app or running your own server? See Kreate as a
[YouTube Music alternative](./Why-Kreate/youtube-music-alternative.md), an
[OpenSubsonic client](./Why-Kreate/opensubsonic-client.md) and a
[Jellyfin music client](./Why-Kreate/jellyfin-client.md).

<div className="screens">

![Full player](./Features/img/player.webp) ![Songs tab](./Features/img/songs.webp) ![Lyrics](./Features/img/lyrics.webp)

</div>

## What Kreate does

| Area | Highlights |
|------|------------|
| [Library](./Features/library/home.md) | Songs, Albums, Artists and Playlists tabs, filters by source, search across sources |
| [Playlists](./Features/library/playlists.md) | Playlists on the device, on YouTube Music and on your server; reorder, remove, edit, delete |
| [Player](./Features/playback/player.md) | Full player with Player, Lyrics and Queue pages; shuffle, repeat, play next, radio |
| [Lyrics](./Features/playback/lyrics.md) | Synced lyrics, word by word when the source has them, from four sources |
| [Loudness](./Features/playback/loudness.md) | Evens out the volume, using your server's ReplayGain and measuring local files |
| [Sleep timer](./Features/playback/sleep-timer.md) | Minutes or end of song, controllable from its notification |
| [Downloads](./Features/offline/downloads.md) | Download songs for offline listening and export them as tagged files; streamed songs are cached |
| [History and statistics](./Features/account/statistics.md) | Every play kept on the device, with charts and top lists |
| [Profiles](./Features/account/profiles.md) | Each profile has its own library and settings |
| [ListenBrainz](./Features/integrations/listenbrainz.md) | Add what you play to your ListenBrainz history, or report it to your server |
| [Last.fm](./Features/integrations/lastfm.md) | Scrobble what you play (Patreon build) |
| [Android Auto](./Features/integrations/android-auto.md) | Browse your library and use voice search in the car |
| [Backup](./Features/backup/backup-and-restore.md) | Save everything to one file; import from the old Kreate app |

## Privacy

Your history, statistics, likes and settings are kept **on your device**. Backups never hold
passwords or sign-ins; those are only sent to the service they sign you in to.

What you play leaves the device only where a feature sends it, for example
[ListenBrainz](./Features/integrations/listenbrainz.md) and
[Last.fm](./Features/integrations/lastfm.md) (both off until you turn them on) or
[reporting plays to your own server](./Features/sources/opensubsonic.md#reporting-plays) (on once
you connect one).

## License

Kreate is free software under the **GNU General Public License v3.0 or later**. The source code
is on GitHub; **Settings → About** links to it and to the issue tracker.

:::note
Kreate is not affiliated with, funded, authorized or endorsed by YouTube, Google LLC or any of
their affiliates.
:::
