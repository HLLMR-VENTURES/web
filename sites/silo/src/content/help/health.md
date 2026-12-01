---
title: "Problems in your library"
label: "Problems"
summary: "Diagnose, Problems lists the mods that can't load as they are, whichever mods you have switched on, and what to do about each one."
group: "When something breaks"
order: 13
legacyAnchor: "health-h"
appliesTo: "1.0"
---
**Diagnose**, then **Problems** lists the mods in your library that can't load as they are, and notes mods that might be the same mod twice. It looks at your whole library, active and parked, so it answers a different question from [Conflicts](/help/conflicts/), which only looks at how your active mods clash with each other. Reach for it when a mod you expected never shows up in the game, or after a batch of installs and updates.

## Opening it

Click **Diagnose** in the left rail (or press Alt+4) and choose the **Problems** tab. The number on the tab is how many mods need attention. The header status chip also counts them: an active mod with a problem counts as a **problem**, and a parked one, or a different build waiting in your mods folder, counts as **to review**. When nothing is wrong, the tab says every mod in your library can load.

Opening the tab changes nothing. Only the buttons on each row act, and each one says what it does.

## What it reports

Each kind of problem has its own group, with a count:

- **Missing a required mod**: the mod's `modDesc.xml` says it needs another mod that isn't in your library, so the game won't load it. **Find it in Browse** searches for the missing mod. This checks whether the required mod is in your library at all, not whether it's active. A mod's details also list what it needs, with **Missing** next to anything you don't have.
- **More than one copy of a mod**: you have the same mod twice, for example an unzipped folder beside its zip, or two copies in your library. The game loads only one of them. Each copy shows where it is, its version and its date modified, and the one the game loads now is marked "the game loads this one". **Keep this one** keeps that copy. After a confirmation that says which copies go and whether the mod is still on afterwards, the others go to the Recycle Bin (the Trash on macOS and Linux), the same way as [removing a mod](/help/library/#removing-mods-from-your-library).
- **Can't be read**: Silo couldn't open the file, so the game probably can't either. The row shows the reason. This usually means a damaged or interrupted download. **Show file** opens its folder, and **Park** (for an active mod) stops the game trying to load it. Download the mod again to fix it for good.
- **Ignored by the game: the file name**: Farming Simulator only loads a mod whose file name uses letters, numbers and `_`, and doesn't start with a number. A mod whose name breaks that rule looks installed but never runs. A common case is a second download that Windows saved as `FS25_Foo (1).zip`: if you already have the mod, remove the extra copy, and otherwise rename it to the name its author gave it. For a name that starts with a number, renaming the file would change its Mod ID, so the better fix is to ask its author for a corrected build. **Show file** opens its folder.
- **A different build is in your mods folder**: the file in your mods folder isn't the one Silo keeps for that mod. Almost always this is a newer version you saved there yourself, which is how ModHub updates arrive. The row shows both versions. **Use this version** makes the file in your mods folder the one Silo keeps. **Keep Silo's copy** puts Silo's copy back. Sometimes it's the copy in your library that changed after Silo put the mod in your mods folder: a newer build saved straight into the library, or a cloud sync replacing it. The row then says so, with **Use the library's copy** and **Keep the mods-folder copy**. Either way the other build is moved to `backups/`, so nothing is lost. The same choice appears as a banner in the mod's details, and in **Updates** (see [Keeping mods updated](/help/updates/)).

Last comes a note that isn't counted as a problem:

- **Note: possibly the same mod**: mods with the same title and author but different file names, like `FS25_Foo.zip` and `FS25_Foo_v2.zip`. The game treats them as different mods and loads each one that's on. Each copy shows its version, its date modified, whether it's on, and which savegames use it. If one is an older download of the other, **Keep this one** keeps the copy you want, and the others go to the Recycle Bin (the Trash on macOS and Linux). Its confirmation names any savegame that uses a copy being removed, and any mod that needs it. **Not the same mod** hides the note for that set of mods for good. It's only a note because two different mods can share a title.

Library writes are switched off while something else is changing your library, such as a mod set switch or a library archive move. The affected buttons then say why.

## Keeping it current

The list comes from Silo's last reading of your library. Silo reads it again when you come back to the window, and F5 rescans on demand, so a fixed problem drops off the list on its own.
