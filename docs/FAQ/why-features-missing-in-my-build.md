---
id: features-missing-in-build
title: Why is a feature missing in my build?
description: "Why FOSS, GitHub and Patreon builds don't have the same features, which build has what and how to get a missing feature."
slug: /docs/faq/features-missing-in-build
---

Kreate comes in three builds: **FOSS**, **GitHub** and **Patreon**. They are the same app at heart,
but a few features are only in some of them. If a setting says *Not available in FOSS build*, or a
docs page has a banner saying your build isn't ticked, this is why.

## Which build has what

| Feature | FOSS | GitHub | Patreon |
| --- | :---: | :---: | :---: |
| Everything not listed below | ✓ | ✓ | ✓ |
| [Song recognition](/docs/features/library/song-recognition) | ✗ | ✓ | ✓ |
| [Discord](/docs/features/integrations/discord) | ✗ | ✓ | ✓ |
| [Lyrics](/docs/features/playback/lyrics#sources) from YouTube Music and LRCLIB | ✓ | ✓ | ✓ |
| [Lyrics](/docs/features/playback/lyrics#sources) from Better Lyrics and LyricsPlus | ✗ | ✓ | ✓ |
| [Check for update](/docs/updating) | ✗ | ✓ | ✓ |
| [Update channel and Patreon sign-in](/docs/updating#patreon-build) | ✗ | ✗ | ✓ |

Every feature page tells you at the top which builds include it.

## Why aren't they all the same?

There are a few reasons. A feature is usually left out for more than one of them.

### Open-source rules

The FOSS build is meant for places that only distribute fully open-source software, such as
F-Droid. Those places don't accept apps that use closed-source libraries or depend on closed
services. A feature that needs one has to stay out of the FOSS build, however much it's wanted.

### Outside services

Some features rely on a service Kreate doesn't run, with its own terms and sometimes its own costs
or limits. Those terms don't always fit every way Kreate is distributed, so such a feature can't
ship in every build.

### Where the build is distributed

Each build follows the rules of the place it comes from. A build in a store or a distributor's
catalog can't, for example, replace itself with an update from somewhere else. That's why the FOSS
build has no built-in updater: the store updates it.

### Supporting Kreate

The Patreon build is made for paid supporters. Its extra features are a thank-you, and the
membership helps pay for Kreate's development. The code is still open source under the GPL 3.0 and
later.

:::note
Building Kreate from source doesn't unlock the paywalled features. Some of them need services or
keys that aren't part of the source code, so a build you make yourself may not get them.
:::

## How do I get a missing feature?

- **Not in FOSS?** Install the GitHub or Patreon build instead. See
  [Choosing your build](/docs/choosing-your-build).
- **Patreon only?** It comes with a paid [Patreon](https://www.patreon.com/knighthat) membership.

Your library and settings carry over only if the new build is signed with the same key as the old
one. If not, Android asks you to uninstall first, so
[back up](/docs/features/backup/backup-and-restore) before switching. See
[Why are there multiple APKs?](/docs/faq/multiple-apks#can-i-switch-between-them) for details.

## Not sure which build you have?

The Discord row says *Not available in FOSS build* in the FOSS build, and a Patreon sign-in only
exists in the Patreon build (**Settings → Network → Configure Patreon**). If neither helps, check
where you got the APK, or [verify its signature](/docs/how-to-verify-signatures).
