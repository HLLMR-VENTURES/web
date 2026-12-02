/**
 * The Silo launch videos on the HLLMR GAMING YouTube channel, shown with VideoFacade (nothing loads
 * from YouTube until a visitor presses play). Thumbnails are the channel's own, resized and served
 * from this site.
 *
 * List a video only once it is public. Scheduled Shorts go live at 11:00 America/Chicago on their
 * date; a page must never embed one before then, so they are added in a later release.
 */
import type { ImageMetadata } from "astro";
import showcase from "../assets/videos/showcase.jpg";
import howToCrashLog from "../assets/videos/how-to-crash-log.jpg";
import crashPark from "../assets/videos/crash-park.jpg";
import conflicts from "../assets/videos/conflicts.jpg";
import shareSet from "../assets/videos/share-set.jpg";
import findProblemMod from "../assets/videos/find-problem-mod.jpg";
import mpCheck from "../assets/videos/mp-check.jpg";
import organizeUndo from "../assets/videos/organize-undo.jpg";
import lastRun from "../assets/videos/last-run.jpg";
import modSets from "../assets/videos/mod-sets.jpg";
import verifiedBuild from "../assets/videos/verified-build.jpg";
import savegames from "../assets/videos/savegames.jpg";
import modifiedBuild from "../assets/videos/modified-build.jpg";
import controlsMap from "../assets/videos/controls-map.jpg";

export interface Video {
  /** YouTube video id. */
  id: string;
  title: string;
  thumb: ImageMetadata;
  short?: boolean;
  duration?: string;
  /** Help topic (src/content/help/<id>.md) the video is shown on, in list order. */
  help?: string;
}

export const SHOWCASE: Video = {
  id: "JE-sVn1OI4g",
  title: "Silo in two minutes",
  thumb: showcase,
};

export const VIDEOS: Video[] = [
  {
    id: "-7QD-RVu1vw",
    title: "How to find the mod that crashed FS25 in log.txt",
    thumb: howToCrashLog,
    duration: "1:23",
    help: "crash-triage",
  },
  { id: "9E6CSWyU1L4", title: "FS25 crashed? Silo names the likely mod", thumb: crashPark, short: true, help: "crash-triage" },
  { id: "EU4qLxqUPh4", title: "Catch a mod conflict before you launch", thumb: conflicts, short: true, help: "conflicts" },
  { id: "sQ-QugiebJE", title: "Share your exact mod list with friends", thumb: shareSet, short: true, help: "collections" },
  { id: "14f7SuLtG5Q", title: "Find the mod that crashed FS25, by halves", thumb: findProblemMod, short: true, help: "guided-bisection" },
  { id: "VotfHpbL7F4", title: "Joining an FS25 server? Check your mods match first", thumb: mpCheck, short: true, help: "multiplayer" },
  { id: "VQcAW6x-cqA", title: "Organize your mods folder, and undo it any time", thumb: organizeUndo, short: true, help: "curation" },
  { id: "mvW8sMtDnz4", title: "Your FS25 crash log, read for you", thumb: lastRun, short: true, help: "crash-triage" },
  { id: "Rw0KD6_rO-k", title: "A mod set for every FS25 save", thumb: modSets, short: true, help: "loadouts" },
  { id: "H7BaruPLBco", title: "Check a mod against its published build", thumb: verifiedBuild, short: true, help: "provenance" },
  { id: "QIUaRvVDg9w", title: "See which mods each save needs", thumb: savegames, short: true, help: "savegames" },
  { id: "odLyhutbq8A", title: "See which files in a mod were changed", thumb: modifiedBuild, short: true, help: "provenance" },
  { id: "FLr4mcTF5yc", title: "Every FS25 key binding on one page", thumb: controlsMap, short: true, help: "bindings" },
];
