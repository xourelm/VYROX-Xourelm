import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';

type LoaderProps = { onComplete: () => void };

export function Loader({ onComplete }: LoaderProps) {
  const root = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const progressObj = { value: 0 };
      gsap.to(progressObj, {
        value: 100,
        duration: 1.8,
        ease: 'power2.inOut',
        onUpdate: () => setProgress(Math.round(progressObj.value)),
      });

      gsap
        .timeline({
          onComplete: () => onComplete(),
        })
        .fromTo(
          '[data-loader-mark]',
          { opacity: 0, y: 40, letterSpacing: '0.7em' },
          { opacity: 1, y: 0, letterSpacing: '0.35em', duration: 1.1, ease: 'power3.out' }
        )
        .fromTo('[data-loader-tag]', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.5')
        .fromTo('[data-loader-sweep]', { xPercent: -150 }, { xPercent: 150, duration: 1.1, ease: 'power2.inOut' }, '-=0.7')
        .to('[data-loader-content]', { opacity: 0, y: -30, duration: 0.5, ease: 'power2.in' }, '+=0.2')
        .to('[data-loader-panel]', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.1');
    }, root);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={root} className="fixed inset-0 z-[90]" data-loader-panel>
      <div className="absolute inset-0 bg-obsidian" />
      <div aria-hidden data-loader-sweep className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF1638]/15 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/10">
        <div className="h-px bg-[#FF1638] transition-[width] duration-100" style={{ width: `${progress}%` }} />
      </div>

      <div data-loader-content className="relative flex h-full flex-col justify-between p-8 sm:p-12">
        <p className="font-heading text-[9px] uppercase tracking-[0.4em] text-white/30">EST. HUMAN 2.0</p>

        <div className="flex flex-col items-center gap-6">
          <h1 data-loader-mark className="font-display text-3xl font-bold uppercase tracking-widest2 text-white sm:text-5xl">
            XOURELM
          </h1>
          <p data-loader-tag className="font-heading text-[10px] uppercase tracking-[0.45em] text-[#FF1638]">
            BEYOND HUMAN LIMITS
          </p>
        </div>

        <div className="flex items-end justify-between">
          <span className="font-display text-7xl font-bold leading-none tracking-tight text-white sm:text-8xl">
            {progress}
            <span className="text-[#FF1638]">%</span>
          </span>
          <p className="hidden font-heading text-[9px] uppercase tracking-[0.4em] text-white/30 sm:block">
            PERFORMANCE FACILITY — 001
          </p>
        </div>
      </div>
    </div>
  );
}
