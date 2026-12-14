---
sidebar_position: 1
slug: /docs/features/customization/appearance
title: Appearance
description: "Theme, contrast, language, layout options, custom fonts and the app icon."
---

**Settings → UI**: theme, language and what you interact with.

## Theme

**Theme** opens a page that shows every theme in its own colors. Hold a row to read what it does;
the Settings row describes the one picked.

| Theme | Colors |
|-------|--------|
| **Thumbnail** (default) | Built from the cover of the song playing; light or dark follows the system. With nothing playing, album and playlist pages take their own cover's colors. |
| **Thumbnail light** / **Thumbnail dark** | The same cover colors, always light or dark |
| **System** | Pitch white or pitch black, following the system |
| **Light** / **Dark** | Always pitch white or pitch black |
| **Wallpaper** | Colors from your wallpaper, light or dark following the system (Android 12+) |
| **Wallpaper light** / **Wallpaper dark** | Colors from your wallpaper, always light or dark (Android 12+) |
| **Presets** | One of the ready-made color schemes below |

### Presets

With **Presets** picked, a **Presets** row appears under **Theme**. It offers Ember, Lagoon,
Amethyst, Tangerine, Indigo, Bubblegum, Peacock, Neon, Blush and Violet, each light or dark. The
switch at the top picks **Auto** (follows the system), **Light** or **Dark**.

### Contrast

The **Contrast** slider goes from Normal (default) through Medium to High. Wallpaper themes and
presets have no contrast levels, so the slider is locked for them.

## Language

**Language** opens the list of languages; the pick is kept for this profile. *System* follows the
device. Changing the language in the system's app settings changes it here too.

- **Translate this language**: help finish its translation on Crowdin (hidden for System and
  English).
- **Request new language**: ask on Crowdin for a language the app doesn't have yet.

## Layout

| Setting | Default | What it does |
|---------|---------|--------------|
| **Icon only** | Off | Hides button labels in menus and sheets |
| **Playlist initial** | Off | Playlists without covers show the first letter of their name instead of an icon |
| **Binary units** | On | Sizes in MiB/GiB; off for MB/GB |

With or without labels, long press a button to see what it does.

## Font

| Setting | What it changes |
|---------|-----------------|
| **App font** | Every text in the app |
| **Lyrics font** | The lyrics; uses the app font until you set one |

Tap a row to pick a `.ttf` or `.otf` file. A **Font preview** opens with sample text in several
scripts (Latin with accents, CJK, right-to-left, Thai, Indic), in regular and bold. **Save** keeps
the font; going back drops it. **Reset** goes back to the default font.

Fonts are kept per profile and included in backups.

## Thumbnails

Under **Song**, **Album**, **Artist** and **Playlist**. **Thumbnail roundness** goes from 0%, a
square, to 100%, a circle.

| Section | Roundness by default | Also has |
|---------|----------------------|----------|
| **Song** | 33% | |
| **Album** | 22% | **Apply to details page**, **Centered texts** (off) |
| **Artist** | 100% | **Centered texts** (on) |
| **Playlist** | 33% | **Apply to details page** |

**Apply to details page** (on by default) rounds the cover on an album's or playlist's page like its
thumbnail. Turn it off to set **Details page roundness** for the page instead.

**Centered texts** centers the texts under an album's or artist's thumbnail instead of aligning them
to the left.

## Player text

Under **Player**, for texts that are hard to read over a bright cover:

| Setting | Default | What it does |
|---------|---------|--------------|
| **Text outline** | 0 (none) | Width of an outline around the full player's title, artists, times and [stats](../playback/player.md#stats-for-nerds), up to 10 |
| **Outline lyrics** | On | Outlines the lyrics too |
| **Outline queue** | On | Outlines the queue's texts too |

The last two work once **Text outline** is above 0.

## App icon

**Launcher → App icon**: **Black** (default) or **Gradient**.
