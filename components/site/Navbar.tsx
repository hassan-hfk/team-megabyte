'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { navLinks } from '@/data/site';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          solid ? 'border-b border-white/10 bg-black/85 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className={`px-site flex items-center justify-between gap-6 transition-[height] duration-300 ${solid ? 'h-[72px]' : 'h-[92px]'}`}>
          <Link href="/" className="font-anton text-[22px] tracking-[0.08em]" aria-label="Team Megabyte — home">
            MEGABYTE
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-10 text-[15px] md:flex">
            {navLinks.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 transition-colors ${active ? 'text-white' : 'text-white/75 hover:text-white'}`}
                >
                  {l.label}
                  {active && <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-green" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/sponsors" className="btn hidden min-h-[44px] px-[22px] text-sm sm:inline-flex">
              Sponsor the team
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] md:hidden"
            >
              <span className={`block h-[2px] w-6 bg-white transition-transform duration-300 ${open ? 'translate-y-[8px] rotate-45' : ''}`} />
              <span className={`block h-[2px] w-6 bg-white transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-[2px] w-6 bg-white transition-transform duration-300 ${open ? '-translate-y-[8px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-black px-6 transition-opacity duration-300 md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-2 bg-red" />
        <span aria-hidden="true" className="absolute inset-y-0 right-0 w-2 bg-green" />
        <nav aria-label="Mobile" className="flex flex-col">
          {[{ href: '/', label: 'Home' }, ...navLinks].map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              tabIndex={open ? 0 : -1}
              className={`display py-1 text-[clamp(48px,14vw,72px)] transition-all duration-500 ${
                pathname === l.href ? 'text-white' : 'text-white/45'
              } ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              style={{ transitionDelay: open ? `${i * 50}ms` : '0ms' }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/sponsors" tabIndex={open ? 0 : -1} className="btn mt-10 self-start">
          Sponsor the team
        </Link>
      </div>
    </>
  );
}
