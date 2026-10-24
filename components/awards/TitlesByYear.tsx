import Reveal from '@/components/ui/Reveal';
import ResultBadge from '@/components/ui/ResultBadge';
import { titles } from '@/data/awards';

/** Every result, grouped under big serif years. */
export default function TitlesByYear({ heading = 'Results' }: { heading?: string }) {
  const years = Array.from(new Set(titles.map((t) => t.year))).sort((a, b) => Number(b) - Number(a));
  return (
    <section className="px-site border-t border-white/20 py-28 md:py-36">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display m-0 text-[clamp(72px,10vw,160px)]">{heading}</h2>
        <div className="flex gap-6 text-[13px] uppercase tracking-[0.18em] text-white/80">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-2.5 w-2.5 bg-green" />
            Title
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-2.5 w-2.5 bg-red" />
            Podium
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-14">
        {years.map((y) => (
          <Reveal key={y}>
            <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
              <span className="serif-i text-[clamp(56px,6vw,96px)] leading-none">{y}</span>
              <ol className="m-0 list-none border-t-2 border-green p-0">
                {titles
                  .filter((t) => t.year === y)
                  .map((t) => (
                    <li
                      key={t.title}
                      className="grid grid-cols-[40px_minmax(0,1fr)] items-center gap-x-4 gap-y-1 border-b border-white/[0.14] px-2 py-5 transition-colors hover:bg-green/10 md:grid-cols-[44px_minmax(0,1fr)_minmax(0,1fr)_auto] md:gap-5"
                    >
                      <ResultBadge result={t.result} />
                      <span className="font-anton text-[24px] uppercase leading-tight md:text-[28px]">{t.title}</span>
                      <span className="col-start-2 text-[15px] text-white/75 md:col-start-auto">
                        {t.event} · {t.venue}
                      </span>
                      <span className="col-start-2 text-xs uppercase tracking-[0.2em] text-green-text md:col-start-auto md:text-right">
                        {t.resultLabel}
                        {t.robot ? ` · ${t.robot}` : ''}
                      </span>
                    </li>
                  ))}
              </ol>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
