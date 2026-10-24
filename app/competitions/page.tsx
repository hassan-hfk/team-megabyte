import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import PageHero from '@/components/site/PageHero';
import ClipTrio from '@/components/site/ClipTrio';
import SeasonRail from '@/components/competitions/SeasonRail';
import TitlesByYear from '@/components/awards/TitlesByYear';
import Reveal from '@/components/ui/Reveal';
import { clips } from '@/data/media';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Competitions',
  description: 'Every bracket, every cage, every result — Team Megabyte in competition, from NASCON and NERC to ENIM Robot 10 in Tunisia.',
};

export default function CompetitionsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          media={{ type: 'video', src: clips.competitionsHero.src, poster: clips.competitionsHero.poster }}
          kicker="Season after season"
          title="Competitions"
          lead="Every bracket, every cage, every result."
        />

        <section className="px-site py-24 md:py-32">
          <Reveal>
            <p className="m-0 max-w-[1180px] font-serif text-[clamp(32px,4.2vw,64px)] leading-[1.12]">
              Since 2022 we&apos;ve fought in brackets across Pakistan — and in 2025 we took the{' '}
              <span className="font-anton uppercase text-green-text">flag</span> abroad and brought a{' '}
              <span className="font-anton uppercase text-red">title</span> home.
            </p>
          </Reveal>
        </section>

        <SeasonRail />
        <ClipTrio
          lead="2022 → 2025,"
          title="The journey"
          text="Three cuts from the road so far — the night brackets, Hi-RoboTec, and one hit slowed right down. Turn the sound on."
          clips={[clips.journeySeason, clips.journeyHirobotec, clips.slowmo]}
          tinted
        />
        <ClipTrio
          lead="Under"
          title="the lights"
          text="Floodlights, a cage wrapped in people and a knockout in the final seconds. This is what we build for."
          clips={[clips.koLights, clips.softecCrowd, clips.showdown]}
          tinted={false}
        />
        <TitlesByYear />

        <section className="px-site border-t border-white/20 py-28 text-center md:py-36">
          <Reveal>
            <p className="serif-i m-0 text-[clamp(28px,3vw,44px)] text-white/80">Running an event?</p>
            <h2 className="display m-0 mt-3 text-[clamp(64px,9vw,140px)]">Invite us to fight</h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${site.email}?subject=Event%20invitation`} className="btn">
                Get in touch
              </a>
              <Link href="/robots" className="btn-ghost">
                Meet the machines
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
