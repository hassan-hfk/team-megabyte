import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import type { Photo } from '@/data/media';

/**
 * Photos in columns, each at its own shape — nothing is cropped, so faces,
 * trophies and lettering stay whole on every screen size.
 */
export default function PhotoMasonry({ photos, cols = 3 }: { photos: Photo[]; cols?: 2 | 3 }) {
  return (
    <div className={`columns-2 gap-3 md:gap-4 ${cols === 3 ? 'lg:columns-3' : ''}`}>
      {photos.map((p, i) => (
        <Reveal key={p.src} delay={(i % 3) * 0.06} className="mb-3 break-inside-avoid md:mb-4">
          <figure className="m-0 flex flex-col gap-2">
            <div className="zoom bg-ink-3">
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                sizes={cols === 3 ? '(min-width: 1024px) 33vw, 50vw' : '50vw'}
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="serif-i text-[15px] leading-snug text-white/80 md:text-base">{p.caption}</figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
