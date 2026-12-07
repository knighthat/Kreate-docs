---
id: ai-usage
title: How AI is used
description: "Where artificial intelligence helps with the Kreate app and this website, and where it isn't used."
slug: /docs/ai-usage
sidebar_position: 5
---

Both the Kreate app and this website are made with the assistance of artificial intelligence (AI).
This page explains what it's used for in each.

## In the app

AI is used primarily to:

- **Hunt down bugs.**
- **Write basic tests.**
- **Polish code documentation**, such as correcting grammar and improving phrasing.

It also helps with a few other jobs:

| Job | What it means |
|-----|---------------|
| Screenshots for translators | AI generates preview screens, so translators can see where a text appears in the app. |
| Library analysis | AI helps reverse-engineer and find the way around large third-party libraries, to integrate them with Kreate. |
| Code porting | AI helps adapt outside code that wasn't originally written in Java or Kotlin. |

## On this website

AI is used primarily to:

- **Write templates for documentation pages.**
- **Adapt React components** from [React Bits](https://reactbits.dev).
- **Polish documentation**, such as correcting grammar and improving phrasing.

## Where AI isn't used

- **Translation.** AI is never used to translate the app's text. Translations come from volunteers
  on [Crowdin](https://translate.kreate.knighthat.me); see the [Translators](/translators) page.
- **Pictures in the app's screenshots.** None of them are AI-generated. They come from external
  artists, who are listed on the [Credits](/docs/credits) page.

## What AI gets to see

The app's repository has a
[`.claude`](https://github.com/knighthat/Kreate/tree/kreate3/.claude) folder with helper scripts,
indexes and architecture notes, written for AI agents such as Claude.

They describe what a module or function is for, so an agent can often work from that description
instead of reading the code behind it. This makes routine tasks faster and reduces how much source
code AI tools read. The folder is public, so you can see exactly what's in it.

## Questions

Ask on [Discord](https://kreate.knighthat.me/discord) or open a ticket on
[GitHub](https://github.com/knighthat/Kreate/issues).
