import Link from 'next/link';
import AutoVideo from '@/components/media/AutoVideo';
import ParticleField from '@/components/fx/ParticleField';
import Grain from '@/components/fx/Grain';
import RingCorners from '@/components/site/RingCorners';
import { ArrowDown, PlayIcon } from '@/components/ui/Icons';
import { heroPanels, heroVideo, site, stats } from '@/data/site';

/** Home hero: full-bleed reel, constellation, ring corners, one-line MEGABYTE. */
export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-black md:min-h-[960px]">
      {/* Desktop/tablet: three vertical shots side by side. Phones: one vertical reel. Nothing is zoomed in. */}
      {heroPanels ? (
        <div className="absolute inset-0 hidden gap-2 bg-black md:flex">
          {heroPanels.map((p) => (
            <AutoVideo
              key={p.src}
              src={p.src}
              poster={p.poster}
              className="h-full min-w-0 flex-1 object-cover"
              style={{ filter: 'contrast(1.05) brightness(.85)' }}
          preload="none"
            />
          ))}
        </div>
      ) : (
        <AutoVideo
          src={heroVideo.src}
          poster={heroVideo.poster}
          className="absolute inset-0 hidden h-full w-full object-cover md:block"
          style={{ filter: 'contrast(1.05) brightness(.85)' }}
          preload="none"
        />
      )}
      <AutoVideo
        src={heroVideo.mobileSrc}
        poster={heroVideo.mobilePoster}
        className="absolute inset-0 h-full w-full object-cover md:hidden"
        style={{ filter: 'contrast(1.05) brightness(.85)' }}
          preload="none"
      />
      {/* Light vignette: keeps the footage readable, darkens only the edges and the band behind the title */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 38% at 50% 50%, rgba(0,0,0,.42), rgba(0,0,0,0) 100%), linear-gradient(180deg, rgba(0,0,0,.6) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 72%, rgba(0,0,0,.88) 100%)',
        }}
      />
      <ParticleField />
      <Grain />
      <RingCorners />

      <div className="px-site relative z-[2] flex flex-1 flex-col justify-center pt-32 md:pt-28">
        <div className="kicker mb-5 flex flex-wrap justify-between gap-4 tracking-[0.26em]">
          <span className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-2.5 w-2.5 animate-blink rounded-full bg-red" />
            {site.liveLabel}
          </span>
          <span className="flex items-center gap-2.5">
            Pakistan · Est. {site.founded}
            <span aria-hidden="true" className="h-2.5 w-2.5 bg-green" />
          </span>
        </div>

        <h1 className="display m-0 whitespace-nowrap text-center text-[clamp(72px,21vw,310px)] leading-[0.8] [text-shadow:0_6px_48px_rgba(0,0,0,.55)]">Megabyte</h1>

        <div className="mt-7 flex flex-col items-center gap-7 text-center">
          <p className="serif-i m-0 text-[clamp(24px,2.6vw,40px)] leading-[1.1] [text-shadow:0_2px_18px_rgba(0,0,0,.8)]">{site.tagline}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/robots" className="btn">
              Meet the machines
            </Link>
            <a href="#reel" className="btn-ghost">
              <PlayIcon />
              Season reel
            </a>
          </div>
        </div>
      </div>

      <ul className="px-site relative z-[2] m-0 mt-14 grid list-none grid-cols-2 border-t border-white/25 lg:grid-cols-4">
        {stats.map((s, i) => (
          <li key={s.label} className="flex items-baseline justify-between gap-3 py-5">
            <span className="flex items-baseline gap-3">
              <span className={`font-anton text-[34px] md:text-[40px] ${s.accent ? 'text-green-text' : ''}`}>{s.value}</span>
              <span className="serif-i text-[17px] text-white/80 md:text-[19px]">{s.label}</span>
            </span>
            {i === stats.length - 1 && <ArrowDown className="hidden animate-bob lg:block" />}
          </li>
        ))}
      </ul>
    </section>
  );
}
