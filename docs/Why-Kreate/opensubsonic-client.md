---
id: opensubsonic-client
title: An OpenSubsonic client
sidebar_label: OpenSubsonic client
description: "Kreate is an open-source OpenSubsonic client, on Android today: stream your Navidrome or other OpenSubsonic server next to YouTube Music, Jellyfin and local files."
slug: /docs/opensubsonic-client
sidebar_position: 2
keywords:
  - OpenSubsonic client
  - OpenSubsonic Android app
  - Subsonic client
  - Navidrome client
  - Navidrome Android app
  - self-hosted music player
  - Android music player
---

Running your own music server? Kreate is an open-source **OpenSubsonic client**: it plays the music
on any **OpenSubsonic-compatible server**, such as Navidrome, and puts it in **one library** with
YouTube Music, [Jellyfin](./jellyfin-client.md) and the files on your device.

Kreate runs on **Android** today, with more platforms planned.

<div className="screens">

![OpenSubsonic settings page, signed in to a Navidrome server](../Features/img/configure-opensubsonic.webp)

</div>

## Why self-hosters use Kreate

- **Your server, side by side with everything else.** Server songs sit in the same lists, queue,
  playlists and [statistics](../Features/account/statistics.md) as YouTube Music and device songs.
  A source badge shows where each one comes from.
- **Password or API key.** Sign in with a username and password, or with an API key.
- **Self-signed certificates, done safely.** Kreate shows the certificate's details and fingerprint
  and asks before trusting it. From then on only that certificate is accepted, and Kreate warns you
  if it changes.
- **Two-way sync.** Starred songs show as liked in Kreate, and liking a song in Kreate stars it on
  the server. Albums, artists and playlists sync too, all or only the ones you starred.
- **Quality per network.** Pick a quality for Wi-Fi and another for mobile data, from the original
  file down to a bitrate the server converts to.
- **ReplayGain.** [Even out loudness](../Features/playback/loudness.md) uses your server's
  ReplayGain tags.
- **Scrobbling to your server.** Kreate reports what you play, so your server's play counts stay
  right. Plays that couldn't be sent are kept and sent later, with the time they began.
- **Server playlists.** Reorder, remove songs, rename, change the description, make a playlist
  public or delete it.
- **Offline.** [Download songs](../Features/offline/downloads.md) from your server, or let streamed
  songs fill the cache.
- **Share links.** Sharing a server song, album or playlist asks your server for a share link.
- **Open source.** Kreate is free software under the GPL 3.0 or later.

## Kreate at a glance

| | Kreate |
| --- | --- |
| **Servers** | Any OpenSubsonic-compatible server, such as Navidrome |
| **Sign-in** | Username and password, or API key |
| **Certificates** | Trusted CAs, or a self-signed certificate you accept once |
| **Sync** | Starred songs, albums, artists and playlists |
| **Quality** | Original, or up to 320, 128 or 64 kbps; set separately for Wi-Fi and mobile data |
| **Loudness** | Server ReplayGain |
| **Play reporting** | To your server, and optionally [ListenBrainz](../Features/integrations/listenbrainz.md) or [Last.fm](../Features/integrations/lastfm.md) (Patreon build) |
| **Other sources** | YouTube Music, Jellyfin, local audio files; more to come |
| **Platforms** | Android phones, tablets, foldables and Android Auto; more platforms planned |
| **License** | GPL 3.0 or later |

## Get started

1. [Choose your build](../Installation/choosing-your-build.md) and
   [install the APK](../Installation/installing-the-apk.md).
2. Open **Settings → Network → Configure OpenSubsonic** and sign in. The full guide is in
   [OpenSubsonic servers](../Features/sources/opensubsonic.md).
3. Learn how sources share one library in [How sources work](../Features/sources/overview.md).

Kreate is in **beta**. Beta builds are available on Patreon; once the beta is over, Kreate is free
for everyone.
