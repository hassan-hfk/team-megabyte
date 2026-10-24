// ─────────────────────────────────────────────────────────────
// Robots. `image` = original colour, `imagePop` = black & white
// with the red kept (the "colour pop" look used across the site).
// `model` = the 3D model opened by "View 3D model".
// ─────────────────────────────────────────────────────────────

export type Robot = {
  slug: string;
  name: string;
  short: string; // big poster label, e.g. "V-3"
  weightClass: 'Heavyweight' | 'Featherweight' | 'Beetleweight';
  role: string; // one-word billing, e.g. "flagship"
  weight: string;
  weapon: string;
  speed: string;
  power: string;
  wins: number;
  battles: number;
  tagline: string;
  description: string;
  image: string;
  imagePop: string;
  model: string;
};

export const robots: Robot[] = [
  {
    slug: 'megabyte-v3',
    name: 'Megabyte V-3',
    short: 'V-3',
    weightClass: 'Heavyweight',
    role: 'flagship',
    weight: '60 kg',
    weapon: 'Vertical spinner',
    speed: '22 km/h',
    power: '48V / 30A',
    wins: 18,
    battles: 23,
    tagline: 'Our latest and most devastating machine.',
    description:
      'V-3 pushes every boundary we know — faster, harder and more lethal than anything we have built before.',
    image: '/media/robots/v3.jpg',
    imagePop: '/media/robots/v3-red.jpg',
    model: '/models/megabyte-v2.glb',
  },
  {
    slug: 'megabyte-v2',
    name: 'Megabyte V-2',
    short: 'V-2',
    weightClass: 'Heavyweight',
    role: 'champion',
    weight: '57 kg',
    weapon: 'Vertical spinner',
    speed: '20 km/h',
    power: '48V / 28A',
    wins: 12,
    battles: 15,
    tagline: 'The one that put us on the map — and won in Tunisia.',
    description:
      "Our first truly battle-hardened robot. Refined after V-1's lessons, it dominated regional competitions, earned our first podium and took the ENIM Robot 10 title.",
    image: '/media/robots/v2.jpg',
    imagePop: '/media/robots/v2-red.jpg',
    model: '/models/megabyte-v2.glb',
  },
  {
    slug: 'megabyte-v1',
    name: 'Megabyte V-1',
    short: 'V-1',
    weightClass: 'Heavyweight',
    role: 'original',
    weight: '65 kg',
    weapon: 'Horizontal disc',
    speed: '18 km/h',
    power: '36V / 25A',
    wins: 4,
    battles: 8,
    tagline: 'Where it all began.',
    description:
      'Our first ever combat robot — rough around the edges, but it taught us everything we know. Every scar on its frame is a lesson learned.',
    image: '/media/robots/v1.jpg',
    imagePop: '/media/robots/v1-red.jpg',
    model: '/models/megabyte-v2.glb',
  },
  {
    slug: 'pappu-wehshi',
    name: 'Pappu Wehshi',
    short: 'Pappu Wehshi',
    weightClass: 'Featherweight',
    role: 'menace',
    weight: '13.6 kg',
    weapon: 'Undercutter',
    speed: '30 km/h',
    power: '24V / 20A',
    wins: 9,
    battles: 11,
    tagline: "Don't let the name fool you.",
    description:
      'A featherweight menace — low, fast and relentless. Its undercutter blade catches opponents off-guard every single time.',
    image: '/media/robots/pappu.jpg',
    imagePop: '/media/robots/pappu-red.jpg',
    model: '/models/megabyte-v2.glb',
  },
];

export const record = (r: Robot) => `${r.wins}–${r.battles - r.wins}`;
export const winRate = (r: Robot) => Math.round((r.wins / r.battles) * 100);
