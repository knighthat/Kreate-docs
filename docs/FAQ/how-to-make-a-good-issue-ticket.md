---
id: how-to-make-a-good-issue-ticket
title: How to make a good issue ticket
description: "What to check before reporting a bug, which issue form to pick and how to fill it out so it gets fixed faster."
slug: /docs/faq/how-to-make-a-good-issue-ticket
---

:::danger[Language]
Please explicitly use English while filling out the ticket.

Non-English tickets will be automatically closed after
a certain period if they are not translated into English.

> You don't have to excel in English, we can ask for more information if needed.
:::

## 📋 TODOs

Before you submit a ticket, please make sure that you've done these:

### Read articles about common issues/misconceptions

2 of the most common issues people have when using Kreate are about
playback. Either song stops in the middle, or their downloads
don't play when offline.

In most cases, this is not Kreate's fault. Please read [playback stops halfway through](/docs/faq/playback-stops-halfway-through)
if you're experiencing similar problems mentioned above.

### Update the app

Your issue could be fixed in a recent version. Check the latest one on GitHub's
[releases](https://github.com/knighthat/Kreate/releases/latest) page and
[update](/docs/updating), or wait if your distribution platform hasn't shipped it yet.

If you're already on the latest version, install it again: some problems come from an installation
or update that went wrong. Install the same APK on top, or remove the app and install it fresh
([back up](/docs/features/backup/backup-and-restore) first).

### Check issue page for similar issues

The reason why issues mentioned in [read articles about common issues/misconceptions](#read-articles-about-common-issuesmisconceptions)
are common because people **keep opening the same tickets**.

The app is currently maintained by [@KnightHat](https://github.com/knighthat). That means,
all development, distributing releases, and handling tickets are done by **1 single person**.

Every ticket must be examine carefully before taking actions, including duplicate tickets.
It takes a certain amount of time to do, so, if 10 tickets are the same, it'll take 10 times the time
to handle.

:::info
The more time a dev has to spend on ticket, the less time
he/she has to spend on development.
:::

Every form asks you to confirm that you searched the
[existing issues](https://github.com/knighthat/Kreate/issues?q=is%3Aissue).

## 🗂️ Picking a form

**Settings → About → Report issue** opens the issue tracker. Pick the form that fits:

| Form | For |
| - | - |
| 🐛 **Bug report** | Something in the app doesn't work the way it should |
| 💥 **Crash report** | The app closed and showed the *Kreate stopped* screen |
| 🎵 **Playback or source issue** | A song won't play, plays the wrong song or stops, or a source won't load |
| 🛠️ **Feature request** | A new feature, a change to an existing one, or a design |
| 📦 **Distribution issue** | For distributors only (F-Droid, IzzyOnDroid…) |

Some things belong elsewhere:

- **Translations** (wrong or missing texts, a new language):
  [Crowdin](https://translate.kreate.knighthat.me/project/kreate)
- **Mistakes or gaps in these docs**:
  [Kreate-docs](https://github.com/knighthat/Kreate-docs)
- **Questions and help**: the [Discord server](https://discord.gg/WYr9ZgJzpx)

## 📝 Filling out the form

:::warning[Incomplete tickets]
You are expected to fill out everything that is required in the form.

Incomplete tickets will be closed with or without notice.
:::

Each section are carefully designed to carry clues to pinpoint the problem,
the more you provide, the faster it gets fixed.

### Title

This is important, ticket's title must contains the problem you're facing.

For example, if the app crashes when you start a song, you can name the ticket
something like `App crashes when I select a song`.

<div class="callout">
  Please, for the love of God, don't name your ticket like this:
  `Crash`, `Bug`, `I don't know`, `alskdhj`, or any meaningless sentences.
</div>

### Kreate version

**Settings → About → Version**. Copy it as shown, for example `3.0.0+github`.

:::tip[Why is it important?]
Specifying the version lets the devs know when the first problem as reported.

You can also read [Choosing your build](/docs/choosing-your-build) to
know why some platforms don't have most up-to-date version.
:::

:::warning[Avoid using `latest` or `newest`]
Not all problems are solved in minutes, some take weeks or months.
Naming it `latest` or `newest` doesn't help, which will result in
your ticket being closed without notice.
:::

### Where you got the app

GitHub, F-Droid / IzzyOnDroid (the FOSS build), Patreon, or other.

### Android version and device

Your Android version is in your **System Settings** > **About phone** > **Android version**. See
Google's [Check & update your Android version](https://support.google.com/android/answer/7680439?hl=en).

For the device, give the maker and model, plus the system if it's not the maker's own (for example
LineageOS or GrapheneOS).

### Steps to reproduce

This is where you describe how to you trigger the issue. This is very **_important_**.
Start from a place anyone can start from, with 1 line per step:

```
1. Open Kreate
2. Go to page A
3. Click on an item
4. Scroll or wait [amount of time]
5. Crash happens
```

Then say what you expected and what happened instead.

:::tip
Provide as much as information you can give. Sometimes the detail is what determines the outcome
:::

### Playback and source problems

That form also asks which songs it happens with and about your setup:

| Source | The song | Your setup |
| - | - | - |
| **YouTube Music** | Its link (`music.youtube.com/watch?v=…`) | Signed in or not, the region set in the app, VPN or proxy |
| **Server** | Title, artist and file format if you know it | Server and version, reverse proxy or self-signed certificate |
| **Device** | File format (mp3, flac…) | |

:::warning
Leave out addresses, user names and passwords.
:::

### Submit a video/picture

It's always good to have a short video to backup all your description.

:::tip
If the issue in question is a visual defect, you can submit a screenshot instead.
:::

You can read [Attaching files](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/attaching-files)
from GitHub for details. TL;DR:

| | Video | Image |
| - | - | - |
| Specs | Encoded using H264, less than 10MB | Less than 10MB |
| [Supported formats](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/attaching-files#image-and-media-files) | mp4, mov, webm | png, gif, jpg, jpeg, svg |

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/h6fOErvWIGI?si=-APhgt6L2Py3uRQ8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

### Logs

See [Logs and crash reports](/docs/features/reference/logs-and-crashes).

- **Bug or playback issue**: set **Log level** to *Debug* under **Settings → General → Logging**
  and make the problem happen again. Then tap **Copy** and paste the log into the form, or
  **Export** and attach the zip for a long session.
- **Crash**: the form needs the whole text from the crash screen, or the exported crash log.

:::warning[Crash log]
Crash log is mandatory when you open crash report.

Failure to provide this log will result to your ticket being closed.
:::
