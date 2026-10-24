import Reveal from '@/components/ui/Reveal';
import ReelWithChapters from '@/components/home/ReelWithChapters';
import { clips, seasonChapters } from '@/data/media';

/**
 * The season reel — the team's own vertical edit, shown whole (never cropped)
 * with its music, centred between the title and a clickable list of moments.
 * Swap it in data/media.ts → season (and update seasonChapters).
 */
export default function SeasonReel() {
  const reel = clips.season;
  return (
    <section id="reel" className="relative overflow-hidden border-t border-white/[0.14] bg-black">
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-110 bg-cover bg-center opacity-40 blur-3xl"
        style={{ backgroundImage: `url(${reel.poster})` }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black" />

      <div className="px-site relative grid items-center gap-12 py-24 md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] md:gap-x-12 md:py-32 xl:grid-cols-[minmax(0,1fr)_minmax(0,400px)_minmax(0,1fr)] xl:gap-x-16 2xl:gap-x-20">
        <Reveal className="md:col-span-2 xl:col-span-1">
          <div className="flex flex-col gap-7">
            <span className="kicker flex items-center gap-2.5">
              <span aria-hidden="true" className="h-2.5 w-2.5 animate-blink rounded-full bg-red" />
              Season reel · NASCON 2026
            </span>
            <h2 className="display m-0 text-[clamp(80px,9vw,160px)]">
              Season
              <br />
              <span className="text-red">reel</span>
            </h2>
            <p className="m-0 max-w-[400px] text-lg leading-relaxed text-white/80">
              The pit, the cage, the crowd and the hits — cut by the team. Turn the sound on, or jump straight to a moment.
            </p>
          </div>
        </Reveal>
        <ReelWithChapters reel={reel} chapters={seasonChapters} duration={22.5} />
      </div>
    </section>
  );
}
