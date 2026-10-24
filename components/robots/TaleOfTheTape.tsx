import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import { record, winRate, type Robot } from '@/data/robots';

/** Boxing-style side-by-side comparison of two robots. */
export default function TaleOfTheTape({ a, b }: { a: Robot; b: Robot }) {
  const rows: [string, string, string][] = [
    ['Weight', a.weight, b.weight],
    ['Weapon', a.weapon, b.weapon],
    ['Top speed', a.speed, b.speed],
    ['Power', a.power, b.power],
    ['Record', record(a), record(b)],
    ['Win rate', `${winRate(a)}%`, `${winRate(b)}%`],
  ];
  return (
    <section className="px-site border-t border-white/20 py-28 md:py-36">
      <Reveal>
        <div className="mb-16 flex flex-col items-center gap-3.5 text-center">
          <span className="text-[13px] uppercase tracking-[0.24em] text-white/65">Heavyweight bout</span>
          <h2 className="serif-i m-0 text-[clamp(52px,7vw,108px)] font-normal leading-none">Tale of the tape</h2>
        </div>
      </Reveal>
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 items-center gap-6 md:grid-cols-[1fr_200px_1fr]">
        {[a, b].map((r, i) => (
          <div key={r.slug} className={`flex flex-col ${i === 0 ? 'items-end text-right md:order-1' : 'items-start md:order-3'}`}>
            <div className="zoom relative mb-6 aspect-[16/10] w-full bg-ink-3">
              <Image src={r.image} alt={r.name} fill sizes="(min-width: 768px) 40vw, 50vw" className="object-cover" />
            </div>
            <span className="display text-[clamp(56px,7vw,108px)] leading-[0.85]">{r.short}</span>
            <span className="serif-i mt-1.5 text-[22px] text-white/75">the {r.role}</span>
          </div>
        ))}
        <span className="serif-i col-span-2 order-first text-center text-[clamp(64px,7vw,120px)] leading-none md:order-2 md:col-span-1">vs</span>
      </div>
      <div className="mx-auto mt-12 max-w-[1240px] border-t-2 border-white">
        {rows.map(([label, x, y]) => (
          <div key={label} className="grid grid-cols-[1fr_auto_1fr] items-baseline gap-4 border-b border-white/20 py-5 md:grid-cols-[1fr_200px_1fr]">
            <span className="font-anton text-[clamp(22px,2.8vw,40px)] uppercase md:text-right">{x}</span>
            <span className="text-center text-[11px] uppercase tracking-[0.24em] text-white/65 md:text-xs">{label}</span>
            <span className="text-right font-anton text-[clamp(22px,2.8vw,40px)] uppercase md:text-left">{y}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
