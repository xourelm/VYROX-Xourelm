import { Reveal, SplitWords, MaskReveal } from './motion';
import { FigureCaption, Marquee } from './primitives';
import { IMAGES } from '@/lib/images';

const DIVISIONS = [
  {
    number: '01',
    title: 'STRENGTH DIVISION',
    tagline: 'Strength is engineered, not given.',
    spec: 'RAW FORCE',
    image: IMAGES.strength,
    alt: 'Bodybuilder posing under dramatic low light',
  },
  {
    number: '02',
    title: 'PERFORMANCE LAB',
    tagline: 'Precision. Power. Performance.',
    spec: 'MEASURED OUTPUT',
    image: IMAGES.performance,
    alt: 'Athlete performing a barbell squat under red lighting',
  },
  {
    number: '03',
    title: 'HUMAN EVOLUTION',
    tagline: 'Discover what your body is truly capable of.',
    spec: 'NEXT FORM',
    image: IMAGES.evolution,
    alt: 'Silhouetted figures walking through a futuristic tunnel',
  },
];

export function Training() {
  return (
    <section id="training" className="relative py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-10 flex items-center gap-6">
          <span className="font-heading text-[11px] font-semibold tracking-[0.3em] text-[#FF1638]">( 02 )</span>
          <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">
            TRAINING DIMENSIONS
          </span>
          <span className="h-px flex-1 bg-white/10" />
          <span className="hidden font-heading text-[10px] uppercase tracking-[0.3em] text-white/30 md:block">
            THREE WORLDS — ONE STANDARD
          </span>
        </Reveal>

        <div className="mb-20 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-3xl font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-7xl lg:text-[5.5rem]">
            <SplitWords text="THREE" />{' '}
            <span className="text-outline">
              <SplitWords text="WORLDS." />
            </span>
            <br />
            <SplitWords text="ONE" /> <span className="text-[#FF1638]">
              <SplitWords text="STANDARD." />
            </span>
          </h2>
          <Reveal delay={0.2}>
            <p className="max-w-sm font-body text-sm leading-[1.8] text-white/55 lg:text-right">
              Each dimension is a complete training universe — engineered for a different stage of your evolution.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-y-20 px-6 md:grid-cols-3 md:gap-y-0 lg:px-10">
        {DIVISIONS.map((d, i) => (
          <Reveal key={d.title} delay={i * 0.12} className={i === 1 ? 'md:mt-24' : ''}>
            <a
              href="#membership"
              data-cursor="pointer"
              className={`grade-hover group relative block md:px-3 ${i === 1 ? '' : ''}`}
              aria-label={`${d.title} — ${d.tagline}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
                <MaskReveal className="absolute inset-0">
                  <img
                    src={d.image}
                    alt={d.alt}
                    loading="lazy"
                    className="h-full w-full object-cover img-grade group-hover:scale-[1.06] transition-transform duration-[1.4s] ease-out"
                  />
                </MaskReveal>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                <div className="pointer-events-none absolute inset-0 bg-[#780015]/25 opacity-0 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-100" />
                <span
                  aria-hidden
                  className="absolute left-4 top-3 font-display text-7xl font-bold leading-none text-white/15 transition-colors duration-700 group-hover:text-[#FF1638]/70 sm:text-8xl"
                >
                  {d.number}
                </span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#FF1638] transition-transform duration-700 ease-out group-hover:scale-x-100"
                />
                <span className="absolute right-5 top-5 font-heading text-[9px] uppercase tracking-[0.3em] text-white/50">
                  {d.spec}
                </span>
              </div>
              <div className="px-1 pt-6 md:px-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white">{d.title}</h3>
                  <span className="font-heading text-[10px] tracking-[0.3em] text-[#FF1638]">/0{i + 1}</span>
                </div>
                <p className="mt-3 max-w-[18rem] font-body text-sm leading-relaxed text-white/55">{d.tagline}</p>
              </div>
              <FigureCaption figure="FIG" title={`DIMENSION ${d.number}`} code="OPEN" className="px-1 md:px-3" />
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mt-28">
        <Marquee
          items={['STRENGTH', 'PRECISION', 'DISCIPLINE', 'EVOLUTION', 'POWER', 'FOCUS']}
          outline
        />
      </div>
    </section>
  );
}
