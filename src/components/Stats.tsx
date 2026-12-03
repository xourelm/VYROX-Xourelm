import { useEffect, useRef, useState } from 'react';
import { Reveal, SplitWords } from './motion';
import { GhostWord } from './primitives';

const STATS = [
  { value: 12, suffix: '+', label: 'PERFORMANCE ZONES' },
  { value: 25, suffix: '+', label: 'ELITE COACHES' },
  { value: 100, suffix: '%', label: 'DISCIPLINE' },
  { value: 24, suffix: '/7', label: 'PERFORMANCE MINDSET' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const duration = 1600;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          setDisplay(Math.round(eased * value));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="font-display text-6xl font-bold leading-none tracking-[-0.02em] text-white sm:text-7xl lg:text-8xl">
      {display}
      <span className="text-[#FF1638]">{suffix}</span>
    </span>
  );
}

export function Stats() {
  return (
    <section id="experience" className="relative overflow-hidden py-28 sm:py-40">
      <GhostWord className="absolute -left-10 top-16 text-[22vw]">2.0</GhostWord>
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#780015]/20 blur-[170px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-10 flex items-center gap-6">
          <span className="font-heading text-[11px] font-semibold tracking-[0.3em] text-[#FF1638]">( 04 )</span>
          <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">
            THE MEASUREMENT
          </span>
          <span className="h-px flex-1 bg-white/10" />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mb-20 max-w-3xl font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
            <SplitWords text="NUMBERS" />{' '}
            <span className="text-outline">
              <SplitWords text="THAT" />
            </span>{' '}
            <SplitWords text="MEASURE" />
            <br />
            <span className="text-[#FF1638]">
              <SplitWords text="COMMITMENT." />
            </span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-y-14 border-t border-white/10 pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className={`flex flex-col gap-5 lg:px-10 ${i > 0 ? 'lg:border-l lg:border-white/10' : ''}`}>
                <div className="flex items-baseline gap-3">
                  <span className="font-heading text-[10px] tracking-[0.3em] text-[#FF1638]">/0{i + 1}</span>
                  <span className="h-px w-8 bg-white/15" />
                </div>
                <Counter value={s.value} suffix={s.suffix} />
                <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50 sm:text-xs">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-16 border-t border-white/5 pt-6 font-body text-xs text-white/30">
            Concept statistics for demonstration purposes — not verified business claims.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
