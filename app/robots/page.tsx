import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import PageHero from '@/components/site/PageHero';
import ClipTrio from '@/components/site/ClipTrio';
import RobotRows from '@/components/robots/RobotRows';
import TaleOfTheTape from '@/components/robots/TaleOfTheTape';
import Reveal from '@/components/ui/Reveal';
import { robots } from '@/data/robots';
import { clips } from '@/data/media';

export const metadata: Metadata = {
  title: 'Robots',
  description: 'Megabyte V-3, V-2, V-1 and Pappu Wehshi — the combat robots of Team Megabyte, with specs, records and interactive 3D models.',
};

export default function RobotsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          media={{ type: 'video', src: clips.robotsHero.src, poster: clips.robotsHero.poster }}
          kicker={`The machines · ${robots.length} on record`}
          title="The fighters"
          lead="Steel, spinners and scars."
        />

        <section className="px-site py-24 md:py-32">
          <Reveal>
            <p className="m-0 max-w-[1180px] font-serif text-[clamp(32px,4.2vw,64px)] leading-[1.12]">
              Every robot we build is a statement — engineered to{' '}
              <span className="font-anton uppercase text-red">destroy</span>, tested in battle and refined through fire. Open any of them in{' '}
              <span className="font-anton uppercase text-green-text">3D</span> and see how it&apos;s put together.
            </p>
          </Reveal>
        </section>

        <RobotRows />
        <TaleOfTheTape a={robots[0]} b={robots[1]} />
        <ClipTrio
          lead="Behind"
          title="the cage"
          text="Between bouts there are minutes, not hours. Wrenches, batteries, a crowd pressed against the fence — and a machine that has to be ready to go again."
          clips={[clips.partNobodySees, clips.btsPit, clips.pit]}
        />

        <section className="px-site border-t border-white/20 py-28 text-center md:py-36">
          <Reveal>
            <p className="serif-i m-0 text-[clamp(28px,3vw,44px)] text-white/80">Want to see them in action?</p>
            <h2 className="display m-0 mt-3 text-[clamp(64px,9vw,140px)]">Watch them fight</h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/competitions" className="btn">
                Competitions
              </Link>
              <Link href="/awards" className="btn-ghost">
                Titles won
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
