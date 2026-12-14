---
sidebar_position: 1
slug: /docs/getting-started/first-launch
title: First launch
description: "Walk through the setup wizard: permissions, importing a backup and signing in."
---

Haven't installed Kreate yet? Start with [Choosing your build](../Installation/choosing-your-build.md)
and [Installing the APK](../Installation/installing-the-apk.md).

The first time Kreate opens, a short setup wizard walks you through the basics. Every step can be
skipped and changed later in the settings.

:::info[Patreon build]
The Patreon build asks you to sign in with Patreon before anything else, the setup wizard included.
See [Updating Kreate](../Installation/updating.md#patreon-build).
:::

## 1. Welcome

A summary of what comes next: permissions, import, sign-in and the terms of service.

<div className="screens">

![Welcome page listing the setup steps](./img/welcome.webp)

</div>

## 2. Permissions

<div className="screens">

![Permissions page with Grant buttons for Music and Notifications](./img/permissions.webp)

</div>

| Permission | Why |
|------------|-----|
| **Music** | Read the audio files stored on this device to build your library. |
| **Notifications** | Show playback controls, download progress, scan progress and other notices. |
| **Microphone** (GitHub and Patreon builds) | Listen to the music around you to [recognize songs](../Features/library/song-recognition.md). |
| **Install application** (GitHub and Patreon builds, Android 8+) | Let Kreate install its own updates. Granting it sets [auto update](../Installation/updating.md#auto-update-mode) to **Automatic**. |

You can skip any of them and allow it later. Without the music permission, the
[local scan](../Features/sources/local-files.md) can't run; the setting shows *Tap to allow Kreate to read
local audio files* until you do.

## 3. Import

<div className="screens">

![Import page with a Restore a backup button](./img/import.webp)

</div>

Have a backup? Choose it to bring your profiles, settings and library along. The wizard accepts:

- a backup made by Kreate (**Settings → Backup → Back up**), and
- the export of the **old Kreate app** (see [Import from the old app](../Features/backup/import-from-old-kreate.md)).

The backup is restored once the wizard finishes. When a Kreate backup holds an OpenSubsonic
server address, the next page, Sign in, fills it in for you.

## 4. Sign in

<div className="screens">

![Sign in page with YouTube Music, OpenSubsonic and Jellyfin](./img/sign-in.webp)

</div>

Each source has its own **Sign in** switch. Turn it on, then tap the row to sign in:

- **YouTube Music**: your albums, artists, playlists and liked songs, and suggestions made for
  you. With several channels on the account, tap the row again to change channel. See
  [YouTube Music](../Features/sources/youtube-music.md).
- **OpenSubsonic**: the address of your server plus a username and password, or an API key. See
  [OpenSubsonic](../Features/sources/opensubsonic.md).
- **Jellyfin**: the address of your server plus your username and password.

:::warning[Restoring a backup with server songs]

If the backup you chose on the previous page has downloaded songs from an OpenSubsonic or Jellyfin
server, sign in to that server here. Kreate can only download those songs again while signed in;
otherwise they're left out of the
[songs to download again](../Features/backup/import-from-old-kreate.md#old-downloads).

:::

For an OpenSubsonic server, the row says *Signed in* only once the server accepts the sign-in, and
otherwise says why. If the server uses a
[self-signed certificate](../Features/sources/opensubsonic.md#self-signed-certificates), Kreate asks
whether to trust it. A Jellyfin server's certificate can't be allowed during setup; do that in the
settings afterwards.

**Stream quality** sliders for Wi-Fi and mobile data sit under YouTube Music and OpenSubsonic. The
top YouTube Music step, *Original*, is offered once you're signed in. The OpenSubsonic sliders are
grayed out until the server accepts the sign-in. A restored Kreate backup brings its own qualities,
so the sliders aren't shown.

Skip this page to sign in later under **Settings → Network**.

## 5. Terms of service

<div className="screens">

![Terms of service page with the Start listening button](./img/terms-of-service.webp)

</div>

Read and accept the terms, then **Start listening**.

:::tip
Nothing in the wizard is final. Every choice has a matching row in **Settings**.
:::
