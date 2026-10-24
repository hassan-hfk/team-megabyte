import Image from 'next/image';
import AutoVideo from '@/components/media/AutoVideo';
import ParticleField from '@/components/fx/ParticleField';
import Grain from '@/components/fx/Grain';
import RingCorners from '@/components/site/RingCorners';

type Media =
  | { type: 'video'; src: string; poster?: string; filter?: string }
  | { type: 'image'; src: string; alt: string; position?: string; filter?: string };

/**
 * Hero used by every inner page: full-bleed media, the constellation,
 * grain, ring corners and a single-line Anton title — the same language
 * as the home page, just shorter.
 */
export default function PageHero({
  media,
  kicker,
  title,
  lead,
  children,
}: {
  media: Media;
  kicker: string;
  title: string;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-[640px] flex-col overflow-hidden bg-black md:min-h-[760px]">
      {media.type === 'video' ? (
        <AutoVideo
          src={media.src}
          poster={media.poster}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: media.filter ?? 'contrast(1.05) brightness(.82)' }}
        />
      ) : (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: media.position ?? '50% 50%', filter: media.filter }}
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,.6) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,.92) 100%)',
        }}
      />
      <ParticleField max={60} />
      <Grain />
      <RingCorners />

      <div className="px-site relative z-[2] mt-auto pb-12 pt-32 md:pb-16">
        <p className="kicker mb-5 flex items-center gap-2.5">
          <span aria-hidden="true" className="h-2.5 w-2.5 bg-green" />
          {kicker}
        </p>
        <h1 className="display m-0 whitespace-nowrap text-[clamp(64px,15vw,230px)] leading-[0.8] [text-shadow:0_6px_40px_rgba(0,0,0,.5)]">{title}</h1>
        {lead && <p className="serif-i mt-6 max-w-[720px] text-[clamp(24px,2.4vw,36px)] leading-[1.15]">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
