// ─────────────────────────────────────────────────────────────
// The crew. Photos are the team posters in public/media/team/posters (961×1210).
// ─────────────────────────────────────────────────────────────

export type Member = {
  name: string;
  role: string;
  speciality: string;
  bio: string;
  image: string;
};

export const team: Member[] = [
  {
    name: 'Uzair Ahmed',
    role: 'Team captain',
    speciality: 'Mechanical systems',
    bio: 'The brain behind the bots. Uzair leads design, fabrication and strategy — three years building combat robots, zero tolerance for losing.',
    image: '/media/team/posters/uzair.jpg',
  },
  {
    name: 'Abdul Wahid',
    role: 'Electronics & controls',
    speciality: 'Embedded systems',
    bio: "Wahid makes the bots think fast and react faster. From ESCs to failsafes, every circuit on the machine has his fingerprints on it.",
    image: '/media/team/posters/wahid.jpg',
  },
  {
    name: 'Hassan Khokar',
    role: 'Drive systems',
    speciality: 'Motors & gearboxes',
    bio: "If the robot moves, Khokar designed how. He obsesses over power curves, gear ratios and torque so opponents can't escape.",
    image: '/media/team/posters/khokar.jpg',
  },
  {
    name: 'Hassan Farooq Khan',
    role: 'Software & vision',
    speciality: 'Computer vision / robotics software',
    bio: "Hassan develops the intelligence behind Megabyte's machines and the software around them — including this website.",
    image: '/media/team/posters/hassan.jpg',
  },
  {
    name: 'Hamza Chughtai',
    role: 'CAD & simulation',
    speciality: 'SolidWorks / FEA',
    bio: 'Before a single piece of metal is cut, Hamza has stress-tested it a hundred times in simulation.',
    image: '/media/team/posters/hamza.jpg',
  },
  {
    name: 'Zain Chughtai',
    role: 'Strategy & operations',
    speciality: 'Arena strategy',
    bio: 'Zain reads opponents. He studies fights before they happen, finds the weaknesses and sets the game plan for every match.',
    image: '/media/team/posters/zain.jpg',
  },
  {
    name: 'Ahmad Yar Babar',
    role: 'Media',
    speciality: 'Content & community',
    bio: 'Ahmad captures the journey — builds, pits and fights — and keeps the community close to every milestone.',
    image: '/media/team/posters/ahmad.jpg',
  },
  {
    name: 'Malik Muhammad',
    role: 'Partnerships',
    speciality: 'Sales & marketing',
    bio: 'Malik builds the partnerships that keep the machines running, presenting our robots to sponsors and events.',
    image: '/media/team/posters/malik.jpg',
  },
  {
    name: 'Momina',
    role: 'Assistant engineer · Electronics',
    speciality: 'Biomedical engineering',
    bio: 'A biomedical engineer on the electronics side of the team, Momina helps wire, test and troubleshoot the circuits that keep the machines alive in the cage.',
    image: '/media/team/posters/momina.jpg',
  },
];

export const values = [
  { n: '01', title: 'Build better', text: 'Every iteration teaches us something. We never stop improving the machines — or ourselves.' },
  { n: '02', title: 'Fight smarter', text: 'Brute force is nothing without strategy. We study, plan and adapt in real time.' },
  { n: '03', title: 'Represent Pakistan', text: 'We carry the flag into every arena. Everything we do reflects our country on the world stage.' },
];
