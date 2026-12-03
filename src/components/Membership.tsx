import { ArrowUpRight } from 'lucide-react';
import { Reveal, SplitWords } from './motion';
import { MagneticButton } from './MagneticButton';
import { GhostWord } from './primitives';

const TIERS = [
  {
    name: 'CORE',
    subtitle: 'THE FOUNDATION',
    price: '$49',
    period: '/ MO',
    features: ['Full gym floor access', 'Group training sessions', 'Digital performance tracker', 'Locker room access'],
    featured: false,
  },
  {
    name: 'ELITE',
    subtitle: 'THE ADVANTAGE',
    price: '$129',
    period: '/ MO',
    features: [
      'Everything in CORE',
      '2 personal sessions monthly',
      'Performance Lab testing',
      'Recovery zone access',
      'Nutrition framework',
    ],
    featured: false,
  },
  {
    name: 'BLACK LABEL',
    subtitle: 'THE EXCLUSIVE EXPERIENCE',
    price: '$349',
    period: '/ MO',
    features: [
      'Everything in ELITE',
      'Unlimited 1-on-1 coaching',
      '24/7 private zone access',
      'Quarterly evolution assessment',
      'Priority event invitations',
      'Dedicated performance concierge',
    ],
    featured: true,
  },
];

export function Membership() {
  return (
    <section id="membership" className="relative overflow-hidden py-28 sm:py-40">
      <GhostWord className="absolute -left-10 bottom-4 text-[22vw]">JOIN</GhostWord>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-10 flex items-center gap-6">
          <span className="font-heading text-[11px] font-semibold tracking-[0.3em] text-[#FF1638]">( 05 )</span>
          <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">
            MEMBERSHIP
          </span>
          <span className="h-px flex-1 bg-white/10" />
          <span className="hidden font-heading text-[10px] uppercase tracking-[0.3em] text-white/30 md:block">
            CONCEPT PRICING
          </span>
        </Reveal>

        <div className="mb-20 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-7xl lg:text-[5.5rem]">
            <SplitWords text="CHOOSE" />{' '}
            <span className="text-outline">
              <SplitWords text="YOUR" />
            </span>
            <br />
            <span className="text-[#FF1638]">
              <SplitWords text="EVOLUTION." />
            </span>
          </h2>
          <Reveal delay={0.2}>
            <p className="max-w-sm font-body text-sm leading-[1.8] text-white/55 lg:text-right">
              Fictional tiers and prices for demonstration only — no real payments or sign-ups.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.12} className="h-full">
              <article
                className={`group relative flex h-full flex-col p-9 transition-all duration-500 sm:p-10 ${
                  tier.featured
                    ? 'border border-[#FF1638] bg-gradient-to-b from-[#1c0209] to-obsidian shadow-[0_0_90px_rgba(255,22,56,0.14)] lg:-translate-y-4'
                    : 'border border-white/10 bg-charcoal hover:border-white/30 hover:bg-[#141419]'
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-9 bg-[#FF1638] px-4 py-1.5 font-heading text-[10px] font-semibold uppercase tracking-[0.25em] text-white">
                    MOST ELITE
                  </span>
                )}

                <div className="flex items-baseline justify-between">
                  <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">
                    {tier.subtitle}
                  </p>
                  <span className="font-heading text-[10px] tracking-[0.3em] text-white/25">/0{i + 1}</span>
                </div>
                <h3
                  className={`mt-3 font-display text-3xl font-bold uppercase tracking-tight ${
                    tier.featured ? 'text-[#FF1638]' : 'text-white'
                  }`}
                >
                  {tier.name}
                </h3>

                <div className="mt-9 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-bold tracking-tight text-white">{tier.price}</span>
                  <span className="font-heading text-xs uppercase tracking-[0.2em] text-white/40">{tier.period}</span>
                </div>

                <div aria-hidden className="my-9 h-px bg-gradient-to-r from-[#FF1638]/60 to-transparent" />

                <ul className="flex flex-1 flex-col gap-4">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 font-body text-sm text-white/65">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-[#FF1638]" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-10">
                  <MagneticButton href="#final" variant={tier.featured ? 'primary' : 'ghost'} className="w-full">
                    SELECT {tier.name}
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
