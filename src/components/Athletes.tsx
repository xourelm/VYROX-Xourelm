import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Reveal, SplitWords, MaskReveal } from './motion';
import { FigureCaption } from './primitives';
import { IMAGES } from '@/lib/images';

const ATHLETES = [
  {
    name: 'KAI VORSTER',
    discipline: 'STRENGTH & POWERLIFTING',
    bio: 'An engineer of raw force. Kai builds strength the way architects build structures — methodically, relentlessly, without compromise.',
    image: IMAGES.athlete1,
    stat: 'BENCH 280KG',
  },
  {
    name: 'MIRA SOLANE',
    discipline: 'CONDITIONING & MOBILITY',
    bio: 'Precision in motion. Mira turns movement into language — speed, control and elasticity refined over a decade of obsession.',
    image: IMAGES.athlete2,
    stat: 'VO2 MAX 68',
  },
  {
    name: 'DARIO KELL',
    discipline: 'HYPERTROPHY & AESTHETICS',
    bio: 'Sculpted by discipline, not chance. Dario treats every rep as a detail in a larger composition of human form.',
    image: IMAGES.athlete3,
    stat: 'PCT 6.2%',
  },
  {
    name: 'NOVA REYNE',
    discipline: 'ENDURANCE & MENTAL PERFORMANCE',
    bio: 'The mind is the first muscle. Nova trains the will as deliberately as the body — and it shows in every finish line.',
    image: IMAGES.athlete4,
    stat: 'MARATHON 2:31',
  },
];

export function Athletes() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="athletes" className="relative overflow-hidden bg-charcoal py-28 sm:py-40">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF1638]/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-10 flex items-center gap-6">
          <span className="font-heading text-[11px] font-semibold tracking-[0.3em] text-[#FF1638]">( 03 )</span>
          <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">
            THE ATHLETES
          </span>
          <span className="h-px flex-1 bg-white/10" />
          <span className="hidden font-heading text-[10px] uppercase tracking-[0.3em] text-white/30 md:block">
            CONCEPT PROFILES
          </span>
        </Reveal>

        <div className="mb-20 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-7xl lg:text-[5.5rem]">
            <SplitWords text="BUILT" />{' '}
            <span className="text-outline">
              <SplitWords text="BY" />
            </span>
            <br />
            <span className="text-[#FF1638]">
              <SplitWords text="DISCIPLINE." />
            </span>
          </h2>
          <Reveal delay={0.2}>
            <p className="max-w-sm font-body text-sm leading-[1.8] text-white/55 lg:text-right">
              Four concept profiles of the coaches who define the XOURELM standard. Fictional identities crafted for
              this showcase.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {ATHLETES.map((a, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={a.name} delay={i * 0.1}>
                <article
                  className="group grade-hover relative"
                  onMouseEnter={() => setOpenIndex(i)}
                  onMouseLeave={() => setOpenIndex(null)}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-obsidian">
                    <MaskReveal className="absolute inset-0">
                      <img
                        src={a.image}
                        alt={`Cinematic portrait of ${a.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover img-grade group-hover:scale-[1.05] transition-transform duration-[1.2s] ease-out"
                      />
                    </MaskReveal>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent" />
                    <div
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#FF1638] transition-transform duration-500 group-hover:scale-x-100"
                    />
                    <span
                      aria-hidden
                      className="absolute left-4 top-4 font-heading text-[9px] uppercase tracking-[0.35em] text-white/60"
                    >
                      X/0{i + 1}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 pt-5">
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white">{a.name}</h3>
                      <p className="mt-2 font-heading text-[9px] font-semibold uppercase tracking-[0.25em] text-[#FF1638]">
                        {a.discipline}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`${open ? 'Hide' : 'Show'} biography of ${a.name}`}
                      aria-expanded={open}
                      onClick={() => setOpenIndex(open ? null : i)}
                      className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-white/20 text-white transition-all duration-300 hover:border-[#FF1638] hover:bg-[#FF1638]/10"
                    >
                      <Plus className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
                    </button>
                  </div>

                  <div
                    className={`grid transition-all duration-500 ease-out ${
                      open ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <p className="overflow-hidden font-body text-sm leading-relaxed text-white/60">{a.bio}</p>
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      open ? 'mt-4 max-h-8 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <FigureCaption figure="SPEC" title={a.stat} code="CONCEPT" />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
