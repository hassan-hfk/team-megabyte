import type { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import PageHero from '@/components/site/PageHero';
import AutoVideo from '@/components/media/AutoVideo';
import Reveal from '@/components/ui/Reveal';
import { sponsors, tiers } from '@/data/sponsors';
import { clips } from '@/data/media';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Sponsors',
  description: 'Partner with Team Megabyte — your logo on the chassis, in the cage and in every highlight. Platinum, Gold and Silver partnerships.',
};

const reasons = [
  { kicker: 'In the cage', title: 'On the steel', text: 'Your logo rides on the armour that takes the hits — front and centre in every bout.', media: { type: 'video' as const, clip: clips.closeup } },
  { kicker: 'In the stands', title: 'In the crowd', text: 'Packed stands, phone torches up and a camera in every hand at every event.', media: { type: 'video' as const, clip: clips.softecCrowd } },
  { kicker: 'Online', title: 'In every reel', text: 'Fight footage, build videos and team stories across our channels, all season long.', media: { type: 'video' as const, clip: clips.koLights } },
];

export default function SponsorsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          media={{ type: 'image', src: '/media/robots/top.jpg', alt: 'Megabyte from above, sponsor logos on its armour', filter: 'brightness(.85)' }}
          kicker="Partners"
          title="Sponsors"
          lead="Your name on the steel."
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}?subject=Sponsoring%20Team%20Megabyte`} className="btn">
              Become a partner
            </a>
            <a href="#tiers" className="btn-ghost">
              See the tiers
            </a>
          </div>
        </PageHero>

        {/* Current partners */}
        <section className="px-site py-28 md:py-36">
          <Reveal>
            <h2 className="m-0 mb-12 flex flex-col font-normal">
              <span className="serif-i text-[clamp(40px,4.4vw,70px)] leading-none">Backed by</span>
              <span className="display text-[clamp(72px,10vw,160px)]">our partners</span>
            </h2>
          </Reveal>
          <div className="grid gap-px border border-white/[0.14] bg-white/[0.14] sm:grid-cols-2 lg:grid-cols-4">
            {sponsors.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.06} className="bg-black">
                <article className="flex h-full flex-col gap-5 p-7">
                  <span className={`self-start px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${s.tier === 'Platinum' ? 'bg-white text-black' : s.tier === 'Gold' ? 'bg-green' : 'border border-white/40'}`}>
                    {s.tier}
                  </span>
                  <div className="flex min-h-[64px] items-center">
                    {s.logo ? (
                      <Image src={s.logo} alt={s.name} width={180} height={48} className="h-11 w-auto" />
                    ) : (
                      <span className="display text-[34px] leading-none">{s.name}</span>
                    )}
                  </div>
                  <span className="serif-i text-xl text-white/85">{s.type}</span>
                  <p className="m-0 text-[15px] leading-relaxed text-white/70">{s.contribution}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Why sponsor */}
        <section className="border-t border-white/20 bg-ink-2">
          <div className="px-site py-28 md:py-36">
            <Reveal>
              <h2 className="m-0 mb-12 flex flex-col font-normal">
                <span className="serif-i text-[clamp(40px,4.4vw,70px)] leading-none">Where your</span>
                <span className="display text-[clamp(72px,10vw,160px)]">name goes</span>
              </h2>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {reasons.map((r, i) => (
                <Reveal key={r.title} delay={i * 0.1}>
                  <article className="flex flex-col gap-4">
                    <div className="zoom relative aspect-[9/16] bg-ink-3">
                      <AutoVideo src={r.media.clip.src} poster={r.media.clip.poster} label={r.media.clip.label} className="absolute inset-0 h-full w-full object-cover" />
                    </div>
                    <span className="text-xs uppercase tracking-[0.22em] text-white/70">{r.kicker}</span>
                    <span className="display text-[44px]">{r.title}</span>
                    <p className="m-0 text-[16px] leading-relaxed text-white/75">{r.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Tiers */}
        <section id="tiers" className="px-site scroll-mt-20 border-t border-white/20 py-28 md:py-36">
          <Reveal>
            <h2 className="display m-0 mb-12 text-[clamp(72px,10vw,160px)]">The tiers</h2>
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-3">
            {tiers.map((t, i) => {
              const featured = t.tier === 'Gold';
              return (
                <Reveal key={t.tier} delay={i * 0.1}>
                  <article className={`flex h-full flex-col gap-6 p-8 ${featured ? 'border-2 border-green bg-green/[0.06]' : 'border border-white/20'}`}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="display text-[56px] leading-none">{t.tier}</span>
                      {featured && <span className="bg-green px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]">Recommended</span>}
                    </div>
                    <span className="serif-i text-3xl">{t.price}</span>
                    <ul className="m-0 flex list-none flex-col border-t border-white/20 p-0">
                      {t.benefits.map((b) => (
                        <li key={b} className="flex items-center gap-3 border-b border-white/10 py-3.5 text-[15px] text-white/85">
                          <span aria-hidden="true" className={`h-1.5 w-1.5 flex-none ${featured ? 'bg-green' : 'bg-white/70'}`} />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={`mailto:${site.email}?subject=${encodeURIComponent(`${t.tier} sponsorship`)}`}
                      className={`${featured ? 'btn' : 'btn-ghost'} mt-auto justify-center`}
                    >
                      Talk to us about {t.tier}
                    </a>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="px-site border-t border-white/20 py-28 text-center md:py-36">
          <Reveal>
            <p className="serif-i m-0 text-[clamp(28px,3vw,44px)] text-white/80">Ready when you are.</p>
            <h2 className="display m-0 mt-3 text-[clamp(64px,9vw,140px)]">
              Back the <span className="text-red">next machine</span>
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${site.email}?subject=Sponsoring%20Team%20Megabyte`} className="btn">
                Become a partner
              </a>
              <a href={`mailto:${site.email}`} className="btn-ghost">
                {site.email}
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
