import { useEffect, useRef, type ReactNode, type ElementType } from 'react';
import { gsap } from '@/lib/gsap';

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({ children, as: Tag = 'div', className, delay = 0, y = 40 }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      gsap.set(el, { opacity: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          delay,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [delay, y]);

  return (
    <Tag ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </Tag>
  );
}

type WordsProps = {
  text: string;
  className?: string;
  stagger?: number;
};

export function SplitWords({ text, className, stagger = 0.07 }: WordsProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>('[data-word]');
    if (reduced()) {
      gsap.set(words, { opacity: 1, y: 0, rotate: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 115, rotate: 3 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.05,
          stagger,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [text, stagger]);

  const words = text.split(' ');

  return (
    <span ref={ref} className={className} aria-label={text} role="text">
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
          <span data-word className="inline-block will-change-transform" style={{ opacity: 0 }}>
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </span>
  );
}

type MaskRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  mode?: 'scroll' | 'mount';
};

/**
 * Cinematic image mask: wipes open with a clip-path while the inner
 * content settles from an oversized scale. Transform + clip only.
 */
export function MaskReveal({ children, className, delay = 0, mode = 'scroll' }: MaskRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const inner = el.querySelector<HTMLElement>('[data-mask-inner]');
    if (reduced()) {
      gsap.set(el, { clipPath: 'inset(0% 0% 0% 0%)' });
      if (inner) gsap.set(inner, { scale: 1 });
      return;
    }

    const play = () => {
      const tl = gsap.timeline({ delay });
      tl.fromTo(
        el,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'power4.inOut' }
      );
      if (inner) {
        tl.fromTo(inner, { scale: 1.32 }, { scale: 1, duration: 1.7, ease: 'power3.out' }, 0.1);
      }
      return tl;
    };

    const ctx = gsap.context(() => {
      if (mode === 'mount') {
        play();
        return;
      }
      const st = {
        trigger: el,
        start: 'top 86%',
        once: true,
      };
      gsap.fromTo(
        el,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'power4.inOut', scrollTrigger: st }
      );
      if (inner) {
        gsap.fromTo(
          inner,
          { scale: 1.32 },
          { scale: 1, duration: 1.7, ease: 'power3.out', scrollTrigger: { ...st, start: 'top 86%' } }
        );
      }
    }, el);
    return () => ctx.revert();
  }, [delay, mode]);

  return (
    <div ref={ref} className={className} style={{ clipPath: 'inset(0% 0% 100% 0%)' }}>
      <div data-mask-inner className="relative h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
