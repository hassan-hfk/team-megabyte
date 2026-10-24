'use client';

import { useEffect, useRef } from 'react';

type Props = {
  /** Pixels² per particle — lower = denser. */
  density?: number;
  /** Hard cap on particle count. */
  max?: number;
  /** Max distance (px) at which two particles are linked. */
  link?: number;
  /** Share of particles drawn in accent colour (0–1). */
  hotShare?: number;
  /** Accent colours as "r,g,b". With two colours, the first is used on the
   *  left half and the second on the right half (red corner / green corner). */
  hotColors?: string[];
  className?: string;
};

type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; hot: string | null };

/**
 * The Megabyte "constellation": drifting points linked by thin lines,
 * reaching toward the cursor. Pure canvas, no dependencies.
 * It listens for the pointer on its parent element, so put it inside
 * a `relative` container and keep `pointer-events: none` on the canvas.
 */
export default function ParticleField({
  density = 15000,
  max = 80,
  link = 170,
  hotShare = 0.1,
  hotColors = ['229,50,45', '35,165,90'],
  className = '',
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  // A string key keeps the effect stable when callers pass a new array each render.
  const hotKey = hotColors.join('|');

  useEffect(() => {
    const colors = hotKey ? hotKey.split('|') : [];
    const el = ref.current;
    if (!el) return;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const host = el.parentElement ?? el;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const GRAB = 200;
    let W = 0;
    let H = 0;
    let raf = 0;
    let visible = true;
    const pts: P[] = [];
    const mouse = { x: -9999, y: -9999 };

    const size = () => {
      const r = el.getBoundingClientRect();
      W = r.width;
      H = r.height;
      el.width = Math.max(1, W * dpr);
      el.height = Math.max(1, H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Fewer particles on small screens.
      const n = Math.round(Math.min(W < 700 ? max * 0.5 : max, (W * H) / density));
      while (pts.length < n) {
        const x = Math.random() * W;
        let hot: string | null = null;
        if (colors.length && Math.random() < hotShare) {
          hot = colors.length > 1 ? (x < W / 2 ? colors[0] : colors[1]) : colors[0];
        }
        pts.push({
          x,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.5,
          a: Math.random() * 0.5 + 0.35,
          hot,
        });
      }
      pts.length = n;
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = W + 20;
        if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20;
        if (p.y > H + 20) p.y = -20;
      }
      ctx.lineWidth = 0.8;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = dx * dx + dy * dy;
          if (d < link * link) {
            const o = 0.2 * (1 - Math.sqrt(d) / link);
            const c = a.hot || b.hot;
            ctx.strokeStyle = c ? `rgba(${c},${o * 1.9})` : `rgba(255,255,255,${o})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const mx = a.x - mouse.x;
        const my = a.y - mouse.y;
        const md = mx * mx + my * my;
        if (md < GRAB * GRAB) {
          ctx.strokeStyle = `rgba(255,255,255,${0.5 * (1 - Math.sqrt(md) / GRAB)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      for (const s of pts) {
        ctx.fillStyle = s.hot ? `rgba(${s.hot},1)` : `rgba(255,255,255,${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.hot ? s.r + 0.8 : s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      if (!reduce && visible) raf = requestAnimationFrame(loop);
    };

    size();
    loop();

    const ro = new ResizeObserver(size);
    ro.observe(el);

    // Pause when scrolled out of view — saves battery on long pages.
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(el);

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const leave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
    };
  }, [density, max, link, hotShare, hotKey]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
