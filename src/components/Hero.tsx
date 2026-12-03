import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { Crosshair } from './primitives';
import { IMAGES } from '@/lib/images';

type HeroProps = { ready?: boolean };

const EASE = [0.16, 1, 0.3, 1] as const;

const lineContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.028 } },
};

const char: Variants = {
  hidden: { y: '115%', rotate: 4 },
  show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: EASE } },
};

function SplitLine({ text, className, crimson = false }: { text: string; className?: string; crimson?: boolean }) {
  const chars = text.split('');
  const last = chars.length - 1;
  return (
    <motion.span
      variants={lineContainer}
      className={`block overflow-hidden pb-[0.06em] ${className ?? ''}`}
      aria-hidden
    >
      {chars.map((ch, i) => (
        <motion.span
          key={i}
          variants={char}
          className={`inline-block will-change-transform ${crimson && i === last ? 'text-[#FF1638]' : ''}`}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function Hero({ ready = true }: HeroProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.18]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const metaY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);

  const state: 'show' | 'hidden' = ready ? 'show' : 'hidden';

  return (
    <section ref={ref} id="top" className="relative flex min-h-svh flex-col overflow-hidden">
      {/* Cinematic backdrop */}
      <motion.div
        className="absolute inset-0"
        initial={reduced ? undefined : { opacity: 0, scale: 1.12 }}
        animate={reduced ? undefined : { opacity: 1, scale: 1.06 }}
        transition={{ duration: 1.6, ease: EASE }}
        style={reduced ? undefined : { y: bgY, scale: bgScale }}
      >
        <img
          src={IMAGES.heroBg}
          alt="Elite athlete training in a dark, cinematic underground facility"
          className="h-full w-full object-cover img-cine"
          fetchPriority="high"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/55 to-obsidian/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/70" />
      <div aria-hidden className="absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#FF1638]/15 blur-[150px]" />
      <div aria-hidden className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#780015]/30 blur-[130px]" />

      {/* Floating athlete portrait */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, x: 80, clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={reduced ? { opacity: 1, x: 0, clipPath: 'inset(0% 0% 0% 0%)' } : { opacity: 1, x: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ delay: 1.05, duration: 1.2, ease: EASE }}
        className="absolute right-[6vw] top-[16vh] z-[5] hidden w-[21vw] max-w-[320px] lg:block"
        style={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      >
        <div className="relative">
          <div className="overflow-hidden">
            <img
              src={IMAGES.heroAthlete}
              alt=""
              fetchPriority="high"
              className="aspect-[3/4] w-full object-cover img-cine"
            />
          </div>
          <div aria-hidden className="absolute -bottom-5 -left-5 h-full w-full border border-[#FF1638]/40" />
          <p className="absolute -left-24 top-2 hidden whitespace-nowrap font-heading text-[9px] uppercase tracking-[0.4em] text-white/50 xl:block">
            SPECIMEN — X/01
          </p>
          <Crosshair className="-right-3 -top-3" />
        </div>
      </motion.div>

      {/* Editorial frame */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        style={reduced ? undefined : { y: metaY }}
        className="pointer-events-none absolute inset-x-6 top-24 z-10 hidden items-start justify-between md:flex lg:inset-x-10"
      >
        <p className="font-heading text-[9px] uppercase tracking-[0.4em] text-white/40">EST. HUMAN 2.0</p>
        <p className="text-right font-heading text-[9px] uppercase tracking-[0.4em] text-white/40">
          PERFORMANCE FACILITY
          <span className="block text-[#FF1638]/80">LAT 51.5072 / LNG 0.1276</span>
        </p>
      </motion.div>

      {/* Headline block */}
      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-28 pt-36 lg:px-10"
        style={reduced ? undefined : { opacity: fade }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 18 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-8 flex items-center gap-4"
        >
          <span className="h-px w-14 bg-[#FF1638]" />
          <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.4em] text-white/70 sm:text-xs">
            A NEW ERA OF HUMAN PERFORMANCE
          </p>
        </motion.div>

        <h1
          className="relative font-display text-[18.5vw] font-bold uppercase leading-[0.88] tracking-[-0.03em] text-white sm:text-[14vw] lg:text-[11.5rem]"
          aria-label="Beyond human limits."
        >
          <motion.span
            initial="hidden"
            animate={state}
            className="block"
            style={{ transition: 'none' }}
          >
            <span className="sr-only">Beyond human limits.</span>
            <SplitLine text="BEYOND" />
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span variants={lineContainer} className="flex items-center gap-[0.18em]">
                <motion.span variants={char} className="inline-block will-change-transform">
                  HUMAN
                </motion.span>
                <motion.span
                  variants={{
                    hidden: { scaleX: 0 },
                    show: { scaleX: 1, transition: { duration: 0.6, ease: EASE, delay: 0.35 } },
                  }}
                  className="mb-[0.18em] inline-flex h-[0.13em] w-[0.52em] shrink-0 origin-left items-center justify-center bg-[#FF1638] align-middle"
                >
                  <span className="block h-[2px] w-[0.3em] bg-obsidian" />
                </motion.span>
                <motion.span
                  variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { delay: 0.6, duration: 0.6 } },
                  }}
                  className="mb-[0.12em] hidden font-heading text-[0.13em] font-semibold uppercase tracking-[0.35em] text-white/50 md:inline-block"
                >
                  EVOLVE
                  <br />
                  YOURSELF
                </motion.span>
              </motion.span>
            </span>
            <SplitLine text="LIMITS." crimson />
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 22 }}
          transition={{ delay: 0.95, duration: 0.9 }}
          className="mt-9 max-w-md font-body text-sm leading-[1.8] text-white/60 sm:text-base"
        >
          ENTER A NEW ERA OF STRENGTH, DISCIPLINE AND HUMAN PERFORMANCE.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 22 }}
          transition={{ delay: 1.1, duration: 0.9 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <MagneticButton href="#experience">EXPLORE THE EXPERIENCE</MagneticButton>
          <MagneticButton href="#philosophy" variant="ghost">
            DISCOVER XOURELM
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom meta strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="relative z-10 flex items-center justify-between border-t border-white/10 px-6 pb-7 pt-6 lg:px-10"
      >
        <a href="#experience" data-cursor="pointer" className="group flex items-center gap-4" aria-label="Scroll to explore">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors duration-300 group-hover:border-[#FF1638] group-hover:bg-[#FF1638]/10">
            <motion.span animate={reduced ? undefined : { y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
              <ArrowDown className="h-4 w-4 text-white" />
            </motion.span>
          </span>
          <span className="font-heading text-[10px] uppercase tracking-[0.35em] text-white/50 transition-colors group-hover:text-white">
            SCROLL TO EXPLORE
          </span>
        </a>
        <div className="hidden items-center gap-10 sm:flex">
          {['DISCIPLINE', 'PRECISION', 'OBSESSION'].map((word) => (
            <span key={word} className="flex items-center gap-3 font-heading text-[10px] uppercase tracking-[0.35em] text-white/50">
              <span className="h-1 w-1 rotate-45 bg-[#FF1638]" />
              {word}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
