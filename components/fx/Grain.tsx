'use client';

import { useEffect, useRef } from 'react';

/** Static film grain over a hero. Drawn once (and on resize) at half resolution. */
export default function Grain({ opacity = 0.13 }: { opacity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const draw = () => {
      const ctx = el.getContext('2d');
      if (!ctx) return;
      const r = el.getBoundingClientRect();
      const w = Math.max(1, Math.round(r.width / 2));
      const h = Math.max(1, Math.round(r.height / 2));
      el.width = w;
      el.height = h;
      const img = ctx.createImageData(w, h);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255;
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
      style={{ opacity }}
    />
  );
}
