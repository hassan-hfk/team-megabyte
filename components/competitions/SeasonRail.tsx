import Image from 'next/image';
import { titles } from '@/data/awards';

/** Horizontally scrolling row of headline events — titles marked `headline: true` in data/awards.ts. */
export default function SeasonRail() {
  const featured = titles.filter((t) => t.headline && t.image);
  return (
    <section className="border-t border-white/20">
      <div className="px-site flex flex-wrap items-end justify-between gap-6 pb-10 pt-28 md:pt-32">
        <h2 className="m-0 flex flex-col font-normal">
          <span className="serif-i text-[clamp(40px,4.4vw,70px)] leading-none">Headline</span>
          <span className="display text-[clamp(72px,10vw,160px)]">events</span>
        </h2>
        <span className="text-[13px] uppercase tracking-[0.18em] text-white/75">Scroll →</span>
      </div>
      <div className="px-site overflow-x-auto pb-20 [scrollbar-color:#444_transparent] [scrollbar-width:thin]">
        <div className="flex w-max gap-5">
          {featured.map((t) => (
            <article key={t.title} className="flex w-[78vw] max-w-[460px] flex-none flex-col gap-4 sm:w-[420px]">
              <div className="zoom relative aspect-[4/3] bg-ink-3">
                <Image src={t.image!} alt={`${t.title} — ${t.venue}`} fill sizes="460px" className="object-cover" />
                <span className={`absolute left-4 top-4 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${t.result === 'champion' ? 'bg-green' : 'bg-red'}`}>
                  {t.resultLabel}
                </span>
                {t.international && (
                  <span className="absolute right-4 top-4 bg-black/70 px-3 py-1.5 text-xs uppercase tracking-[0.18em]">International</span>
                )}
              </div>
              <div className="flex flex-col gap-2 border-t border-white/30 pt-3.5">
                <span className="serif-i text-[19px] text-white/80">
                  {t.venue} · {t.year}
                </span>
                <span className="display text-4xl leading-[0.95]">{t.title}</span>
                {t.description && <p className="m-0 text-[15px] leading-relaxed text-white/70">{t.description}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
