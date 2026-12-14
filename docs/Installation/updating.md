---
id: updating
title: Updating Kreate
description: "How Kreate updates: the built-in updater, update channels and release notes."
slug: /docs/updating
sidebar_position: 2
---

import BuildSupport from '@components/BuildSupport';

<BuildSupport builds={['github', 'patreon']}>
The FOSS build has no built-in updater. The **Update channel** setting and the Patreon sign-in are only in the Patreon build.
</BuildSupport>

Kreate updates itself through the built-in updater, once you're signed in with a paid Patreon membership.

## Settings

**Settings → General → Updates**:

| Setting | Default | What it does |
|---------|---------|--------------|
| **Auto update mode** | Off | See below |
| **Update channel** | The installed version's | **Stable**: stable releases. **Beta**: beta and stable releases. **Alpha**: alpha, beta and stable releases. |
| **Check for update** | | Checks right away, whatever the mode |

Update settings belong to the device, so only the
[default profile](./../Features/account/profiles.md#the-default-profile) can change them. Every
profile can check for an update.

### Auto update mode

| Mode | What happens |
|------|--------------|
| **Off** (default) | Kreate doesn't check by itself |
| **Automatic** | A new update is downloaded and installed when you open the app |
| **Ask** | Kreate lets you know when a new update is available |

If you grant **Install application** in the
[setup wizard](../Getting-started/first-launch.md#2-permissions), the mode starts as **Automatic**.

Unless the mode is **Off**, Kreate checks once a day, when the app comes on screen.

## Installing an update

With **Ask**, a **New update available** dialog shows both versions and what's new:

| Button | What it does |
|--------|--------------|
| **Download & install** | Gets the APK for your phone's processor and installs it |
| **Ignore this version** | Doesn't offer this version by itself again. **Check for update** still shows it. |
| **Close** | Asks again at a later check |

With **Automatic**, a progress dialog stays up while the update downloads and installs. An ignored
version is skipped here too.

- Android must allow Kreate to install apps. Picking **Automatic** opens that system page if
  needed, and the mode changes once you've allowed it.
- Android may still ask you to confirm an install.
- The app closes when the update is installed; open it again.

The download is checked against the size and checksum the release lists before it's installed.

## Patreon build

The Patreon build opens only while you're signed in with a Patreon account whose membership
includes the app. Until then it shows:

| You are | Buttons |
|---------|---------|
| Signed out | **Sign in**, **Download other versions** |
| Signed in without access | **Check again**, **Upgrade**, **Sign out** |

A membership that ends takes effect the next time Kreate renews the sign-in. Once in the app, the
sign-in is under **Settings → Network → Configure Patreon** (default profile only). If your
membership doesn't include updates, Kreate says so with an **Upgrade** button: once each time the
app runs, and every time you check yourself.

:::note
Patreon builds **3.0.0-beta.3** and older can't update themselves. Download and
[install](./installing-the-apk.md) the next version by hand.
:::

## When an update fails

| Message | Meaning |
|---------|---------|
| *Couldn't check for updates* | The check you asked for didn't get an answer; try again later |
| *Couldn't download the update* | The download failed |
| *The downloaded update is damaged* | The file doesn't match the release |
| *Update canceled* | Android's confirmation was turned down |
| *Couldn't install the update* | Android refused the file, for example for lack of space or a different signature |

## What's new

Tap the version under **Settings → About** to read the notes of your version.
