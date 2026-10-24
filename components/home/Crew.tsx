import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { team } from '@/data/team';

/**
 * The crew, in original colour.
 * - Home page: a compact five-across grid of portraits.
 * - Team page (`withBios`): smaller photo beside name, role and bio.
 */
export default function Crew({
  withBios = false,
  heading = true,
  lead = 'Meet the',
  title = 'Crew',
}: {
  withBios?: boolean;
  heading?: boolean;
  lead?: string;
  title?: string;
}) {
  return (
    <section id="crew" className="border-t border-white/[0.14]">
      <div className="px-site py-28 md:pb-32 md:pt-32">
        {heading && (
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="m-0 flex flex-col font-normal">
              <span className="serif-i text-[clamp(40px,4.4vw,70px)] leading-none">{lead}</span>
              <span className="display text-[clamp(72px,10vw,160px)]">{title}</span>
            </h2>
            <div className="flex max-w-[360px] flex-col items-start gap-5">
              <p className="m-0 text-base leading-relaxed text-white/75">
                Mechanical, electrical, software, design and strategy — nine people behind every machine.
              </p>
              {!withBios && (
                <Link href="/team" className="btn-ghost min-h-[44px]">
                  The full team
                </Link>
              )}
            </div>
          </div>
        )}

        {withBios ? (
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 0.06}>
                <article className="flex flex-col gap-4">
                  <div className="zoom bg-ink-3">
                    <Image src={m.image} alt={`${m.name} — Team Megabyte`} width={961} height={1210} sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" className="block h-auto w-full" />
                  </div>
                  <div className="flex flex-col gap-1 border-t border-white/25 pt-4">
                    <span className="display text-[28px] leading-[0.95]">{m.name}</span>
                    <span className="serif-i text-lg text-white/80">{m.role}</span>
                    <p className="m-0 mt-2 text-[15px] leading-relaxed text-white/70">{m.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          // Flex + centre so the last row (9 people over 5 columns) sits in the middle.
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-8 lg:gap-x-5">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={(i % 5) * 0.06} className="w-[calc(50%-8px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-16px)]">
                <article className="flex flex-col gap-3">
                  <div className="zoom bg-ink-3">
                    <Image src={m.image} alt={`${m.name} — Team Megabyte`} width={961} height={1210} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="block h-auto w-full" />
                  </div>
                  <div className="flex flex-col gap-0.5 border-t border-white/25 pt-3">
                    <span className="display text-[clamp(20px,1.7vw,24px)] leading-[0.95]">{m.name}</span>
                    <span className="serif-i text-base text-white/80 md:text-[17px]">{m.role}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
