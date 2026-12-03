import { Instagram, Youtube, Twitter, ArrowUp } from 'lucide-react';

const NAV = [
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'TRAINING', href: '#training' },
  { label: 'ATHLETES', href: '#athletes' },
  { label: 'MEMBERSHIP', href: '#membership' },
];

const SOCIALS = [
  { label: 'Instagram', icon: Instagram, href: '#' },
  { label: 'YouTube', icon: Youtube, href: '#' },
  { label: 'Twitter', icon: Twitter, href: '#' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-obsidian">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF1638]/60 to-transparent" />
      <div aria-hidden className="absolute -bottom-40 left-1/2 h-72 w-[54rem] -translate-x-1/2 rounded-full bg-[#780015]/25 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-20 lg:px-10 lg:pt-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-bold uppercase tracking-widest2 text-white">XOURELM</p>
            <p className="mt-5 font-heading text-[11px] uppercase tracking-[0.35em] text-[#FF1638]">
              BEYOND HUMAN LIMITS.
            </p>
            <p className="mt-7 max-w-xs font-body text-sm leading-[1.8] text-white/45">
              A concept showcase of the future of luxury fitness. All athletes, statistics and offers are fictional.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.3em] text-white/35">NAVIGATE</p>
            <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    data-cursor="pointer"
                    className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white/65 transition-colors duration-300 hover:text-[#FF1638]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.3em] text-white/35">FOLLOW</p>
            <div className="mt-7 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={`${s.label} (placeholder)`}
                  data-cursor="pointer"
                  className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/60 transition-all duration-300 hover:border-[#FF1638] hover:bg-[#FF1638]/10 hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <a
              href="#top"
              data-cursor="pointer"
              className="group mt-9 inline-flex items-center gap-2 font-heading text-[10px] font-semibold uppercase tracking-[0.3em] text-white/45 transition-colors hover:text-white"
            >
              BACK TO TOP
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>

        <div aria-hidden className="pointer-events-none mt-20 select-none overflow-hidden">
          <p className="whitespace-nowrap text-center font-display text-[15.5vw] font-bold uppercase leading-[0.85] tracking-[-0.02em] text-white/[0.06]">
            XOURELM
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="font-body text-xs text-white/30">© 2026 XOURELM. All rights reserved. Concept website.</p>
          <p className="flex items-center gap-3 font-heading text-[10px] uppercase tracking-[0.3em] text-white/30">
            <span className="h-1 w-1 rotate-45 bg-[#FF1638]" />
            EVOLVE YOURSELF
            <span className="h-1 w-1 rotate-45 bg-[#FF1638]" />
          </p>
        </div>
      </div>
    </footer>
  );
}
