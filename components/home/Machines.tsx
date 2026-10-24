import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { robots } from '@/data/robots';

/** The four robots, in their original colours. Photos come from data/robots.ts → image. */
export default function Machines() {
  return (
    <section id="machines" className="border-t border-white/[0.14]">
      <div className="px-site py-28 md:pb-36 md:pt-32">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display m-0 text-[clamp(72px,10vw,160px)]">The machines</h2>
          <p className="serif-i m-0 max-w-[360px] text-2xl leading-tight text-white/80">Steel, spinners and scars.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {robots.map((r, i) => (
            <Reveal key={r.slug} delay={(i % 2) * 0.1}>
              <Link href={`/robots#${r.slug}`} className="zoom group relative block aspect-[16/10] bg-ink-3">
                <Image src={r.image} alt={r.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                {/* Darken only the bottom so the colours stay vivid and the text stays readable */}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent from-50% to-black/85" />
                <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-[0.22em] text-white/90">
                      {r.weightClass} · {r.role}
                    </span>
                    <span className="display text-[clamp(40px,4vw,56px)] leading-[0.9]">{r.short}</span>
                  </div>
                  <span className="serif-i hidden text-right text-xl sm:block">
                    {r.weight} · {r.weapon.toLowerCase()}
                  </span>
                </div>
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
