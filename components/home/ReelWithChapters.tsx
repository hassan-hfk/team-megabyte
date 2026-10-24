'use client';

import { useEffect, useRef, useState } from 'react';
import AutoVideo from '@/components/media/AutoVideo';
import type { Clip } from '@/data/media';

type Chapter = { t: number; title: string; note: string };

const fmt = (t: number) => `0:${String(Math.floor(t)).padStart(2, '0')}`;

/**
 * The season reel (whole, vertical, with sound) plus a clickable list of the
 * moments in it. Renders two grid children: the video and the chapter list.
 */
export default function ReelWithChapters({ reel, chapters, duration }: { reel: Clip; chapters: Chapter[]; duration: number }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setTime(v.currentTime);
    v.addEventListener('timeupdate', onTime);
    return () => v.removeEventListener('timeupdate', onTime);
  }, []);

  const active = chapters.reduce((acc, c, i) => (time >= c.t ? i : acc), 0);

  const jump = (t: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = t;
    setTime(t);
    // On phones the list sits under the video: bring the video back into view first.
    const r = v.getBoundingClientRect();
    if (r.bottom < 80 || r.top > window.innerHeight - 80) v.scrollIntoView({ behavior: 'smooth', block: 'center' });
    v.play().catch(() => {});
  };

  return (
    <>
      <figure className="m-0 mx-auto flex w-full max-w-[420px] flex-col gap-3">
        <AutoVideo
          videoRef={videoRef}
          src={reel.src}
          poster={reel.poster}
          label={reel.label}
          sound={reel.sound}
          className="block aspect-[9/16] w-full bg-ink-3 object-cover shadow-[0_30px_80px_rgba(0,0,0,.6)]"
        />
        {/* Overall progress */}
        <div aria-hidden="true" className="h-[3px] w-full bg-white/15">
          <div className="h-full bg-red transition-[width] duration-200 ease-linear" style={{ width: `${Math.min(100, (time / duration) * 100)}%` }} />
        </div>
        <figcaption className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-white/60">
          <span>Edited by Team Megabyte</span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 bg-green" />
            {Math.floor(duration)} sec
          </span>
        </figcaption>
      </figure>

      <div className="flex flex-col">
        <span className="kicker mb-4 text-white/70">In this reel · {chapters.length} moments</span>
        <ol className="m-0 list-none border-t border-white/20 p-0">
          {chapters.map((c, i) => {
            const end = chapters[i + 1]?.t ?? duration;
            const isActive = i === active;
            const progress = isActive ? Math.max(0, Math.min(1, (time - c.t) / (end - c.t))) : i < active ? 1 : 0;
            return (
              <li key={c.t} className="relative border-b border-white/15">
                <button
                  type="button"
                  onClick={() => jump(c.t)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group grid w-full grid-cols-[56px_1fr] items-baseline gap-3 py-3 text-left transition-colors md:py-3.5 ${isActive ? 'text-white' : 'text-white/60 hover:text-white'}`}
                >
                  <span className={`font-anton text-lg tracking-[0.04em] ${isActive ? 'text-red-text' : ''}`}>{fmt(c.t)}</span>
                  <span className="flex flex-col">
                    <span className="font-anton text-[19px] uppercase leading-tight tracking-[0.02em]">{c.title}</span>
                    <span className="serif-i text-[15px] text-white/60">{c.note}</span>
                  </span>
                </button>
                <span aria-hidden="true" className="absolute bottom-[-1px] left-0 h-px bg-red transition-[width] duration-200 ease-linear" style={{ width: `${progress * 100}%` }} />
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
