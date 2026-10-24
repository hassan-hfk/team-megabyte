import AutoVideo from '@/components/media/AutoVideo';
import Reveal from '@/components/ui/Reveal';
import { clips, type Clip } from '@/data/media';

/** "They came for the sparks." — night crowd + a knockout under the lights (data/media.ts → crowd, koLights). */
export default function Crowd() {
  const pair: Clip[] = [clips.crowd, clips.koLights];
  return (
    <section className="px-site py-28 md:py-36">
      <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <div className="flex flex-col gap-7">
            <p className="kicker font-normal tracking-[0.26em] text-white/70">The home crowd</p>
            <h2 className="m-0 flex flex-col font-normal">
              <span className="serif-i text-[clamp(44px,5vw,80px)] leading-none">They came for</span>
              <span className="display text-[clamp(88px,11vw,176px)]">
                the <span className="text-red">sparks.</span>
              </span>
            </h2>
            <p className="m-0 max-w-[460px] text-lg leading-relaxed text-white/80">
              Night fights, phone torches in the stands and a cage full of steel. Every machine we build is for that moment — and for the people who show
              up to watch it.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 items-start gap-4">
          {pair.map((c, i) => (
            <Reveal key={c.src} delay={i * 0.12}>
              <figure className={`m-0 flex flex-col gap-2.5 ${i === 1 ? 'mt-16 md:mt-[72px]' : ''}`}>
                <AutoVideo src={c.src} poster={c.poster} label={c.label} sound={c.sound} className="block aspect-[9/16] w-full bg-ink-3 object-cover" />
                <figcaption className="serif-i text-lg text-white/75">{c.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
