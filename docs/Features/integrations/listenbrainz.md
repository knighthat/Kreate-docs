---
sidebar_position: 4
slug: /docs/features/integrations/listenbrainz
title: ListenBrainz
description: "Send what you listen to to your ListenBrainz history: sign in, sources, unsent listens and server scrobbling."
---

Kreate can add the songs you play to your [ListenBrainz](https://listenbrainz.org) history. It's
in every build, and off until you turn it on.

## Setting it up

1. Open **Settings → Network → Integrations → Configure ListenBrainz**.
2. Turn on **Send listens to ListenBrainz**.
3. Tap **Sign in** and paste the **user token** shown on your ListenBrainz settings page.

Tap your account row to sign out. Each [profile](../account/profiles.md) signs in on its own.

## What is sent

- The song you're playing now, as soon as it plays.
- A **listen**, once you've played half of the song or 4 minutes of it, whichever comes first.
  Pauses, loading and seeking don't count.

A listen carries the song's title, artists, album and length. A song without a title or an artist
isn't sent. A song with a [playback range](../library/editing.md#playback-range) counts as the
whole song's length.

[Pausing history](../account/history.md) only stops Kreate's own history; listens are still sent.
Turn the main switch off to stop sending.

## Sources

| Switch | Default |
|--------|---------|
| **YouTube Music** | On |
| **OpenSubsonic** | Off |
| **On device** | On |

**OpenSubsonic** is off because many servers can pass your plays on to ListenBrainz themselves.

### Songs sent twice

Kreate also [reports plays to your server](../sources/opensubsonic.md#reporting-plays). If your
server forwards them to ListenBrainz and Kreate sends them too, each song may show up twice. So
turning the **OpenSubsonic** switch on while plays are reported asks first:

| Button | What it does |
|--------|--------------|
| **Enable anyway** | Turns the switch on and keeps reporting to the server |
| **Use this instead** | Turns the switch on and stops reporting to the server |
| **Close** | Changes nothing |

## Unsent listens

Without a network, or when ListenBrainz can't be reached, listens are kept on the device and sent
later. While some are waiting, the page shows **Unsent listens** with their number; tap it to send
them now.

Signing out or [resetting the settings](../reference/reset-and-cleanup.md#reset-to-default)
deletes listens that haven't been sent. They aren't included in backups.

## Messages

A message *Couldn't send listens* says why, at the bottom of the screen, or as a notification in
the **Scrobbler** category while Kreate isn't on screen.

| Reason | What to do |
|--------|------------|
| *no network* | Nothing; they're sent once you're back online |
| *ListenBrainz rejected the token* | Tap **Token rejected** on the page and enter a new one |
| *email not verified* | ListenBrainz wants your email confirmed: tap **Verify** |
| *too many requests, try later* | Nothing; they're sent later |
