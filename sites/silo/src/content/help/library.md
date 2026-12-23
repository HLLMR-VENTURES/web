---
title: "Your library: active and parked mods"
label: "Active and parked"
summary: "Every mod in your library is either active, so the game loads it, or parked, kept by Silo and not loaded."
group: "Your library"
order: 2
legacyAnchor: "library-h"
appliesTo: "1.0"
---
Farming Simulator 25 loads every mod it finds in one flat folder, `Documents\My Games\FarmingSimulator2025\mods`. It has no idea of "installed but off". Silo splits that folder into two things: your whole library, which you see in **Library**, and the mods folder the game reads, which Silo keeps holding only the mods you want loaded.

## Active and parked

- **Active** mods are in the game's mods folder, so the game loads them.
- **Parked** mods are kept by Silo in your [library archive](/help/library-archive/) and aren't loaded.

Parking a mod never deletes it. Each row has a switch with the word **Active** or **Parked** beside it: click it, or select the row and press Space. Parked rows show a greyed-out icon.

Every switch shows a short message with **Undo**, so you can put the previous set of active mods straight back.

Parking a loose mod (a `.zip` you dropped into the mods folder that Silo hasn't filed yet) also files it into your library archive, in its category folder. The first time, Silo explains this and asks first. Tick **Don't explain this again** if you don't need the reminder.

## List and cards

The list is the default. The two buttons at the right of the toolbar switch between **List view** and **Card view**, and Silo remembers your choice. For more rows on screen, set **List density** to **Compact** in **Settings**, then **General**.

Each row shows the mod's icon, title, author, version, category and size, plus up to three badges. Problems come first (**Modified**, **Can't load**, **Ignored name**, **Conflict**, **Flagged**), then status (**Other copy loads**, **Verified build**, **Update**, **Folder mod**), then info (**Map**, **Has settings**). Click a row or press Enter to open the mod's details, which list the facts from its files, such as its Mod ID, size, type and **Date modified**, the same date your file manager shows. The **⋯** button, a right-click or Shift+F10 opens the same menu: **Activate** or **Park**, **Open details**, **Find in Browse**, **Change category…**, **Edit settings…** (when the mod has settings), **Favorite**, **Hide** and **Flag**.

![The Library list with switches, badges and the status strip above it](../../assets/screens/library.png)

## The status strip

The line above the list sums things up, for example "Ready to play · 142 of 737 active", followed by the name of your mod set when the active mods match one. "Ready to play" only shows when Play would work. The strip also points to the most important thing to do, with a link: your last game ended unexpectedly (**See details**), conflicts need fixing (**See why**), new mods aren't filed (**Review**) or updates are waiting (**See updates**).

## Filters

- **All / Active / Parked** narrows the list to one side. Silo remembers it.
- **Favorites** shows your favorites. **Needs attention** shows mods with a problem (can't load, conflict, modified, flagged) or an update.
- **Filters** opens the rest: **Include hidden mods**, **Flagged**, **In conflict**, **Has settings**, **Needs update**, **Maps**, **Script mods** and **Uses an exclusive slot**, then a **Tag** picker once you've tagged something and a **Source** picker once a mod has a source.
- The category and sort menus sit above the toolbar. Sort by **Recently added**, **Name**, **Category**, **Size**, **Version** or **My rating**; the arrow flips the order.

**Source** shows only the mods from one place: **ModHub**, **GitHub**, any other site you've saved a page from, listed by name, **Other sites** for all of those together (offered when there are two or more), or **Not specified** for mods with no source. It goes by the page saved under **Where you got it** in a mod's details (see [Mods from other websites](/help/updates/#mods-from-other-websites)), or by the linked GitHub repo when no page is saved. Each choice shows how many mods it covers. The picker appears once at least one mod has a saved page or a linked repo.

Filters in effect show as chips under the toolbar. Each chip's ✕ removes it, and **Clear filters** removes them all.

## Changing many mods at once

A checkbox appears when you point at a row. Once anything is selected, a bar replaces the toolbar: **Turn on**, **Park**, **Favorite**, **Hide**, **Mod sets…** (see [adding mods to several sets](/help/loadouts/#adding-mods-to-several-sets-at-once)), **Remove…** (see [removing mods](#removing-mods-from-your-library)) and **Select all N shown**, then **Clear**. Shift-click selects a range. Turning on or parking more than 25 mods asks first, and you can undo it right after.

## Removing mods from your library

Parking keeps a mod. To get rid of one, open its details and choose **Remove from library…** from the **⋯** menu, or select several mods and click **Remove…** on the selection bar. Silo asks first, naming the mods, and **Cancel** is the default. The confirm button is **Move to Recycle Bin** (**Move to Trash** on macOS and Linux).

- Each mod's file or folder goes to the Recycle Bin (the Trash on macOS and Linux), so you can restore it from there.
- A mod that's on is parked first.
- Where Windows can't use the Recycle Bin (a USB stick or network drive, or a bin that's turned off or too small), it asks you before deleting the mod permanently, as File Explorer does. Silo follows your answer and says which happened.
- Mods you haven't filed into your library yet can be removed too.
- Anything that changed after you confirmed is left alone.
- A mod set that lists a removed mod keeps it, and shows it as not in your library.

## How active mods reach the game

Silo links each active mod from your library into the mods folder, so there is no second copy on disk. Where links aren't possible, most often in a cloud-synced `Documents` folder, Silo copies active mods instead. That works the same, but uses more disk and makes big switches slower. Unzipped folder mods are left where they are. Play just starts the game, which loads whatever is in the mods folder.
