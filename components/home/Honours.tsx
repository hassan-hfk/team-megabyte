import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import ResultBadge from '@/components/ui/ResultBadge';
import { titles } from '@/data/awards';

/** Honours list with green W badges + the Tunisia photo. */
export default function Honours() {
  return (
    <section id="honours" className="px-site py-28 md:py-36">
      <div className="grid items-start gap-16 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <div className="flex flex-col gap-6">
            <h2 className="display m-0 text-[clamp(72px,9vw,150px)]">Honours</h2>
            <figure className="zoom relative m-0 aspect-[5/4] bg-ink-3">
              <Image
                src="/media/photos/tunisia.jpg"
                alt="Team Megabyte with the Pakistan flag after winning ENIM Robot 10 in Tunisia"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <figcaption className="serif-i absolute bottom-3 left-3.5 bg-black/65 px-2.5 py-1.5 text-base">Monastir, Tunisia · 2025</figcaption>
            </figure>
            <Link href="/awards" className="btn-ghost self-start">
              All awards
            </Link>
          </div>
        </Reveal>
        <ol className="m-0 list-none border-t-2 border-green p-0">
          {titles.map((t) => (
            <li
              key={`${t.year}-${t.title}`}
              className="grid grid-cols-[40px_56px_minmax(0,1fr)] items-center gap-4 border-b border-white/[0.14] px-2 py-5 transition-colors hover:bg-green/10 md:grid-cols-[44px_70px_minmax(0,1fr)_auto] md:gap-5"
            >
              <ResultBadge result={t.result} />
              <span className="serif-i text-xl text-white/80 md:text-[22px]">{t.year}</span>
              <span className="font-anton text-[22px] uppercase leading-tight md:text-[26px]">{t.title}</span>
              <span className="col-span-3 -mt-2 text-sm text-white/70 md:col-span-1 md:mt-0 md:text-right">{t.event === t.title ? t.venue : t.event}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
