import { useEffect, useRef, type ReactNode } from 'react';
import { Reveal } from './motion';
import { gsap } from '@/lib/gsap';

export function GrainOverlay() {
  return <div aria-hidden className="grain-overlay" />;
}

export function Crosshair({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute h-5 w-5 ${className}`}>
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#FF1638]/70" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#FF1638]/70" />
    </span>
  );
}

/** Hairline rule that draws itself when scrolled into view. */
export function DrawLine({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el, { scaleX: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.3,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden
      className={`block h-px origin-left bg-white/10 ${className}`}
      style={{ transform: 'scaleX(0)' }}
    />
  );
}

type SectionHeaderProps = {
  index: string;
  label: string;
  meta?: string;
  className?: string;
};

export function SectionHeader({ index, label, meta, className = '' }: SectionHeaderProps) {
  return (
    <Reveal className={`flex items-center gap-6 ${className}`}>
      <span className="font-heading text-[11px] font-semibold tracking-[0.3em] text-[#FF1638]">( {index} )</span>
      <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">
        {label}
      </span>
      <DrawLine className="flex-1" />
      {meta && (
        <span className="hidden font-heading text-[10px] uppercase tracking-[0.3em] text-white/30 md:block">
          {meta}
        </span>
      )}
    </Reveal>
  );
}

type MarqueeProps = {
  items: string[];
  className?: string;
  outline?: boolean;
};

export function Marquee({ items, className = '', outline = false }: MarqueeProps) {
  return (
    <div aria-hidden className={`relative overflow-hidden border-y border-white/10 py-5 ${className}`}>
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {items.map((item) => (
              <span key={`${dup}-${item}`} className="flex items-center">
                <span
                  className={`whitespace-nowrap px-8 font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl ${
                    outline ? 'text-outline' : 'text-white/90'
                  }`}
                >
                  {item}
                </span>
                <span className="h-2 w-2 rotate-45 bg-[#FF1638]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

type CaptionProps = {
  figure: string;
  title: string;
  code?: string;
  className?: string;
};

export function FigureCaption({ figure, title, code, className = '' }: CaptionProps) {
  return (
    <div className={`flex items-baseline justify-between gap-4 pt-3 ${className}`}>
      <p className="font-heading text-[9px] uppercase tracking-[0.3em] text-white/40">
        <span className="text-[#FF1638]">{figure}</span>
        <span className="mx-3 text-white/20">/</span>
        {title}
      </p>
      {code && <p className="font-heading text-[9px] tracking-[0.3em] text-white/25">{code}</p>}
    </div>
  );
}

export function GhostWord({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none select-none whitespace-nowrap font-display font-bold uppercase leading-none text-outline-faint ${className}`}
    >
      {children}
    </span>
  );
}
