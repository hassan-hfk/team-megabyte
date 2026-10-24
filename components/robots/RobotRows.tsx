'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import { CubeIcon } from '@/components/ui/Icons';
import ModelModal from '@/components/robots/ModelModal';
import { robots, record, winRate, type Robot } from '@/data/robots';

/** Alternating full-width robot rows, each with a "View 3D model" button. */
export default function RobotRows() {
  const [active, setActive] = useState<Robot | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section aria-label="The fleet">
      {robots.map((r, i) => {
        const flip = i % 2 === 1;
        const rate = winRate(r);
        return (
          <article key={r.slug} id={r.slug} className="grid scroll-mt-20 border-t border-white/20 lg:grid-cols-[1.3fr_1fr]">
            <div className={`zoom relative aspect-[16/10] self-center bg-ink-3 ${flip ? 'lg:order-2' : ''}`}>
              <Image src={r.image} alt={r.name} fill sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover" />
              <span className="absolute left-5 top-5 bg-black/70 px-3 py-2 text-xs uppercase tracking-[0.2em]">{r.weightClass}</span>
              <span className="absolute bottom-5 right-5 flex flex-col items-end bg-black/75 px-4 py-3">
                <span className="font-anton text-4xl leading-none">{record(r)}</span>
                <span className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/70">Wins – losses</span>
              </span>
            </div>
            <Reveal className="flex">
              <div className="px-site flex w-full flex-col justify-center gap-6 py-14 lg:px-14">
                <span className="text-xs uppercase tracking-[0.24em] text-white/75">
                  {String(i + 1).padStart(2, '0')} / {String(robots.length).padStart(2, '0')} · {r.role}
                </span>
                <h2 className="display m-0 text-[clamp(64px,8vw,130px)]">{r.short}</h2>
                <p className="serif-i m-0 max-w-[460px] text-[26px] leading-tight">{r.tagline}</p>
                <p className="m-0 max-w-[520px] text-base leading-relaxed text-white/75">{r.description}</p>

                <dl className="m-0 grid grid-cols-2 border-t-2 border-red sm:grid-cols-4">
                  {[
                    ['Weight', r.weight],
                    ['Weapon', r.weapon],
                    ['Speed', r.speed],
                    ['Power', r.power],
                  ].map(([k, v]) => (
                    <div key={k} className="py-4 pr-3">
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-white/70">{k}</dt>
                      <dd className="m-0 mt-1.5 font-anton text-[22px] uppercase leading-tight">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-col gap-2.5">
                  <div className="flex justify-between text-xs uppercase tracking-[0.2em]">
                    <span className="text-white/70">Win rate</span>
                    <span className="text-green-text">{rate}%</span>
                  </div>
                  <div className="relative h-1.5 bg-white/10" role="img" aria-label={`Win rate ${rate} percent`}>
                    <div className="absolute inset-y-0 left-0 bg-green" style={{ width: `${rate}%` }} />
                  </div>
                </div>

                <button type="button" onClick={() => setActive(r)} className="btn-ghost mt-2 self-start">
                  <CubeIcon />
                  View 3D model
                </button>
              </div>
            </Reveal>
          </article>
        );
      })}

      <ModelModal open={!!active} title={active?.name ?? ''} model={active?.model ?? ''} onClose={close} />
    </section>
  );
}
