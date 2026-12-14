---
id: jellyfin-client
title: A Jellyfin music client
sidebar_label: Jellyfin music client
description: "Kreate is an open-source Jellyfin music client, on Android today: stream your Jellyfin music library next to YouTube Music, OpenSubsonic servers and local files."
slug: /docs/jellyfin-client
sidebar_position: 3
keywords:
  - Jellyfin music client
  - Jellyfin music app
  - Jellyfin Android music player
  - Jellyfin music player
  - self-hosted music player
  - Android music player
---

Keeping your music on Jellyfin? Kreate is an open-source **Jellyfin music client**: it plays the
music on your **Jellyfin** server and puts it in **one library** with YouTube Music,
[OpenSubsonic servers](./opensubsonic-client.md) and the files on your device.

Kreate runs on **Android** today, with more platforms planned.

<div className="screens">

![Jellyfin settings page, signed in to a Jellyfin server](../Features/img/configure-jellyfin.webp)

</div>

## Why Jellyfin users pick Kreate

- **A music player, not a video app.** Kreate is built for listening: queue, synced
  [lyrics](../Features/playback/lyrics.md), [sleep timer](../Features/playback/sleep-timer.md),
  [statistics](../Features/account/statistics.md) and a player made for music.
- **Your server, side by side with everything else.** Jellyfin songs sit in the same lists, queue,
  playlists and statistics as YouTube Music, OpenSubsonic and device songs.
- **Your password isn't stored.** Kreate keeps only the sign-in your server gives back.
- **Self-signed certificates, done safely.** Kreate shows the certificate and asks before trusting
  it, then accepts only that one and warns you if it changes.
- **Two-way favorites.** Favorite songs on the server show as liked in Kreate, and liking a song in
  Kreate makes it a favorite. Albums, artists and playlists sync too.
- **Quality per network.** Original, 320, 128 or 64 kbps, set separately for Wi-Fi and mobile data;
  the server converts the file.
- **Loudness.** [Even out loudness](../Features/playback/loudness.md) uses the server's
  normalization gain.
- **Instant mix.** Start radio on a Jellyfin song to play the server's instant mix.
- **Offline.** [Download songs](../Features/offline/downloads.md) from your server for offline
  listening.
- **Play reporting.** Kreate tells your server what you play, keeps plays it couldn't send and sends
  them later. [ListenBrainz](../Features/integrations/listenbrainz.md) and
  [Discord](../Features/integrations/discord.md) work with Jellyfin songs too.
- **Open source.** Kreate is free software under the GPL 3.0 or later.

## Kreate at a glance

| | Kreate |
| --- | --- |
| **Server** | Jellyfin, including servers under a path |
| **Sign-in** | Username and password; only the server's sign-in is kept |
| **Certificates** | Trusted CAs, or a self-signed certificate you accept once |
| **Sync** | Favorite songs, albums, artists and playlists |
| **Quality** | Original, 320, 128 or 64 kbps; set separately for Wi-Fi and mobile data |
| **Loudness** | Server normalization gain |
| **Play reporting** | To your server, and optionally ListenBrainz or Last.fm (Patreon build) |
| **Other sources** | YouTube Music, OpenSubsonic servers, local audio files; more to come |
| **Platforms** | Android phones, tablets and foldables; more platforms planned |
| **License** | GPL 3.0 or later |

## Good to know

- You can add songs to a Jellyfin playlist and create new ones, but not rename, edit or delete
  them from Kreate yet.
- Jellyfin items can't be shared yet.
- Jellyfin isn't in Android Auto or voice search yet.
- Kreate is in **beta**. Beta builds are available on Patreon; once the beta is over, Kreate is
  free for everyone.

## Get started

1. [Choose your build](../Installation/choosing-your-build.md) and
   [install the APK](../Installation/installing-the-apk.md).
2. Open **Settings → Network → Configure Jellyfin** and sign in, or sign in during the
   [setup wizard](../Getting-started/first-launch.md). The full guide is in
   [Jellyfin servers](../Features/sources/jellyfin.md).
3. Learn how sources share one library in [How sources work](../Features/sources/overview.md).
