import Link from 'next/link';
import { navLinks, site } from '@/data/site';

/** Compact site footer: brand · explore · follow · contact, then a slim bottom bar. */
export default function Footer() {
  return (
    <footer className="border-t border-white/[0.14] bg-ink-2">
      <div className="px-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:gap-12">
        <div className="flex flex-col gap-4">
          <Link href="/" className="font-anton text-[30px] leading-none tracking-[0.06em]" aria-label="Team Megabyte — home">
            MEGABYTE
          </Link>
          <p className="serif-i m-0 max-w-[320px] text-xl leading-snug text-white/80">Forged in battle, driven by passion, engineered to win.</p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2.5 text-[15px]">
          <span className="mb-1 text-[11px] uppercase tracking-[0.22em] text-white/55">Explore</span>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="link-dim self-start">
              {l.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Social" className="flex flex-col gap-2.5 text-[15px]">
          <span className="mb-1 text-[11px] uppercase tracking-[0.22em] text-white/55">Follow</span>
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="link-dim self-start"
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-2.5 text-[15px]">
          <span className="mb-1 text-[11px] uppercase tracking-[0.22em] text-white/55">Contact</span>
          <a href={`mailto:${site.email}`} className="link-dim self-start break-all">
            {site.email}
          </a>
          <a href={`mailto:${site.captain.email}`} className="link-dim flex flex-col self-start">
            <span className="break-all">{site.captain.email}</span>
            <span className="text-[12px] text-white/50">
              {site.captain.name} · {site.captain.role}
            </span>
          </a>
          <span className="text-white/60">{site.city}</span>
          <Link href="/sponsors" className="btn mt-3 min-h-[44px] self-start px-5 text-sm">
            Sponsor the team
          </Link>
        </div>
      </div>

      <div aria-hidden="true" className="grid h-1 grid-cols-2">
        <span className="bg-red" />
        <span className="bg-green" />
      </div>
      <div className="px-site flex flex-wrap justify-between gap-3 py-5 text-[13px] text-white/55">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>Made in Pakistan</span>
      </div>
    </footer>
  );
}
