---
id: migrate-from-v2
title: Migrate from v2
description: "Move your profiles, likes, history and playlists from Kreate v2 to Kreate v3: export a migration file in v2, then restore it in v3."
slug: /docs/migrate-from-v2
sidebar_position: 2.5
---

Bring your library from Kreate v2 to Kreate v3 in two steps: **export** it in v2, then **restore**
the file in v3. Your profiles, likes, listening history and playlists come along.

:::tip
Kreate v2 and v3 are completely different apps. They can be installed on the same device at the
same time, and nothing is removed from v2. Keep it until you've checked your library in v3.
:::

## 1. Export in the old app

Update the old app to its latest version first, then:

<div className="screens">

![Step 1, Open the menu: tap the menu button at the top right of the home screen.](./img/migrate-from-v2/1-export/01-menu.webp)
![Step 2, Settings: tap Settings.](./img/migrate-from-v2/1-export/02-settings.webp)
![Step 3, Data: tap the Data tab at the bottom.](./img/migrate-from-v2/1-export/03-data.webp)
![Step 4, Backup for migration: scroll to Backup and restore and tap Backup for migration. It saves every profile and the list of downloaded songs. Choose where to save the file.](./img/migrate-from-v2/1-export/04-backup-for-migration.webp)
![Step 5, Saved: Backup for migration saved. The file is named like Kreate_migration_….zip.](./img/migrate-from-v2/1-export/05-saved.webp)

</div>

Copy the file to the device you're moving to, or keep it somewhere you can reach from there, like a
cloud drive.

:::note
This is **not** the old app's regular **Save to backup**. Only **Backup for migration** makes a file
the new Kreate understands.
:::

## 2. Restore in the new Kreate

Install the new Kreate ([Installing the APK](./Installation/installing-the-apk.md)). Then pick
the file either [during setup](#during-setup) or [from Settings](#from-settings). The same
**Restore** button handles it either way.

### During setup

A fresh install opens the setup wizard. Go through it as usual; its **Import** page is where your
library comes over.

<div className="screens">

![Restore a backup](./img/migrate-from-v2/2-setup-wizard/03-restore.webp)
![Pick the file](./img/migrate-from-v2/2-setup-wizard/04-pick-file.webp)
![Backup ready](./img/migrate-from-v2/2-setup-wizard/05-backup-ready.webp)

</div>

1. On the **Import** page, tap **Restore a backup**.
2. Open the folder you saved the file to and tap the `Kreate_migration` zip file.
3. **Backup ready** means the file was checked and kept. Tap **Next**.

Finish the rest of the wizard. The library is restored when you tap **Start listening**, and Kreate
restarts with it.

The old app's settings aren't imported, so choose the stream quality on the **Sign in** page.
Everything else starts at its default.

### From Settings

Already set up Kreate? Use **Settings → Backup → Restore** instead.

:::warning
Restoring **replaces everything** in Kreate: every profile, setting and song. Do it on a fresh
install, or after backing up what you have
([Backup and restore](./Features/backup/backup-and-restore.md#back-up)).
:::

<div className="screens">

![Step 1, Open Settings: tap the gear at the top of the home screen.](./img/migrate-from-v2/3-from-settings/01-settings.webp)
![Step 2, Backup: tap Backup.](./img/migrate-from-v2/3-from-settings/02-backup.webp)
![Step 3, Restore: tap Restore.](./img/migrate-from-v2/3-from-settings/03-restore.webp)
![Step 4, Restore a backup?: tap Pick backup. Every profile, setting and the library are replaced.](./img/migrate-from-v2/3-from-settings/04-confirm.webp)
![Step 5, Pick the file: tap the Kreate_migration zip file. Kreate restarts with your library.](./img/migrate-from-v2/3-from-settings/05-pick-file.webp)
![Step 6, Download your songs again?: see Old downloads below.](./img/migrate-from-v2/3-from-settings/06-download-again.webp)

</div>

## What comes over

| Comes over | Notes |
|------------|-------|
| Profiles | The first stays the default profile, named *Default* |
| Songs, albums, artists | |
| Likes and dislikes | |
| Listening history | |
| Playlists | As local playlists; unnamed ones become *Playlist-1*, *Playlist-2*… |

**Doesn't come over**: the old app's settings, lyrics, saved queue and device songs (the
[local scan](./Features/sources/local-files.md) finds those again). Sign-ins aren't in the file
either: sign in again to YouTube Music or your server.

## Old downloads

Downloaded files aren't moved, so Kreate asks whether to download those songs again:

| Choice | What happens |
|--------|--------------|
| **Download all** | Downloads every one of them |
| **Select** | Opens a list to [pick songs and their order](./Features/backup/import-from-old-kreate.md#picking-songs) |
| **Close** | Downloads nothing, and the question is gone |

Songs that can't be found anymore are left out of the list.

More detail on the import itself: [Import from the old app](./Features/backup/import-from-old-kreate.md).
