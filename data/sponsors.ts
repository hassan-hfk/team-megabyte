// ─────────────────────────────────────────────────────────────
// Sponsors and sponsorship tiers (carried over from the old site —
// please confirm names, tiers and what each partner provides).
// Add a `logo` (white/transparent PNG in public/media/sponsors)
// to show a logo instead of the wordmark.
// ─────────────────────────────────────────────────────────────

export type Sponsor = {
  name: string;
  tier: 'Platinum' | 'Gold' | 'Silver';
  type: string;
  contribution: string;
  logo?: string;
};

export const sponsors: Sponsor[] = [
  {
    name: 'TradeLink Industries',
    tier: 'Platinum',
    type: 'Manufacturing partner',
    contribution: 'Precision CNC machining, raw materials and in-kind fabrication support for all robot builds.',
  },
  {
    name: 'Soul Industries',
    tier: 'Gold',
    type: 'Electronics sponsor',
    contribution: 'Motor controllers, LiPo battery packs and drive electronics for every competition season.',
    logo: '/media/sponsors/soul-industries.png',
  },
  {
    name: 'OGDCL',
    tier: 'Gold',
    type: 'Materials sponsor',
    contribution: 'Wear plate, titanium sheet stock and specialty alloys used across all robot classes.',
  },
  {
    name: 'RAPIDEV',
    tier: 'Silver',
    type: 'Event sponsor',
    contribution: 'Competition entry fees and travel support.',
  },
];

export const tiers = [
  {
    tier: 'Platinum',
    price: 'Custom',
    benefits: ['Logo on every robot', 'Full website feature', 'Social media campaign', 'Event photoshoots', 'Video documentary feature', 'Dedicated press release', 'Priority contact & reports'],
  },
  {
    tier: 'Gold',
    price: 'PKR 200,000+',
    benefits: ['Logo on robot chassis', 'Website sponsor page', 'Social media mentions', 'Event photography', 'Quarterly reports'],
  },
  {
    tier: 'Silver',
    price: 'PKR 75,000+',
    benefits: ['Logo on team banner', 'Website listing', 'Social media shout-out', 'Event recognition'],
  },
];
