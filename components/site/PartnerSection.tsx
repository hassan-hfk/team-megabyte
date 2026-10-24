import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/data/site';
import { sponsors } from '@/data/sponsors';
import Reveal from '@/components/ui/Reveal';

/** "Your name on the steel" — the sponsor pitch used on several pages. */
export default function PartnerSection({ id = 'partner' }: { id?: string }) {
  return (
    <section id={id} className="border-t border-white/[0.14] bg-ink-2">
      <div className="px-site grid items-center gap-16 py-28 md:py-36 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <figure className="zoom relative m-0 aspect-[4/3] bg-ink-3">
            <Image
              src="/media/robots/top.jpg"
              alt="Megabyte seen from above, sponsor logos on its armour"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <figcaption className="serif-i absolute bottom-3 left-3.5 bg-black/70 px-2.5 py-1.5 text-base">
              Look closely — that&apos;s where your logo goes.
            </figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-col gap-7">
            <p className="kicker flex items-center gap-2.5">
              <span aria-hidden="true" className="h-2.5 w-2.5 bg-green" />
              Partners
            </p>
            <h2 className="display m-0 text-[clamp(60px,7.4vw,120px)] leading-[0.86]">
              Your name
              <br />
              on the steel
            </h2>
            <p className="m-0 max-w-[500px] text-lg leading-relaxed text-white/80">
              Logo on the chassis, in the cage and in every photo the crowd takes. Platinum, Gold and Silver partnerships for the coming season.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/sponsors" className="btn">
                Become a partner
              </Link>
              <a href={`mailto:${site.email}`} className="btn-ghost">
                {site.email}
              </a>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-white/20 pt-6">
              {sponsors.map((s) =>
                s.logo ? (
                  <Image key={s.name} src={s.logo} alt={s.name} width={160} height={40} className="h-9 w-auto" />
                ) : (
                  <span key={s.name} className="font-anton text-[20px] uppercase tracking-[0.06em] text-white/75">
                    {s.name}
                  </span>
                ),
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
