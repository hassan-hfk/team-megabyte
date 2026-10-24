// ─────────────────────────────────────────────────────────────
// Photo album + short videos. Swap files in public/media and edit
// captions here. Album photos are shown uncropped at their own shape,
// so set `width`/`height` to each photo's pixel size.
// ─────────────────────────────────────────────────────────────

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

// Home "The season album" — team pictures (awards live in data/awards.ts → trophyWall).
export const album: Photo[] = [
  { src: '/media/photos/workshop-sparks.jpg', width: 968, height: 1138, alt: 'A team member cutting steel with an angle grinder, sparks flying', caption: 'In the workshop' },
  { src: '/media/photos/early-days.jpg', width: 1155, height: 850, alt: 'Four team members crouched around an early robot with tools and a remote', caption: 'Where it started' },
  { src: '/media/photos/softec-night.jpg', width: 1186, height: 1166, alt: 'Five team members in black polos crouched behind Megabyte at a night event', caption: 'Softec, Lahore · after dark' },
  { src: '/media/photos/team-arena.jpg', width: 1800, height: 1350, alt: 'Team Megabyte celebrating a win at Hi-RoboTec, gathered behind two robots', caption: 'Winning moment · Hi-RoboTec' },
  { src: '/media/photos/arena-day.jpg', width: 1162, height: 872, alt: 'The squad kneeling in the arena behind two robots on a red floor', caption: 'Two machines, one squad' },
  { src: '/media/photos/gold-a.jpg', width: 1125, height: 1500, alt: 'Two team members kneeling behind Megabyte at sunset', caption: 'Golden hour' },
  { src: '/media/photos/team-day.jpg', width: 1280, height: 960, alt: 'Team Megabyte crouched with their robot in front of a packed stand', caption: 'Arena day · [event]' },
  { src: '/media/photos/team-night.jpg', width: 1200, height: 1600, alt: 'The team at night with their robots', caption: 'After dark' },
  { src: '/media/photos/gold-four.jpg', width: 2000, height: 1500, alt: 'Four team members kneeling behind their robot at golden hour', caption: 'The pit, golden hour' },
  { src: '/media/photos/gold-b.jpg', width: 1125, height: 1500, alt: 'Two team members at sunset with their robot', caption: 'Pit crew' },
];

export type Clip = { src: string; poster: string; caption: string; label: string; sound?: boolean };

export const clips = {
  // ── Knockouts & fights ───────────────────────────────────────
  // Home "Knockouts" (the big one). IMG_4847: the KO and the team running onto the floor.
  koFavourite: { src: '/media/reels/ko-favourite.mp4', poster: '/media/reels/ko-favourite.jpg', caption: 'Our favourite knockout', label: 'Megabyte knocks out an opponent and the team runs onto the arena floor', sound: true },
  // Home "They came for the sparks" + Competitions "Under the lights". FD0B5CAB: last seconds.
  koLights: { src: '/media/reels/ko-lights.mp4', poster: '/media/reels/ko-lights.jpg', caption: 'Knockout under the lights', label: 'A night fight in the NASCON cage ending in a knockout', sound: true },
  // Home "Knockouts". Old site video 2 — black-and-white slow motion.
  slowmo: { src: '/media/reels/slowmo-hit.mp4', poster: '/media/reels/slowmo-hit.jpg', caption: 'The hit, slowed down', label: 'Slow-motion hit launching a robot into the air' },
  // Home "Knockouts" + Competitions "Under the lights". IMG_9574: the showdown after the match.
  showdown: { src: '/media/reels/showdown.mp4', poster: '/media/reels/showdown.jpg', caption: 'The showdown', label: 'Megabyte squaring up in the NASCON cage in front of a packed crowd' },

  // ── Crowd ────────────────────────────────────────────────────
  // Home "They came for the sparks" + Sponsors "In the crowd"
  crowd: { src: '/media/reels/crowd.mp4', poster: '/media/reels/crowd.jpg', caption: 'Lights up, night fight', label: 'The crowd at a night event, phone lights in the air' },
  // Competitions "Under the lights" + Sponsors. IMG_0066: Softec, Lahore.
  softecCrowd: { src: '/media/reels/softec-crowd.mp4', poster: '/media/reels/softec-crowd.jpg', caption: 'Softec, Lahore', label: 'A crowd packed around the arena at Softec in Lahore' },

  // ── Behind the scenes & close-ups ────────────────────────────
  // Robots "Behind the cage" — the team's own edit, with its audio.
  partNobodySees: { src: '/media/reels/part-nobody-sees.mp4', poster: '/media/reels/part-nobody-sees.jpg', caption: 'The part nobody sees', label: 'The team rebuilding Megabyte between fights', sound: true },
  // Robots "Behind the cage". IMG_9558: maintenance in the pit.
  btsPit: { src: '/media/reels/bts-pit.mp4', poster: '/media/reels/bts-pit.jpg', caption: 'Wrenches out', label: 'The team repairing Megabyte between fights' },
  // Robots "Behind the cage"
  pit: { src: '/media/reels/pit.mp4', poster: '/media/reels/pit.jpg', caption: 'The pit, minutes before', label: 'The team repairing a robot in the pit at night' },
  // Sponsors "On the steel". F1AD5734: Megabyte's armour and sponsor plates up close.
  closeup: { src: '/media/reels/closeup.mp4', poster: '/media/reels/closeup.jpg', caption: 'Up close', label: 'Close-up of Megabyte\'s armour and sponsor plates' },

  // ── The journey (old site videos + Hi-RoboTec), full length ──
  // Competitions "The journey" (with slowmo above)
  journeySeason: { src: '/media/reels/journey-season.mp4', poster: '/media/reels/journey-season.jpg', caption: 'Season after season', label: 'Night fight under blue lights', sound: true },
  journeyHirobotec: { src: '/media/reels/journey-hirobotec.mp4', poster: '/media/reels/journey-hirobotec.jpg', caption: 'Hi-RoboTec', label: 'Megabyte fighting at Hi-RoboTec', sound: true },

  // ── Landscape reels ──────────────────────────────────────────
  // Robots page hero. Three vertical shots of Megabyte side by side (1636×960) — nothing zoomed in.
  robotsHero: { src: '/media/reels/robots-hero.mp4', poster: '/media/reels/robots-hero.jpg', caption: 'Megabyte', label: 'Three shots of Megabyte fighting, side by side' },
  // Home "Season reel" — the team's own vertical edit, played whole with its music.
  season: { src: '/media/reels/season-reel.mp4', poster: '/media/reels/season-reel.jpg', caption: 'Season reel', label: 'Season reel edited by the team: the pit, the cage, the crowd and the hits', sound: true },
  // Competitions page hero. Three vertical shots side by side (cage, crowd, knockout).
  competitionsHero: { src: '/media/reels/competitions-hero.mp4', poster: '/media/reels/competitions-hero.jpg', caption: 'Competitions', label: 'The cage, the crowd and a knockout, side by side' },
} satisfies Record<string, Clip>;

// Chapters shown next to the home season reel (click to jump). `t` = start, in seconds.
// If you replace the season reel, update or delete these.
export const seasonChapters = [
  { t: 0, title: 'Up close', note: 'Megabyte before the bell' },
  { t: 1.5, title: 'Torches up', note: 'The night crowd arrives' },
  { t: 3, title: 'Into the cage', note: 'First contact' },
  { t: 6, title: 'Between bouts', note: 'Hands on the drive' },
  { t: 7.5, title: 'Steel on steel', note: 'The NASCON cage' },
  { t: 10, title: 'The stands erupt', note: 'Every hit, out loud' },
  { t: 13, title: 'Fix it, fight again', note: 'Pit to cage in minutes' },
  { t: 17, title: 'Hands up', note: 'The crowd takes over' },
  { t: 20.5, title: 'The final hit', note: 'Megabyte, slowed down' },
];
