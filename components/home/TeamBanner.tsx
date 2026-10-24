import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import { teamBanner } from '@/data/site';

/**
 * The whole-team photo, full width and uncropped (it keeps its own shape on
 * every screen, so no heads or lettering are cut off). The line of text sits
 * underneath rather than on top of the photo.
 * Change the photo and text in data/site.ts → teamBanner.
 */
export default function TeamBanner() {
  return (
    <section aria-label="The team" className="bg-black">
      <Image
        src={teamBanner.src}
        alt={teamBanner.alt}
        width={teamBanner.width}
        height={teamBanner.height}
        sizes="100vw"
        className="block h-auto w-full"
      />
      <div className="px-site flex flex-wrap items-end justify-between gap-5 border-b border-white/[0.14] py-10 md:py-12">
        <Reveal>
          <p className="serif-i m-0 max-w-[720px] text-[clamp(28px,3vw,46px)] leading-[1.1]">{teamBanner.quote}</p>
        </Reveal>
        <span className="flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-white/85">
          <span aria-hidden="true" className="h-2.5 w-2.5 bg-green" />
          {teamBanner.caption}
        </span>
      </div>
    </section>
  );
}
