import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const LINKS = [
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'TRAINING', href: '#training' },
  { label: 'ATHLETES', href: '#athletes' },
  { label: 'MEMBERSHIP', href: '#membership' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector<HTMLElement>(l.href)).filter(
      (el): el is HTMLElement => !!el
    );
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'border-b border-white/5 bg-obsidian/75 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10" aria-label="Main">
          <a href="#top" data-cursor="pointer" className="group flex items-baseline gap-2">
            <span className="font-display text-lg font-bold uppercase tracking-widest2 text-white">XOURELM</span>
            <span className="hidden text-[10px] text-[#FF1638] sm:inline">®</span>
          </a>

          <ul className="hidden items-center gap-10 lg:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-cursor="pointer"
                  className={`group relative font-heading text-[11px] font-semibold uppercase tracking-[0.25em] transition-colors duration-300 ${
                    active === link.href ? 'text-white' : 'text-white/45 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-px bg-[#FF1638] transition-all duration-300 ${
                      active === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-6 lg:flex">
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-white/35">EST. 2026</span>
            <a
              href="#membership"
              data-cursor="pointer"
              className="group inline-flex items-center gap-2 border border-[#FF1638]/70 px-6 py-3 font-heading text-[11px] font-semibold uppercase tracking-[0.25em] text-white transition-all duration-300 hover:bg-[#FF1638]"
            >
              JOIN THE MOVEMENT
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="text-white lg:hidden">
            <Menu className="h-7 w-7" />
          </button>
        </nav>
        <motion.div className="h-px origin-left bg-[#FF1638]" style={{ scaleX: progress }} aria-hidden />
      </header>

      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-obsidian transition-all duration-500 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex h-20 items-center justify-between px-6">
          <span className="font-display text-lg font-bold uppercase tracking-widest2 text-white">XOURELM</span>
          <button type="button" onClick={close} aria-label="Close menu" className="text-white">
            <X className="h-7 w-7" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-2 px-8" aria-label="Mobile">
          {LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className={`border-b border-white/10 py-5 font-display text-4xl font-bold uppercase tracking-tight text-white transition-all duration-500 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: open ? `${100 + i * 80}ms` : '0ms' }}
            >
              <span className="mr-4 font-heading text-xs text-[#FF1638]">0{i + 1}</span>
              {link.label}
            </a>
          ))}
          <a
            href="#membership"
            onClick={close}
            className="mt-10 inline-flex items-center justify-center gap-2 bg-[#FF1638] px-8 py-4 font-heading text-xs font-semibold uppercase tracking-[0.25em] text-white"
          >
            JOIN THE MOVEMENT
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="mt-8 text-center font-heading text-[9px] uppercase tracking-[0.4em] text-white/30">
            EVOLVE YOURSELF
          </p>
        </nav>
      </div>
    </>
  );
}
