import AutoVideo from '@/components/media/AutoVideo';
import Reveal from '@/components/ui/Reveal';
import { clips, type Clip } from '@/data/media';

/**
 * "Lights out." — the knockouts. One big featured clip (with sound) and two
 * supporting clips. Swap any of them in data/media.ts → koFavourite, slowmo, showdown.
 */
const featured: Clip = clips.koFavourite;
const support: { clip: Clip; meta: string }[] = [
  { clip: clips.slowmo, meta: 'Slow motion' },
  { clip: clips.showdown, meta: 'After the bell' },
];

export default function Knockouts() {
  return (
    <section id="knockouts" className="relative overflow-hidden border-t border-white/[0.14] bg-ink-2">
      <div className="px-site py-28 md:py-36">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <h2 className="m-0 flex flex-col font-normal">
              <span className="serif-i text-[clamp(44px,5vw,80px)] leading-none">Lights out.</span>
              <span className="display text-[clamp(88px,12vw,190px)]">
                Knock<span className="text-red">outs</span>
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex max-w-[380px] flex-col gap-4">
              <p className="m-0 text-lg leading-relaxed text-white/80">
                Three minutes, one cage, no second chances. These are the hits the stands still talk about.
              </p>
              <span className="text-[11px] uppercase tracking-[0.24em] text-white/55">Best with the sound on</span>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-[1.35fr_1fr_1fr] lg:items-end">
          <Reveal className="col-span-2 mx-auto w-full max-w-[520px] lg:col-span-1 lg:max-w-none">
            <figure className="m-0 flex flex-col gap-3">
              <div className="relative">
                <AutoVideo
                  src={featured.src}
                  poster={featured.poster}
                  label={featured.label}
                  sound={featured.sound}
                  className="block aspect-[9/16] w-full bg-ink-3 object-cover"
                />
                <span className="pointer-events-none absolute left-0 top-0 bg-red px-3 py-1.5 font-anton text-2xl leading-none tracking-[0.04em]">KO</span>
              </div>
              <figcaption className="flex items-baseline justify-between gap-4 border-t border-white/25 pt-3">
                <span className="display text-[clamp(26px,2.4vw,36px)] leading-none">{featured.caption}</span>
                <span className="shrink-0 text-[11px] uppercase tracking-[0.22em] text-white/60">The final hit</span>
              </figcaption>
            </figure>
          </Reveal>

          {support.map(({ clip, meta }, i) => (
            <Reveal key={clip.src} delay={0.1 + i * 0.1}>
              <figure className={`m-0 flex flex-col gap-3 ${i === 0 ? 'lg:mb-24' : ''}`}>
                <AutoVideo src={clip.src} poster={clip.poster} label={clip.label} sound={clip.sound} className="block aspect-[9/16] w-full bg-ink-3 object-cover" />
                <figcaption className="flex flex-col gap-1 border-t border-white/25 pt-3">
                  <span className="serif-i text-lg leading-tight text-white/85 md:text-xl">{clip.caption}</span>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-white/55">{meta}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
