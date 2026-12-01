# Team Megabyte Website

> Website for Pakistan's RoboWar combat robotics team, with interactive 3D robot models.

The official website of **Team Megabyte**, a RoboWar combat robotics team from Pakistan. It presents the team's robots with interactive 3D CAD models, a milestone timeline, competitions, awards, team members and sponsors.

<p align="center">
  <img src="docs/screenshots/home.jpg" width="800" alt="Team Megabyte home page"/>
</p>

<p align="center">
  <img src="docs/screenshots/robots.jpg" width="49%" alt="Robots page with specs for each bot"/>
  <img src="docs/screenshots/milestones.jpg" width="49%" alt="Stats and milestone timeline"/>
</p>

**Contents:** [At a glance](#at-a-glance) · [Technical overview](#technical-overview) · [Getting started](#getting-started)

---

## At a glance

**What it is.** The public website of Team Megabyte, a combat robotics team. It presents their robots with specs and 3D CAD models, a milestone timeline, competitions, awards, team and sponsors.

**Why it matters.** A team that competes internationally needs a site that shows off the machines properly to fans and sponsors. The interactive 3D viewer lets visitors inspect a robot in the browser.

**Highlights**

- React Three Fiber viewer that loads each robot's .glb CAD model with orbit controls
- Robot spec cards (weight, weapon, speed, power, wins)
- Milestone timeline from 2022 to the 2025 international debut
- Framer Motion scroll animations and SEO / Open Graph metadata

**Stack:** Next.js 14, React 18, TypeScript, Tailwind CSS, Three.js, Framer Motion

---

## Technical overview

### Features

- **Robots page** with weight, weapon, top speed and power specs for each bot, plus a win/battle counter
- **Interactive 3D CAD viewer** (React Three Fiber + drei) that loads the robot's `.glb` model with orbit controls
- **Milestone timeline** from founding in 2022 to the 2025 international debut
- Competitions page with battle videos, awards, team and sponsors pages
- Scroll animations with Framer Motion and an animated particle background
- SEO metadata and Open Graph tags for sharing

### Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion · Three.js · React Three Fiber

### Project structure

```
app/
├── page.tsx            # Home: hero, stats, milestones, highlights
├── robots/             # Robot cards and 3D model launcher
├── competitions/       # Events and battle videos
├── awards/  team/  sponsors/
components/
├── Modelviewer.tsx     # GLB viewer with orbit controls and auto-fit
├── Milestonetimeline.tsx
├── Navbar.tsx  Footer.tsx  ParticlesBackground.tsx
public/
├── images/  videos/
└── models/             # Robot CAD models (.glb)
```

---

## Getting started

### Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```
