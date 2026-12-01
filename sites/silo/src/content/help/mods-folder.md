---
title: "Choosing your mods folder"
label: "Mods folder"
summary: "Silo uses the folder Farming Simulator 25 reads, and you can choose another one in Settings, then Mods folder."
group: "Your library"
order: 3
legacyAnchor: "mods-folder-h"
appliesTo: "1.0"
---
By default FS25 reads `Documents\My Games\FarmingSimulator2025\mods`, but the game can be set to read another folder (the mods directory override in its `gameSettings.xml`). Silo follows that setting on its own. When it starts using a custom folder the game is set to, it tells you once: "Silo now uses the mods folder FS25 is set to". You can also choose any folder yourself, for example one on a bigger drive.

## Where to find it

Open **Settings**, then **Mods folder**. The **Mods folder** card shows the folder Silo uses and where that choice came from: **The game's default**, **Following the game's setting** or **Chosen in Silo**, with "not available" added when the folder can't be reached. **Open folder** shows it in your file manager.

The **Game** card below it shows where Farming Simulator 25 is installed. If Silo can't find the game, the Play button is hidden.

On Windows, Silo looks for the game in your Steam libraries first. If it isn't there, Silo looks for the entry a DVD install adds to Windows' installed programs. When it finds one, the card says "Found in Windows' installed programs", and **Play** starts the game directly, not through Steam.

If Silo still doesn't find your copy, click **Choose the game…** on the **Game** card and pick `FarmingSimulator2025.exe` in the folder the game is installed in. Silo checks that the game's `dataS.gar` is next to it, then the card says "Chosen in Silo", and **Play** starts the game directly, not through Steam. A game you choose comes before any install Silo finds on its own. If the copy you choose is in a Steam library, Silo still starts it through Steam.

If the file you chose goes missing later, for example on a drive you've unplugged, the **Game** card says so when you come back to Silo. Meanwhile Silo uses the install it finds on its own, in Steam or in Windows' installed programs, or, if there isn't one, **Play** says "The game you chose isn't there anymore" until you choose it again. **Use the Steam install** forgets your choice and goes back to the install Silo finds on its own.

![Settings, Mods folder: the folder path, where it came from and the Change button, then the Game card with the game's install folder and Choose the game…](../../assets/screens/help-mods-folder.png)

## Changing the folder

1. Click **Change…** and pick a folder. If it holds no mods yet, Silo asks first, and **Use this folder** goes ahead. Nothing is moved.
2. Silo switches to the folder and reads it. If the game still reads a different folder, Silo asks **Point Farming Simulator 25 at this folder too?**
   - **Update the game's setting** writes the new folder into FS25's `gameSettings.xml` and keeps a backup of it (`gameSettings.xml.bak`), so you can switch back later. Close FS25 first: the game rewrites that file when it exits.
   - **Only in Silo** leaves the game alone. Use it when you only want to look at or tidy another folder. It's already selected, so pressing Enter changes nothing outside Silo.

Silo doesn't ask for a folder in a [separate FS25 profile](#separate-fs25-profiles), which has settings of its own.

Once you've chosen a folder in Silo, **Use the game's folder** on the same card goes back to the one FS25 reads.

Changing folders waits for a few things first: a scan or another change has to finish, a library archive move has to finish or be cancelled, and an unfinished [Find the problem mod](/help/guided-bisection/) has to be finished or cancelled, because it belongs to the folder it started in.

## When the game reads a different folder

If Silo and the game end up on different folders, a notice says "FS25 is reading a different mods folder. Mods you activate here won't load in-game." Choose one:

- **Point FS25 here** updates the game's setting to Silo's folder, with the same backup.
- **Switch Silo to the game's folder** goes back to the folder FS25 reads.

## Several folders, each with its own library

Silo remembers each folder's library separately. Switching away and back brings that folder's library back exactly as you left it. Folders you've used before are listed under **Other folders Silo knows**, with how many mods each holds. Click **Switch** next to one to use it.

## Separate FS25 profiles

Some players keep a second FS25 profile, a folder of its own with its own settings, savegames and `mods` folder, and start the game with it using `-profile`. If your mods folder is the `mods` folder in such a profile, **Play** can start the game with that profile, so it loads the mods Silo shows instead of your main profile's.

On the **Mods folder** card, the switch is **Launch FS25 with this folder's profile**. Silo turns it on by itself when the folder next to `mods` has the game's settings files, and you can turn it off or on. While it's on, Diagnose, the "last game ended unexpectedly" notice, savegames and game settings use that profile's files, and Silo doesn't offer to change your main profile's mods folder setting for it. A library archive can't be moved into a profile folder, the same as the game's own folder.

On Linux, this works with the native Steam: **Play** asks Steam to start the game through Proton with your profile folder. Steam asks you to confirm the launch options each time, and the card reminds you: choose **Continue**. With the Flatpak version of Steam, or when Silo can't tell which Steam library or Proton prefix starts the game, the switch is hidden and the card says why.

On macOS, it isn't confirmed yet that the Mac version of the game supports a separate profile. The switch is hidden there, the card says why, and **Play** starts your main profile.

## If the folder goes missing

If a folder you chose can't be found (an unplugged drive, a renamed folder), Silo reads nothing and shows "Your mods folder isn't available", with **Try again**, **Choose another** and **Use the game's folder**. If FS25 simply hasn't created its `mods` folder yet, you'll see **Create it** and **Choose a folder** instead.

If a folder overlaps one Silo already manages in another way, Silo won't change files in it and its notice says why, with **Choose another**.

## Cloud-synced folders

If your mods folder is synced by a cloud service (OneDrive, Google Drive or Proton Drive), Silo copies active mods instead of linking them. It works, but uses more disk. Excluding `…\My Games\FarmingSimulator2025` from your cloud sync lets Silo link them again. See [Your library](/help/library/).

> On **Linux**, FS25 runs through Steam Proton and stores its setting as a Windows-style path. Silo translates it to the real folder through the Proton prefix. If it can't, the **Mods folder** card says so: choose the folder with **Change…**.
