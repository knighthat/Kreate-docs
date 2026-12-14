---
sidebar_position: 5
slug: /docs/features/integrations/lastfm
title: Last.fm
description: "Scrobble what you listen to to Last.fm: sign in, sources, unsent listens and server scrobbling."
---

import BuildSupport from '@components/BuildSupport';

<BuildSupport builds={['patreon']}>
In other builds, the Last.fm row says *Not available in … build*.
</BuildSupport>

Kreate can scrobble the songs you play to your [Last.fm](https://www.last.fm) profile. It's off
until you turn it on.

## Setting it up

1. Open **Settings → Network → Integrations → Configure Last.fm**.
2. Turn on **Send listens to Last.fm**.
3. Tap **Sign in**. Last.fm's page opens in your browser; approve Kreate there and you're sent back
   to the app.

Kreate never sees your Last.fm password. Tap your account row to sign out. Each
[profile](../account/profiles.md) signs in on its own.

## What is sent

- The song you're playing now, as soon as it plays.
- A **scrobble**, once you've played half of the song or 4 minutes of it, whichever comes first.
  Pauses, loading and seeking don't count.

A scrobble carries the song's title, album, length and **one artist**: the first one. If you
[edited the song's artists](../library/editing.md), your first one is sent.

Songs of 30 seconds or less aren't scrobbled, as Last.fm doesn't count them. Neither is a song
without a title or an artist. A song with a
[playback range](../library/editing.md#playback-range) counts as the whole song's length.

[Pausing history](../account/history.md) only stops Kreate's own history; scrobbles are still sent.
Turn the main switch off to stop sending.

## Sources

| Switch | Default |
|--------|---------|
| **YouTube Music** | On |
| **OpenSubsonic** | Off |
| **Jellyfin** | Off |
| **On device** | On |

**OpenSubsonic** and **Jellyfin** are off because a server may pass your plays on to Last.fm itself.

### Songs sent twice

Kreate also reports plays to your [OpenSubsonic](../sources/opensubsonic.md#reporting-plays) or
[Jellyfin](../sources/jellyfin.md#reporting-plays) server. If the server forwards them to Last.fm
and Kreate sends them too, each song may show up twice. So turning a server's switch on while plays
are reported to it asks first:

| Button | What it does |
|--------|--------------|
| **Enable anyway** | Turns the switch on and keeps reporting to the server |
| **Use this instead** | Turns the switch on and stops reporting to the server |
| **Close** | Changes nothing |

## Unsent listens

Without a network, or when Last.fm can't be reached, scrobbles are kept on the device and sent
later. While some are waiting, the page shows **Unsent listens** with their number; tap it to send
them now.

Signing out or [resetting the settings](../reference/reset-and-cleanup.md#reset-to-default)
deletes scrobbles that haven't been sent. They aren't included in backups.

## Messages

A message *Couldn't send listens* says why, at the bottom of the screen, or as a notification in
the **Scrobbler** category while Kreate isn't on screen.

| Reason | What to do |
|--------|------------|
| *no network* | Nothing; they're sent once you're back online |
| *can't reach Last.fm* or *Last.fm refused* | Nothing; they're sent later |
| *too many requests, try later* | Nothing; they're sent later |
| *Last.fm signed you out* | Tap your account row on the page and approve Kreate again |

Signing in again to the same account sends the waiting scrobbles. Signing in to another one deletes
them.
