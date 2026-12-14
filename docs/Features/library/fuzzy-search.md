---
sidebar_position: 1.7
slug: /docs/features/library/fuzzy-search
title: Fuzzy search
description: "Find songs, albums, artists and playlists in a list even with typos, missing accents or words in another order."
---

The search bars that narrow a list have two modes. **Exact** looks for the text as you typed it.
**Fuzzy** also forgives typos, accents and word order.

Tap the button inside the bar to switch. It's lit while fuzzy search is on.

## Where it works

Every search bar that narrows the list on screen:

- the Songs, Albums, Artists and Playlists [tabs](./home.md#search-bar);
- [playlist pages](./playlists.md#searching-and-filtering-a-playlist);
- the [Liked and Disliked](./likes-and-dislikes.md#the-liked-page) and
  [Downloaded](../offline/downloads.md#the-downloaded-page) pages;
- an OpenSubsonic artist's [**Songs by**](./albums-and-artists.md#artist-page) list.

[Search](./search.md), which looks through a whole source, has no fuzzy mode.

Songs are matched on title, artists and album, albums on title and artists, and artists and
playlists on name.

## Exact and fuzzy

| You type | Exact | Fuzzy |
|----------|-------|-------|
| A misspelled word, `rythm` for *Rhythm* | No | Yes |
| Letters without their accents | No | Yes |
| Words in another order | No | Yes |
| A word of the title and one of the artist | No | Yes |

In fuzzy mode, each word you type has to be close to some word of the item, so one right word isn't
enough when the others match nothing.

Items containing exactly what you typed come first, in the list's [order](./sorting.md). The rest
follow, closest match first.

:::note
Neither mode writes Japanese or Chinese characters in Latin letters, so typing romaji doesn't find
a title in kana or kanji.
:::

## While you type

Fuzzy search waits for 3 characters; until then the whole list shows. Press the keyboard's search
key to be told how many it needs. Exact search starts at the first character.

The button changes only the screen you're on. To start with fuzzy search everywhere, change the
setting.

## Settings

**Settings → General → Fuzzy search**:

| Setting | Default | What it does |
|---------|---------|--------------|
| **Always fuzzy search** | Off | Search bars start in fuzzy mode |
| **Minimum chars** | 3 | How many characters fuzzy search waits for, 1 to 10 |
| **Minimum match** | 80% | How close a word must be, 50 to 100%. Higher gives fewer, closer results. |
