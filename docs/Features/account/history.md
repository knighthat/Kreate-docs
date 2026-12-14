---
sidebar_position: 1
slug: /docs/features/account/history
title: History
description: "Every song you played, grouped by day, with filters by source and date."
---

Kreate records every song you play, on your device. Open it from **Account → History**.

A play counts once it reaches the **Minimum play time** (1 second by default; pauses and loading
don't count). **Pause history** stops recording. Both are under **Settings → Player → History**.
While history is paused the page says so, with a **Resume** button.

## The list

Plays are grouped: **Today**, **Yesterday**, the days of the past week, then weeks, months and
years. Each group's header shows how many songs and how much time it holds, plus **Play**,
**Play next** and **Add to queue** for that group.

<div className="screens">

![History grouped by day](../img/history.webp)

</div>

- Tap a play to play from there on in its group.
- A play's menu has **Delete from history**.
- The button in the bar flips between newest and oldest first.

## Filters and actions

The settings button opens a sheet:

- **Play**, **Add next**, **Add last**, **Shuffle**
- **Source** chips, which can [show or exclude](../library/home.md#source-chips) a source
- **Date range**: presets (Today, Last 7 days, Last 30 days, This year, All time) or any range
  from the calendar

Filters apply at once and reset when you leave the page.

To forget every play, use **Settings → Data → Database →
[Clear listening history](../reference/reset-and-cleanup.md#database)**.

Files opened from other apps aren't recorded.

History stays on your device. To also keep one online, see
[ListenBrainz](../integrations/listenbrainz.md) or
[Last.fm](../integrations/lastfm.md) (Patreon build).
