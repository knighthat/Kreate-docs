---
sidebar_position: 1
slug: /docs/features/reference/settings
title: Settings map
description: "Every settings page, what's on it and which page explains it."
---

Every settings page and what's on it; tap a section to read about it. Settings belong to the active
[profile](../account/profiles.md) unless marked *shared*.

## General

*How the app behaves.*

| Section | Settings |
|---------|----------|
| [Updates](../../Installation/updating.md) *(shared)* | Auto update mode, Update channel (Patreon build), Check for update (GitHub and Patreon builds) |
| [Library](../sources/local-files.md) | Scan local media, Loudness analyzer, Scan interval |
| [Navigation](../customization/behavior.md#navigation) | Exit on back, Confirm exit, Open player from notification |
| [Albums / Artists / Playlists](../customization/behavior.md#page-buttons) | Page button, First button, Second button |
| [Fuzzy search](../library/fuzzy-search.md#settings) | Always fuzzy search, Minimum chars, Minimum match |
| [Picture in picture](../playback/picture-in-picture.md) | Picture in picture, Text size |
| [Privacy](../customization/behavior.md#privacy) | Screenshot sensitive data |
| [Logging](./logs-and-crashes.md) *(shared)* | Log level, Rollover size, Keep, Delete crash logs after, Export, Copy |

## Data

*Caches, downloads and the room they take.*

| Section | Settings |
|---------|----------|
| [Storage](../offline/storage.md) *(shared)* | Disk cache, Song cache, Song downloads, clearing each |
| [Downloads](../offline/downloads.md#settings) | Downloads at once, Download retries, Only download on Wi-Fi, Download on low battery, Download lyrics |
| [Images](../offline/storage.md#memory-cache) *(shared)* | Memory cache |
| [Database](./reset-and-cleanup.md#database) | Clear search history, Clear listening history, Clean up database (default profile only) |

## Player

*How songs play and what is kept of them.*

| Section | Settings |
|---------|----------|
| [Queue](../playback/playback-settings.md#queue) | Radio from Songs, Radio from search, Keep the queue, Fetch more songs, Save interval, When a song fails, Give up loading after |
| [Playback](../playback/playback-settings.md#playback) | Default repeat, Default shuffle, Default player volume, Default playback speed, Default playback pitch, Allow change in player |
| [Sound](../playback/loudness.md) | Even out loudness, Target loudness |
| [Buffering](../playback/playback-settings.md#buffering) | Load ahead, Load before playing, Keep what was played |
| [Sleep timer](../playback/sleep-timer.md#settings) | Remove button, Add button |
| [History](../account/history.md) | Pause history, Minimum play time |
| [Lyrics](../playback/lyrics.md#settings) | Lyrics source, Preferred timing, Always fetch lyrics, Add paddings to lyrics, Centered lyrics, Text size |
| [Android Auto](../integrations/android-auto.md) | Tapping an album / an artist / a playlist, Voice search |

## UI

*Theme, language and what you interact with.*

| Section | Settings |
|---------|----------|
| [Theme](../customization/appearance.md#theme) | Theme, Presets (with the Presets theme), Contrast |
| [Language](../customization/appearance.md#language) | Language, Translate this language, Request new language |
| [Layout](../customization/appearance.md#layout) | Icon only, Playlist initial, Binary units |
| [Font](../customization/appearance.md#font) | App font, Lyrics font |
| [Song, Album, Artist, Playlist](../customization/appearance.md#thumbnails) | Thumbnail roundness, Apply to details page, Details page roundness, Centered texts |
| [Player](../customization/appearance.md#player-text) | Text outline, Outline lyrics, Outline queue |
| [Launcher](../customization/appearance.md#app-icon) | App icon |

## Network

*Connections, your OpenSubsonic and Jellyfin servers and YouTube Music account.*

| Section | Settings |
|---------|----------|
| [Requests](../sources/proxy.md) | Connect timeout, Read timeout, Retries |
| [Proxy](../sources/proxy.md#proxy) | Use a proxy, Server |
| Sources | Configure YouTube Music, Configure OpenSubsonic, Configure Jellyfin |
| Integrations | [Configure Discord](../integrations/discord.md) (not in the FOSS build), [Configure ListenBrainz](../integrations/listenbrainz.md), [Configure Last.fm](../integrations/lastfm.md) (Patreon build), [Configure Patreon](../../Installation/updating.md#patreon-build) (Patreon build), [Recognize songs with Shazam](../library/song-recognition.md#settings) (not in the FOSS build) |

### Configure YouTube Music

Use YouTube Music account, Sign in / channel, Sync songs / albums / artists / playlists, Region,
[Searches per second](../library/import-and-export.md#search-speed), quality On Wi-Fi / On mobile
data, Login for playback, Proxy.
See [YouTube Music](../sources/youtube-music.md).

### Configure Discord

Show activity on Discord, Sign in, YouTube Music / OpenSubsonic / On device switches, Uploaded
covers: Largest cover, On Wi-Fi / On mobile data, Show private playlists. See
[Discord](../integrations/discord.md).

### Configure ListenBrainz

Send listens to ListenBrainz, Sign in, Unsent listens, YouTube Music / OpenSubsonic / On device
switches. See [ListenBrainz](../integrations/listenbrainz.md).

### Configure Last.fm

Send listens to Last.fm, Sign in, Unsent listens, YouTube Music / OpenSubsonic / Jellyfin / On device
switches. Patreon build only. See [Last.fm](../integrations/lastfm.md).

### Configure OpenSubsonic

Main switch, Sign in (server address, password or API key), Allow self-signed certificate, Server
library sync, Direct play, quality On Wi-Fi / On mobile data, ReplayGain reference, Report plays
to the server, Proxy.
See [OpenSubsonic servers](../sources/opensubsonic.md).

### Configure Jellyfin

Main switch, Allow self-signed certificate, Sign in, Direct play, quality On Wi-Fi / On mobile
data, Report plays to the server, Sync songs / playlists / albums / artists, Proxy.
See [Jellyfin](../sources/jellyfin.md).

## Backup

*Save or restore your profiles, settings and library.* Back up, Restore (default profile only).
See [Backup and restore](../backup/backup-and-restore.md).

## Reset to default

The last row of the settings list: puts this profile's settings back to their defaults and signs
it out of everything. See [Reset and clean up](./reset-and-cleanup.md#reset-to-default).

## About

*Version, license and the open source libraries used.*

- **Version**: tap it to read what's new in your version
- **License**: GNU General Public License v3.0 or later
- **Open source licenses**: every library the app is built with, searchable, with each license's
  text
- **Source code**: the project on GitHub
- **Report issue**: report a bug or ask for a feature on GitHub

## Become a supporter

In the GitHub and FOSS builds, **Settings → Become a supporter** links to the ways to help keep the
project running:

- **Patreon**, which unlocks the [Patreon build](../../Installation/choosing-your-build.md)'s
  advanced features
- **Liberapay**, an open source, non-profit way to donate
- **Cryptocurrency**: Monero or Bitcoin, listed on the website
