import AutoVideo from '@/components/media/AutoVideo';
import Reveal from '@/components/ui/Reveal';
import type { Clip } from '@/data/media';

/** Lead text on the left, three staggered vertical clips on the right. */
export default function ClipTrio({ lead, title, text, clips, tinted = true }: { lead: string; title: string; text: string; clips: Clip[]; tinted?: boolean }) {
  return (
    <section className={`border-t border-white/20 ${tinted ? 'bg-ink-2' : ''}`}>
      <div className="px-site grid items-center gap-14 py-28 md:py-36 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <div className="flex flex-col gap-6">
            <h2 className="m-0 flex flex-col font-normal">
              <span className="serif-i text-[clamp(40px,4.4vw,70px)] leading-none">{lead}</span>
              <span className="display text-[clamp(72px,9vw,150px)]">{title}</span>
            </h2>
            <p className="m-0 max-w-[420px] text-lg leading-relaxed text-white/80">{text}</p>
          </div>
        </Reveal>
        {/* Phones: swipe through full-size clips. Tablet and up: three staggered columns. */}
        <Reveal delay={0.1} className="min-w-0">
          <div className="-mx-5 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-3.5 md:overflow-visible md:px-0 md:pb-0">
            {clips.map((c, i) => (
              <div
                key={c.src}
                className={`w-[74vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none ${i === 1 ? 'md:mt-12' : i === 2 ? 'md:mt-24' : ''}`}
              >
                <figure className="m-0 flex flex-col gap-2.5">
                  <AutoVideo src={c.src} poster={c.poster} label={c.label} sound={c.sound} className="block aspect-[9/16] w-full bg-ink-3 object-cover" />
                  <figcaption className="serif-i text-[17px] text-white/80 md:text-lg">{c.caption}</figcaption>
                </figure>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
