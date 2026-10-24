// ─────────────────────────────────────────────────────────────
// Titles and results. Used by the home page (Honours),
// /awards and /competitions — edit once, updates everywhere.
// `result`: 'champion' shows a green W, 'podium' a red badge.
// ─────────────────────────────────────────────────────────────

export type Result = 'champion' | 'podium';

export type Title = {
  year: string;
  title: string;
  event: string;
  venue: string;
  result: Result;
  resultLabel: string;
  robot?: string;
  featured?: boolean;
  /** Shown in the Competitions page "Headline events" rail (needs `image`). */
  headline?: boolean;
  image?: string;
  description?: string;
  international?: boolean;
};

export const titles: Title[] = [
  {
    year: '2025',
    title: 'ENIM Robot 10',
    event: 'ENIM Robot 10',
    venue: "École Nationale d'Ingénieurs de Monastir, Tunisia",
    result: 'champion',
    resultLabel: 'Champion',
    robot: 'Megabyte V-2',
    featured: true,
    headline: true,
    international: true,
    image: '/media/photos/tunisia.jpg',
    description:
      "Megabyte V-2 stormed through the grand arena bracket. After a streak of decisive victories it stood alone as the event's champion — Pakistan's flag on the podium.",
  },
  {
    year: '2025',
    title: 'NERC Battle War',
    event: 'NERC',
    venue: 'NUST EME, Rawalpindi',
    result: 'champion',
    resultLabel: 'Champion',
    robot: 'Megabyte V-2',
    featured: true,
    headline: true,
    image: '/media/photos/nerc.jpg',
    description: 'In front of a roaring crowd, Megabyte went undefeated through the entire bracket — eight opponents down.',
  },
  {
    year: '2025',
    title: 'NASCON RoboWars',
    event: 'NASCON',
    venue: 'FAST, Islamabad',
    result: 'champion',
    resultLabel: 'Champion',
    robot: 'Megabyte V-2',
    featured: true,
    headline: true,
    image: '/media/robots/v2.jpg',
    description: 'Dominating from start to finish — seven consecutive victories and a flawless run to the title.',
  },
  {
    year: '2024',
    title: 'NERC RoboWars',
    event: 'NERC',
    venue: 'NUST EME, Rawalpindi',
    result: 'champion',
    resultLabel: 'Winner',
    headline: true,
    image: '/media/awards/nerc-2024-winner.jpg',
    description: 'National Engineering Robotics Contest 2024 — winners of the RoboWars category, cheque presented on stage at NUST.',
  },
  {
    year: '2024',
    title: "SOFTEC '24 RoboWars",
    event: 'SOFTEC',
    venue: 'FAST NUCES, Lahore',
    result: 'champion',
    resultLabel: 'Winner',
    headline: true,
    image: '/media/awards/softec-24-winner.jpg',
    description: 'First position at SOFTEC 2024 in Lahore — a packed arena and the winner’s cheque on the main stage.',
  },
  { year: '2024', title: 'Heavyweight Arena Champion', event: 'NASCON', venue: 'FAST, Islamabad', result: 'champion', resultLabel: 'Champion' },
  { year: '2024', title: 'Heavyweight Knockout Champion', event: 'YRT', venue: 'Peshawar', result: 'champion', resultLabel: 'Champion' },
  { year: '2023', title: 'Grand Champion — Heavyweight', event: 'Youth Robotec', venue: 'UET Peshawar', result: 'champion', resultLabel: 'Champion' },
  {
    year: '2023',
    title: 'Hi-RoboTec — Heavyweight Combat',
    event: 'Hi-RoboTec',
    venue: 'HITEC University, Taxila',
    result: 'champion',
    resultLabel: 'Champion',
    headline: true,
    image: '/media/photos/team-arena.jpg',
    description: 'Heavyweight combat champions at Hi-RoboTec, HITEC University — the whole squad behind the machines at the winning moment.',
  },
  { year: '2022', title: 'Heavyweight Bracket Winner', event: 'NERC', venue: 'NUST', result: 'champion', resultLabel: 'Winner' },
  { year: '2022', title: 'Heavyweight Finals Champion', event: 'SOFTEC', venue: 'Lahore', result: 'champion', resultLabel: 'Champion' },
];

// Trophy wall on /awards — shown uncropped, so keep `width`/`height` equal to
// each photo's pixel size. Captions in [brackets] need the event name.
export const trophyWall = [
  { src: '/media/awards/in-the-news.jpg', width: 954, height: 622, alt: 'Team Megabyte with a winner plaque, featured in the news', caption: "In the news · Pakistan's first global combat robotics title" },
  { src: '/media/awards/nerc-2024-winner.jpg', width: 1172, height: 973, alt: 'Team Megabyte receiving the NERC 2024 RoboWars winner cheque at NUST', caption: 'NERC 2024 · Winner, RoboWars' },
  { src: '/media/awards/softec-24-winner.jpg', width: 686, height: 676, alt: 'Team Megabyte on stage with the Softec 2024 winner cheque', caption: "Softec '24 · Winner" },
  { src: '/media/awards/robo-rumble-runner-up.jpg', width: 970, height: 1162, alt: 'Six team members in Megabyte T-shirts holding a runner-up award at night', caption: 'Runner-up · Robo Rumble' },
  { src: '/media/photos/stage.jpg', width: 1800, height: 1350, alt: 'Team Megabyte on stage with a prize cheque', caption: 'On stage · [event]' },
  { src: '/media/photos/award-night.jpg', width: 1200, height: 1600, alt: 'Team Megabyte with a trophy at a night ceremony', caption: 'Trophy night · [event]' },
  { src: '/media/photos/pasha.jpg', width: 1280, height: 960, alt: 'Team Megabyte at the HBL P@SHA awards', caption: 'HBL P@SHA Awards' },
  { src: '/media/robots/winner.jpg', width: 1200, height: 1600, alt: 'A winner trophy held over Megabyte', caption: 'Winner · [event]' },
  { src: '/media/robots/thunder.jpg', width: 1200, height: 1600, alt: 'Runner-up trophy resting on a yellow and black robot', caption: 'Runner-up · [event]' },
];
