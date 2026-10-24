'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  src: string;
  poster?: string;
  /** Accessible description. Omit for purely decorative background video. */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  /** The file has its own audio: show a small "Sound on" button over the video. */
  sound?: boolean;
  /** Optional handle to the <video> element (e.g. to seek from chapter buttons). */
  videoRef?: React.MutableRefObject<HTMLVideoElement | null>;
  /** 'none' = download nothing until it actually starts playing (used for the hero, where one version is hidden per screen size). */
  preload?: 'none' | 'metadata' | 'auto';
};

const UNMUTE_EVENT = 'megabyte:unmute';

/**
 * Muted, looping, inline video that only plays while on screen.
 * With "reduce motion" turned on, it shows the poster frame instead.
 * With `sound`, a button lets the visitor turn the audio on; only one clip
 * on the page is audible at a time, and it mutes again when scrolled away.
 */
export default function AutoVideo({ src, poster, label, className = '', style, sound = false, videoRef, preload = 'metadata' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (videoRef) videoRef.current = ref.current;
  }, [videoRef]);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
          v.muted = true;
          setMuted(true);
        }
      },
      { threshold: 0.1 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!sound) return;
    const onOther = (e: Event) => {
      const v = ref.current;
      if (v && (e as CustomEvent).detail !== v) {
        v.muted = true;
        setMuted(true);
      }
    };
    window.addEventListener(UNMUTE_EVENT, onOther);
    return () => window.removeEventListener(UNMUTE_EVENT, onOther);
  }, [sound]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
    if (!next) {
      window.dispatchEvent(new CustomEvent(UNMUTE_EVENT, { detail: v }));
      v.play().catch(() => {});
    }
  };

  const video = (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload={preload}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      style={style}
    />
  );

  if (!sound) return video;

  return (
    <div className="relative">
      {video}
      <button
        type="button"
        onClick={toggle}
        aria-pressed={!muted}
        aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
        className="absolute bottom-2 right-2 inline-flex min-h-[36px] min-w-[36px] items-center justify-center gap-2 whitespace-nowrap border border-white/40 bg-black/60 px-2.5 text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/80 sm:bottom-3 sm:right-3 sm:px-3"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
          {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" className="text-red-text" stroke="currentColor" />}
        </svg>
        <span className="hidden sm:inline">{muted ? 'Sound on' : 'Sound off'}</span>
      </button>
    </div>
  );
}
