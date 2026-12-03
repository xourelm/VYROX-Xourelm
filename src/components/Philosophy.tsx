import { ArrowUpRight } from 'lucide-react';
import { Reveal, SplitWords } from './motion';
import { MaskReveal } from './motion';
import { FigureCaption, GhostWord } from './primitives';
import { useParallax } from '@/lib/useParallax';
import { IMAGES } from '@/lib/images';

export function Philosophy() {
  const imgRef = useParallax<HTMLDivElement>();

  return (
    <section id="philosophy" className="relative overflow-hidden py-28 sm:py-40">
      <GhostWord className="absolute -right-12 top-8 text-[24vw]">EVOLVE</GhostWord>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <Reveal className="mb-10 flex items-center gap-6">
            <span className="font-heading text-[11px] font-semibold tracking-[0.3em] text-[#FF1638]">( 01 )</span>
            <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">
              THE PHILOSOPHY
            </span>
            <span className="h-px flex-1 bg-white/10" />
          </Reveal>

          <h2 className="font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-7xl lg:text-[5.5rem]">
            <SplitWords text="EVOLUTION" />
            <br />
            <SplitWords text="IS NOT" />{' '}
            <span className="text-outline-red">
              <SplitWords text="OPTIONAL." />
            </span>
          </h2>

          <Reveal delay={0.15} className="mt-12 max-w-xl">
            <p className="border-l-2 border-[#FF1638]/60 pl-7 font-body text-base leading-[1.85] text-white/60 sm:text-lg">
              AT XOURELM, PERFORMANCE IS A MINDSET. WE BRING TOGETHER STRENGTH, DISCIPLINE, INNOVATION AND AMBITION TO
              CREATE AN ENVIRONMENT WHERE LIMITS ARE CHALLENGED AND POTENTIAL IS REDEFINED.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
            {[
              { k: 'MINDSET', v: 'Discipline before motivation. Every session is a decision, not a mood.' },
              { k: 'METHOD', v: 'Strength engineered through precision, data and deliberate overload.' },
              { k: 'ATMOSPHERE', v: 'Dark architectural spaces designed to remove every distraction.' },
              { k: 'RESULT', v: 'A body and mind operating beyond their previous specification.' },
            ].map((item, i) => (
              <Reveal key={item.k} delay={0.1 + i * 0.08} className="bg-obsidian p-7">
                <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.3em] text-[#FF1638]">
                  {item.k}
                </p>
                <p className="mt-3 font-body text-sm leading-relaxed text-white/55">{item.v}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-14">
            <a
              href="#training"
              data-cursor="pointer"
              className="group inline-flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.25em] text-white"
            >
              <span className="border-b border-[#FF1638] pb-1 transition-colors duration-300 group-hover:text-[#FF1638]">
                EXPLORE THE TRAINING
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#FF1638] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <Reveal delay={0.2} className="grade-hover relative">
            <MaskReveal>
              <div className="relative aspect-[3/4] overflow-hidden">
                <div ref={imgRef} className="absolute inset-0 scale-[1.16]">
                  <img
                    src={IMAGES.philosophy}
                    alt="Cinematic black and white portrait of a disciplined athlete"
                    loading="lazy"
                    className="h-full w-full object-cover img-grade"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-obsidian/25" />
                <div aria-hidden className="absolute inset-y-0 right-0 w-px bg-white/10" />
                <span className="writing-vertical absolute right-5 top-6 font-heading text-[9px] uppercase tracking-[0.4em] text-white/50">
                  THE STANDARD — 001
                </span>
              </div>
            </MaskReveal>
            <div aria-hidden className="absolute -bottom-5 -left-5 h-full w-full border border-[#FF1638]/30" />
            <div className="absolute bottom-7 left-7 flex items-end gap-4">
              <p className="font-display text-6xl font-bold leading-none text-white/95">01</p>
              <p className="mb-1 font-heading text-[9px] uppercase tracking-[0.3em] text-white/50">/ THE STANDARD</p>
            </div>
          </Reveal>
          <FigureCaption figure="FIG. 01" title="DISCIPLINE INCARNATE" code="XOU—001" className="px-1" />
        </div>
      </div>
    </section>
  );
}
