import type { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import PageHero from '@/components/site/PageHero';
import PartnerSection from '@/components/site/PartnerSection';
import TitlesByYear from '@/components/awards/TitlesByYear';
import Reveal from '@/components/ui/Reveal';
import PhotoMasonry from '@/components/site/PhotoMasonry';
import { titles, trophyWall } from '@/data/awards';

export const metadata: Metadata = {
  title: 'Awards',
  description: "Team Megabyte's titles — ENIM Robot 10 champions in Tunisia, NERC Battle War and NASCON RoboWars champions, and more.",
};

export default function AwardsPage() {
  const featured = titles.filter((t) => t.featured);
  const [lead, ...rest] = featured;
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          media={{ type: 'image', src: '/media/photos/tunisia.jpg', alt: 'Team Megabyte celebrating in Tunisia with the Pakistan flag', position: '50% 40%' }}
          kicker={`Honours · ${titles.length} titles`}
          title="Champions"
          lead="At home, and abroad."
        />

        {/* Headline title */}
        {lead && (
          <section className="px-site py-28 md:py-36">
            <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
              <Reveal>
                <figure className="zoom relative m-0 aspect-[5/4] bg-ink-3">
                  <Image src="/media/photos/tunisia.jpg" alt={`${lead.title} — ${lead.venue}`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                </figure>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="flex flex-col gap-6">
                  <span className="kicker flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-2.5 w-2.5 bg-green" />
                    {lead.resultLabel} · {lead.year} · International
                  </span>
                  <h2 className="m-0 flex flex-col font-normal">
                    <span className="serif-i text-[clamp(40px,4.4vw,70px)] leading-none">Champions</span>
                    <span className="display text-[clamp(72px,9vw,150px)]">
                      <span className="text-green-text">abroad.</span>
                    </span>
                  </h2>
                  <p className="m-0 text-lg font-semibold">
                    {lead.title} — {lead.venue}
                  </p>
                  <p className="m-0 max-w-[520px] text-lg leading-relaxed text-white/80">{lead.description}</p>
                </div>
              </Reveal>
            </div>
          </section>
        )}

        {/* Other headline titles */}
        <section className="px-site border-t border-white/20 py-28 md:py-32">
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.1}>
                <article className="flex flex-col gap-5">
                  <div className="zoom relative aspect-[3/2] bg-ink-3">
                    <Image src={t.image!} alt={`${t.title} — ${t.venue}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute right-4 top-4 rotate-[-6deg] border-[3px] border-white bg-black/40 px-3 py-1 font-anton text-xl tracking-[0.06em] md:text-2xl">
                      {t.resultLabel.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                      {t.venue} · {t.year}
                    </span>
                    <span className="display text-[clamp(40px,4vw,56px)] leading-[0.92]">{t.title}</span>
                    <span className="max-w-[520px] text-[15px] leading-relaxed text-white/80">{t.description}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Trophy wall */}
        <section className="border-t border-white/20 bg-ink-2">
          <div className="px-site py-28 md:py-36">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 className="m-0 flex flex-col font-normal">
                <span className="serif-i text-[clamp(40px,4.4vw,70px)] leading-none">The trophy</span>
                <span className="display text-[clamp(72px,10vw,160px)]">wall</span>
              </h2>
              <p className="m-0 max-w-[360px] text-base leading-relaxed text-white/75">Podiums, cheques, silverware and headlines from every season.</p>
            </div>
            <PhotoMasonry photos={trophyWall} />
          </div>
        </section>

        <TitlesByYear heading="Every title" />
        <PartnerSection />
      </main>
      <Footer />
    </>
  );
}
