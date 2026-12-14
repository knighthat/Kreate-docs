---
sidebar_position: 1
slug: /docs/features/playback/player
title: The player
description: "The mini player and full player: controls, sound, background, stats for nerds, radio and the media notification."
---

## Mini player

While something is queued, the mini player sits at the bottom of the screen with the song, its
cover and play/pause.

- **Tap** it, or **drag it up**, to open the full player.
- **Drag it down** past half its height (or fling it) to stop playback and clear the queue.

## Full player

The full player slides up over the app on a blurred copy of the cover. Drag it down to close it;
lists inside it close it too when dragged down from their top.

<div className="screens">

![Full player, Player page](../img/player.webp)

</div>

It has three pages, switched by the tabs at the bottom or by swiping. It opens on **Player**, in the
middle:

| Page | What's on it |
|------|--------------|
| **Lyrics** | The song's lyrics, see [Lyrics](./lyrics.md) |
| **Player** | Cover, title and artists, like/dislike, seek bar, previous / play-pause / next, shuffle, repeat |
| **Queue** | What plays next, see [Queue](./queue.md) |

Each page has its own row of buttons above the tabs.

On the Player page:

- **Tap the artist** to open their page. With several artists, pick one from a list showing their
  pictures. A YouTube Music song may look the artist up first, with a spinner beside the name. A
  file opened from another app has no artist page.
- **Hold the cover** to change the [background](#background).

### Player page buttons

| Button | What it does |
|--------|--------------|
| **Equalizer** | Opens the system's audio effects panel (or an equalizer app you installed) |
| **Sound** | Volume, speed and pitch, see [Sound](#sound) |
| **Sleep timer** | See [Sleep timer](./sleep-timer.md). Shows the time left while it runs. |
| **More** | The playing song's [menu](../library/song-menu.md), with [Stats for nerds](#stats-for-nerds) |

### Shuffle and repeat

- **Shuffle** plays the queue in a random order. The Queue page then lists songs in the order they
  will play.
- **Repeat** cycles **off → one → all**. Repeat one and shuffle exclude each other.
- **Play next** while shuffling puts the song next in the shuffled order too.

## Sound

| Slider | Range | What it changes |
|--------|-------|-----------------|
| **Player volume** | 0 – 100% | Kreate's own volume, under the device's |
| **Device volume** | 0 – 100% | The phone's media volume, like the volume buttons |
| **Playback speed** | 25 – 500% | How fast songs play |
| **Playback pitch** | 25 – 500% | How high they sound, apart from the speed |

Changes apply at once. The reset button puts the player volume, speed and pitch back to 100%, and
leaves the device volume.

By default a change lasts until the player starts again. Turn on **Allow change in player** under
[Settings → Player → Playback](./playback-settings.md#playback) to keep it.

## Background

Hold the cover on the Player page to open **Background**:

| Slider | Default | What it changes |
|--------|---------|-----------------|
| **Blur strength** | 100% | How blurred the cover behind the player is, up to 200% |
| **Backdrop** | 20% | How much it's darkened, up to 80% |

The reset button sets the blur to 100% and removes the darkening.

If titles are hard to read over a bright cover, add a
[text outline](../customization/appearance.md#player-text).

## Stats for nerds

Open **More** in the full player and turn on **Stats for nerds**. A table takes the cover's place
with what's playing: song ID, codec, bitrate, sample rate, channels, file size, loudness, how much
is buffered and cached, the file's path and more. Rows with nothing to show are left out. Select a
value to copy it.

The switch turns off again when the app restarts.

## Radio

**Start radio** in a song's menu plays songs like it:

- for YouTube Music and server songs, the source suggests them;
- for device songs, Kreate picks them from your own library.

A radio [keeps going](./queue.md#queues-that-keep-going): more songs are added as you near the end
of the queue. Disliked songs are left out, and radio songs aren't added to your library unless you
play them.

## Notification and lock screen

The media notification and lock screen controls show the cover and the usual buttons. Tapping the
notification opens the app with the full player; turn that off under
**Settings → General → Navigation → Open player from notification**.

Pressing play on headphones, or on the system's media controls, when nothing is queued picks up the
[saved queue](./playback-settings.md#keep-the-queue).

## Theme from the cover

With the **Thumbnail** theme (the default), the app's colors follow the playing song's cover. See
[Appearance](../customization/appearance.md).
