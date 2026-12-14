---
sidebar_position: 5
slug: /docs/features/sources/jellyfin
title: Jellyfin servers
description: "Connect a Jellyfin server: sign-in, self-signed certificates, sync, quality and downloads."
---

Kreate plays the music on your own **Jellyfin** server.

Settings: **Settings → Network → Configure Jellyfin**.

<div className="screens">

![Jellyfin settings page, signed in to a Jellyfin server](../img/configure-jellyfin.webp)

</div>

## Connecting

1. Turn on the page's main switch. While it's off, the server is never contacted.
2. Tap **Sign in**:
   - **Server address**, starting with `https://` or `http://`. If the server is served under a
     path, include it.
   - Your **username** and **password**.
3. The **Server** row then shows whether the server is online, and its version.

Kreate keeps the sign-in the server gives back, never your password. Changing the server address
forgets it, so sign in again. **Sign out** on the sign-in page removes the saved username and
sign-in; the address stays.

You can also sign in during the [setup wizard](../../Getting-started/first-launch.md#4-sign-in).

## Self-signed certificates

A certificate from your own certificate authority works without this once that authority is
installed on the device.

If your server uses a certificate it signed itself, turn on **Allow self-signed certificate** and
accept the certificate Kreate shows you. It works as it does for
[OpenSubsonic servers](./opensubsonic.md#self-signed-certificates): only that certificate is
accepted from then on, and Kreate asks again if the server presents a different one.

![Trust this certificate? dialog showing who the certificate is issued to, its validity dates and SHA-256 fingerprint](../img/trust-certificate.webp)

## Sync

| Setting | Default | Choices |
|---------|---------|---------|
| **Sync songs** | On | Favorite songs on the server mark the same songs liked in your library |
| **Sync playlists** | On | Your server playlists show in the Playlists tab |
| **Sync albums** | All | Off · Liked only · All |
| **Sync artists** | All | Off · Liked only · All |

While song sync is on, liking a song in Kreate makes it a favorite on the server. A dislike stays on
your device and only removes the favorite. **Bookmark** on an album and **Follow** on an artist use
the server's favorites too.

## Playback

| Setting | Default | What it does |
|---------|---------|--------------|
| **Direct play** | On | Streams songs without keeping them in the song cache. When the song cache is off, songs always stream directly. |
| **On Wi-Fi** | Original | Quality on unmetered networks |
| **On mobile data** | High | Quality on metered networks |
| **Report plays to the server** | On | See [below](#reporting-plays) |

| Quality | What you get |
|---------|--------------|
| Low | Converted by the server to 64 kbps |
| Medium | Converted by the server to 128 kbps |
| High | Converted by the server to 320 kbps |
| Original | The file as it is |

With **Direct play** off, a song that's in the cache keeps the quality it was first played at.

[Even out loudness](../playback/loudness.md) uses the server's normalization gain.

## Downloads

Songs download in the quality set for your network. A song downloaded below **Original** plays at
that quality, and can't be
[exported to a file](../offline/downloads.md#exporting-a-song-to-a-file).

## Reporting plays

With **Report plays to the server** on, Kreate tells your server which song is playing, and counts a
play once you've heard half of the song or 4 minutes of it. Plays the server didn't receive are kept
and sent later.

Jellyfin songs can also go to [ListenBrainz](../integrations/listenbrainz.md), with its **Jellyfin**
switch (off by default), and show on [Discord](../integrations/discord.md). If your server already
forwards plays to ListenBrainz, leave the switch off, or they're
[sent twice](../integrations/listenbrainz.md#songs-sent-twice).

In the Patreon build, they can go to [Last.fm](../integrations/lastfm.md) the same way.

## Browsing and playlists

- **Search** finds the server's songs, albums, artists and playlists.
- An artist's page shows their albums, then all their songs.
- **Start radio** on a server song plays the server's *instant mix*.
- You can add songs to a server playlist and make new ones. Renaming, editing and deleting server
  playlists isn't possible from Kreate.

## Proxy

The page has its own proxy settings, see [Proxy](./proxy.md#proxy).

## Limits

- Jellyfin items can't be shared.
- Jellyfin isn't in Android Auto or voice search yet.
