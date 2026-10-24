// ─────────────────────────────────────────────────────────────
// Site-wide content. Edit text here — the layout picks it up.
// Anything in [brackets] is a placeholder for the team to fill.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Team Megabyte',
  tagline: "Pakistan's RoboWar combat team.",
  founded: 2022,
  city: 'Rawalpindi, Pakistan',
  email: 'mbyte830@gmail.com',
  // Second contact shown in the footer.
  captain: { name: 'Uzair Ahmed', role: 'Team captain', email: 'engr.uzairahmed002@gmail.com' },
  // Shown in the blinking "live" label on the home hero.
  liveLabel: 'Live from the cage · NASCON 2026',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/team_megabyte_/' },
    { label: 'YouTube', href: '#' }, // no channel yet
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hassanhfk/' },
  ],
};

export const navLinks = [
  { href: '/robots', label: 'Robots' },
  { href: '/competitions', label: 'Competitions' },
  { href: '/awards', label: 'Awards' },
  { href: '/team', label: 'Team' },
  { href: '/sponsors', label: 'Sponsors' },
];

// The four numbers in the hero strip.
export const stats = [
  { value: '36', label: 'national events' },
  { value: '7+', label: 'robots built' },
  { value: '4', label: 'years in the game' },
  { value: '2023', label: 'first title abroad', accent: true },
];

// The hero background videos.
// - Desktop/tablet (`src`): three vertical clips side by side (1636×960), so every
//   shot is shown whole — nothing is zoomed in.
// - Phones (`mobileSrc`): one vertical reel (540×960).
// Keep the first frame of each on a shot where Megabyte is clearly visible —
// it's also the poster shown while the video loads.
export const heroVideo = {
  src: '/media/hero/hero-reel.mp4',
  poster: '/media/hero/hero-reel.jpg',
  mobileSrc: '/media/hero/hero-reel-mobile.mp4',
  mobilePoster: '/media/hero/hero-reel-mobile.jpg',
};

// TRY-OUT: the three videos from the old site (public/videos) side by side
// behind the title on desktop/tablet. Phones keep `heroVideo.mobileSrc`.
// To go back to the combined reel above, set this to `null`.
export const heroPanels: { src: string; poster: string }[] | null = [
  { src: '/videos/video1.mp4', poster: '/media/hero/panel-1.jpg' },
  { src: '/videos/video2.mp4', poster: '/media/hero/panel-2.jpg' },
  { src: '/videos/video3.mp4', poster: '/media/hero/panel-3.jpg' },
];

// The whole-team photo under "Forged in battle…" on the home page.
// It is shown uncropped at its own shape, so set `width`/`height` to the
// photo's pixel size when you change it.
export const teamBanner = {
  src: '/media/photos/team-poster.jpg',
  width: 1200,
  height: 896,
  alt: 'The whole of Team Megabyte crouched around Megabyte in the workshop — "The minds behind the beasts"',
  quote: 'Built by friends, fought in front of packed stands.',
  caption: 'The whole team',
};
