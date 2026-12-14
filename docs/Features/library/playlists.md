---
sidebar_position: 5
slug: /docs/features/library/playlists
title: Playlists
description: "Create, edit, reorder and delete local, YouTube Music and OpenSubsonic playlists."
---

Kreate handles three kinds of playlists:

| Kind | Where it lives | What you can do |
|------|----------------|-----------------|
| **Local** | On the device, in your profile | Everything: add, move, remove, rename, pin, picture, delete |
| **YouTube Music** | Your account | Add, move, remove, rename, description, who can see it, delete (your own playlists) |
| **OpenSubsonic** | Your server | Add, move, remove, rename, description, public, delete |

A local playlist can hold songs from every source.

## Creating a playlist

Tap **Create playlist** in the Playlists tab's sheet, or the create button in **Add to playlist**.
The bottom bar has one page per place a playlist can be made:

- **Local** (default): name, and **Pin to the top**.
- **YouTube Music** (signed in): name, description and **Who can see it** (Public, Anyone with
  the link, Private).
- **OpenSubsonic** (signed in): name, description and **Public** (other users of the server can see
  it).

Sources that are off or signed out have no page. When you create a playlist for a song, only
Local and the song's own source are offered.

YouTube Music can take a moment to list a new playlist. Until it does, the Playlists tab shows a
placeholder, *Waiting for YouTube Music*.

## The playlist page

The header shows the playlist's picture, or a grid of its first four song covers, over a blurred
copy. Under it: source badge, name, owner, song count and length, and two buttons.

<div className="screens">

![Playlist page with a single cover](../img/playlist-details.webp) ![Playlist page with a grid of its first four covers](../img/playlist-details-2.webp) ![Playlist page with a picture of its own](../img/playlist-details-3.webp)

</div>

- **The two buttons** are chosen under **Settings → General → Playlists**: **First button**
  (default Play) and **Second button** (default Shuffle), from Play, Shuffle, Play next, Add to
  queue and Share. Share is hidden on local playlists.
- **Order button** (before ⋮): tap to flip the playlist, long press to
  [sort its songs](./sorting.md#playlists). On a YouTube Music playlist it needs every song loaded:
  until then it looks off, and tapping it asks to load the rest first.
- The page takes its colors from the playlist's picture, else its first song's cover.

## Searching and filtering a playlist

The ⋮ menu narrows the page:

- **Search bar** switch: shows a bar under the play buttons that matches title, artists or album.
  It's off every time you open the page. Turning it off hides the bar but keeps the search. It has
  [fuzzy search](./fuzzy-search.md) too.
- **Disliked** (starts hidden), **Cached** and **Downloaded** [chips](./home.md#filter-chips).
- [Source chips](./home.md#source-chips), on local playlists with songs from more than one source.

Tapping a song and the play and queue buttons then use only the songs listed. The header still
counts the whole playlist.

On a long YouTube Music playlist:

- the search covers the songs loaded so far;
- a chip asks to **load the whole playlist** first;
- while a search or chip narrows the list, only those songs are queued: no YouTube shuffle, and the
  queue doesn't go on with the rest of the playlist.

## Moving and removing songs

Turn on **Unlock to move songs** or **Remove songs** in the ⋮ menu. Covers become drag handles or
remove buttons. A removed song shows a message naming it, with **Undo**.

Songs stay in the order shown while you edit: in a flipped playlist a moved song stays where you
drop it. Moving hides the search bar and grays out the chips; removing works with a search too.

### Local playlists

Each move and removal is saved at once.

### Server and YouTube Music playlists

Changes are made on the page first and **sent together** when you turn the switch off. Leaving with
unsent changes asks: **Save changes**, **Discard changes** or **Close**. If saving fails, the
playlist keeps the server's order.

A YouTube Music playlist must be fully loaded before editing, so Kreate asks first if some songs
aren't loaded yet (with a warning on a metered network). Playlists you can't change show their rows
grayed out.

## Editing details

⋮ → **Edit**:

<div className="screens">

![Edit playlist screen for a local playlist, with name and Pin to the top](./img/edit-playlist.webp) ![Edit playlist screen for a YouTube Music playlist, with name, description and Who can see it](./img/edit-online-playlist.webp)

</div>

- **Local**: name, **Pin to the top** and a picture from your device (tap the pencil over the
  picture). **Reset** drops your changes; **Apply** saves them.
- **YouTube Music / OpenSubsonic**: name, description and visibility, sent to the source on
  **Apply**. The picture is shown but can't be changed.

## Deleting a playlist

**Delete playlist**, in the ⋮ menu or the playlist's long-press menu, asks first. The songs stay in
your library. For server and YouTube Music playlists Kreate waits for the source to confirm; only
the owner can delete them.

## Import and export

A local playlist can be saved to a CSV file (⋮ → **Export playlist**), and playlist files,
including Spotify playlists exported with Exportify, can be imported from the Playlists tab. See
[Import and export playlists](./import-and-export.md).

## Monthly playlists

Playlists marked monthly (brought over from the [old Kreate app](../backup/import-from-old-kreate.md))
can be listed alone with the **Monthly** chip. Songs can't be removed from them, but they can be
deleted.

## Playlist initial

With **Settings → UI → Layout → Playlist initial** on, playlists without a cover show the first
letter of their name instead of an icon.
