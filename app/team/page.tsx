import type { Metadata } from 'next';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import PageHero from '@/components/site/PageHero';
import Crew from '@/components/home/Crew';
import Album from '@/components/home/Album';
import Reveal from '@/components/ui/Reveal';
import { values } from '@/data/team';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Team',
  description: 'Meet the engineers behind Team Megabyte — mechanical, electronics, weapons, CAD, software, strategy and media.',
};

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          media={{ type: 'image', src: '/media/photos/team-arena.jpg', alt: 'Team Megabyte gathered behind two of their robots in the arena', position: '50% 55%' }}
          kicker="Every discipline · one team"
          title="The crew"
          lead="Engineers, builders and fighters."
        />

        {/* Values */}
        <section className="px-site py-28 md:py-36">
          <Reveal>
            <h2 className="m-0 mb-14 flex flex-col font-normal">
              <span className="serif-i text-[clamp(40px,4.4vw,70px)] leading-none">What we</span>
              <span className="display text-[clamp(72px,10vw,160px)]">believe</span>
            </h2>
          </Reveal>
          <div className="grid gap-10 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.n} delay={i * 0.1}>
                <div className={`flex flex-col gap-4 border-t-2 pt-6 ${i === 2 ? 'border-green' : 'border-red'}`}>
                  <span className="serif-i text-4xl text-white/60">{v.n}</span>
                  <span className="display text-[clamp(40px,4vw,60px)]">{v.title}</span>
                  <p className="m-0 text-[17px] leading-relaxed text-white/75">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Crew withBios lead="The people behind" title="the steel" />
        <Album />

        <section className="px-site border-t border-white/20 py-28 text-center md:py-36">
          <Reveal>
            <p className="serif-i m-0 text-[clamp(28px,3vw,44px)] text-white/80">Engineer, builder, storyteller?</p>
            <h2 className="display m-0 mt-3 text-[clamp(64px,9vw,140px)]">Join the pit crew</h2>
            <div className="mt-10 flex justify-center">
              <a href={`mailto:${site.email}?subject=Joining%20Team%20Megabyte`} className="btn">
                Write to us
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
