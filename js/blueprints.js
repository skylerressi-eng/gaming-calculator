// Curated blueprint/schematic resources per game.
//
// We link to reputable community sites rather than mirroring files — this respects
// the authors' hosting and keeps downloads current. Where a site offers direct file
// downloads, we flag the entry with `direct: true` so the UI can label it.

export const BLUEPRINTS = {
  satisfactory: [
    { title: 'Satisfactory-Calculator Interactive Map — Blueprints',
      source: 'satisfactory-calculator.com',
      desc: 'Huge community library of save-file and blueprint uploads, searchable by tag and tier.',
      url: 'https://satisfactory-calculator.com/en/blueprints',
      direct: true },
    { title: 'Ficsit.app — Mods & Content Packs',
      source: 'ficsit.app',
      desc: 'Official-adjacent mod platform; many mods include blueprint packs.',
      url: 'https://ficsit.app/',
      direct: true },
    { title: 'r/SatisfactoryGame blueprints flair',
      source: 'reddit.com',
      desc: 'Weekly community shares. Often contains full-factory screenshots + .sbp files in comments.',
      url: 'https://www.reddit.com/r/SatisfactoryGame/search/?q=flair%3Ablueprint',
      direct: false },
  ],

  anno117: [
    { title: 'Anno Union — official dev hub',
      source: 'anno-union.com',
      desc: 'First-party news, dev blogs, and the forum where the Anno 117 community shares layouts.',
      url: 'https://www.anno-union.com/',
      direct: false },
    { title: 'r/anno — community layouts & blueprint sharing',
      source: 'reddit.com',
      desc: 'Screenshots and saved-layout guides; search for "117 blueprint" to filter.',
      url: 'https://www.reddit.com/r/anno/',
      direct: false },
    { title: 'Anno 1800 City Planner (works as layout reference)',
      source: 'anno1800.net',
      desc: 'Until a 117-native planner is widely adopted, the 1800 planner still maps 1:1 for farm/industry footprints.',
      url: 'https://anno1800.net/',
      direct: false },
  ],

  minecraft: [
    { title: 'minecraft-schematics.com',
      source: 'minecraft-schematics.com',
      desc: 'The largest free .schematic / .litematic repository — castles, mob farms, towns.',
      url: 'https://www.minecraft-schematics.com/',
      direct: true },
    { title: 'Planet Minecraft — Projects',
      source: 'planetminecraft.com',
      desc: 'Community builds; most include world-download or schematic files.',
      url: 'https://www.planetminecraft.com/projects/',
      direct: true },
    { title: 'Litematica mod (loader for .litematic)',
      source: 'curseforge.com',
      desc: 'You need this (or similar) to paste schematics into your world.',
      url: 'https://www.curseforge.com/minecraft/mc-mods/litematica',
      direct: true },
  ],
};
