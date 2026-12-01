---
id: multiple-apks
title: Why are there multiple APKs?
description: "Why each Kreate release has several APKs, what the CPU-specific ones are and which file to download for your phone."
slug: /docs/faq/multiple-apks
---

Each Kreate release comes with several APKs. They are the same app, built for different phones.

## The files

Every build (GitHub, FOSS and Patreon) comes in the same five variants. The end of the file name
tells them apart:

| File name ends in | For |
| --- | --- |
| `-universal.apk` | Every phone |
| `-arm64.apk` | 64-bit ARM phones (most phones) |
| `-armv7.apk` | 32-bit ARM phones (older or low-end phones) |
| `-x86_64.apk` | 64-bit Intel/AMD devices |
| `-x86.apk` | 32-bit Intel/AMD devices |

GitHub and Patreon files start with `kreate`, FOSS files with `kreate-foss`. GitHub and FOSS files
are on GitHub's releases page, Patreon ones on [Patreon](https://www.patreon.com/cw/knighthat). See
[Choosing your build](/docs/choosing-your-build) for how the builds differ.

## Why build for each CPU?

Kreate is written in Kotlin, but some of the libraries it uses contain native code: code compiled
directly for a phone's processor. Native code has to be compiled separately for each type of
processor (each *ABI*), so an app that runs everywhere has to carry one copy for each.

Your phone only ever uses one of those copies. A CPU-specific APK carries only the copy for one
type of processor, so it is a smaller download and takes less space once installed.

## Which one should I download?

**If you are not sure, download the `-universal.apk` file.** It works on every phone.

If you want the smaller file, pick the one for your phone's processor:

- Almost every phone from the last several years is **64-bit ARM**: `-arm64.apk`.
- Some older or low-end phones are **32-bit ARM**: `-armv7.apk`.
- **x86** files are for Chromebooks, emulators and a few older Intel tablets.

To check, install a hardware info app such as CPU-Z and look for the instruction set, or ABI. You
can also drop an APK onto the [verify page](/verify), which shows the CPU types the file supports.

A CPU-specific APK won't install on a phone with a different processor. Android refuses it with
an error like this one, here from installing the `-x86_64.apk` file on an ARM phone:

![Android dialog: App not installed as app is not compatible with your phone](./img/multiple-apks-not-compatible.webp)

If you see it, download the universal APK or the one for your phone's processor instead.

## Can I switch between them?

Yes. The APKs of one build are the same app with the same signature, so you can install one over
another, for example to move from the universal APK to the `-arm64.apk` one. Your library and
settings are kept.

To go from a CPU-specific APK back to the universal one, wait for a newer version: Android refuses
the universal APK of the version you have, as it counts as older.

Moving between the GitHub, FOSS and Patreon builds is different. If the installed build is signed
with a different key, Android refuses the new APK:

![Android dialog: App not installed as package conflicts with an existing package](./img/multiple-apks-package-conflict.webp)

See [Switching between builds](/docs/choosing-your-build#switching-between-builds) for how to move
without losing your library.

## What about F-Droid and IzzyOnDroid?

They ship the universal FOSS APK, `kreate-foss-universal.apk`. Your store installs and updates it
for you, so there is no file to pick.
