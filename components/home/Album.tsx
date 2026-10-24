import PhotoMasonry from '@/components/site/PhotoMasonry';
import { album } from '@/data/media';

/** "The season album" — team photos in original colour, uncropped. Edit in data/media.ts → album. */
export default function Album({ title = true }: { title?: boolean }) {
  return (
    <section className="border-t border-white/[0.14] bg-ink-2">
      <div className="px-site py-28 md:pb-36 md:pt-32">
        {title && (
          <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
            <h2 className="m-0 flex flex-col font-normal">
              <span className="serif-i text-[clamp(40px,4.4vw,70px)] leading-none">The season</span>
              <span className="display text-[clamp(72px,10vw,160px)]">Album</span>
            </h2>
            <p className="m-0 max-w-[380px] text-base leading-relaxed text-white/75">The workshop, the pits and the people in between.</p>
          </div>
        )}
        <PhotoMasonry photos={album} />
      </div>
    </section>
  );
}
