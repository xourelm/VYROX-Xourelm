import { MagneticButton } from './MagneticButton';
import { Reveal, MaskReveal } from './motion';
import { Crosshair, Marquee } from './primitives';
import { useParallax } from '@/lib/useParallax';
import { IMAGES } from '@/lib/images';

export function FinalCta() {
  const imgRef = useParallax<HTMLDivElement>();

  return (
    <section id="final" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <MaskReveal className="absolute inset-0">
          <div ref={imgRef} className="relative h-full w-full scale-[1.15]">
            <img
              src={IMAGES.finalCta}
              alt="Silhouetted athlete posing with dramatic backlight"
              loading="lazy"
              className="h-full w-full object-cover img-cine"
            />
          </div>
        </MaskReveal>
        <div className="absolute inset-0 bg-obsidian/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian" />
        <div aria-hidden className="absolute left-1/2 top-1/4 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-[#FF1638]/15 blur-[140px]" />
      </div>

      <Crosshair className="left-[8%] top-[22%] hidden md:block" />
      <Crosshair className="bottom-[24%] right-[10%] hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-32 text-center lg:px-10">
        <Reveal>
          <p className="mb-8 flex items-center justify-center gap-4 font-heading text-[10px] font-semibold uppercase tracking-[0.4em] text-white/60 sm:text-xs">
            <span className="h-px w-12 bg-[#FF1638]" />
            THE FINAL THRESHOLD
            <span className="h-px w-12 bg-[#FF1638]" />
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-7xl lg:text-8xl">
            YOUR NEXT FORM
            <br />
            <span className="text-[#FF1638]">BEGINS HERE.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-9 max-w-xl font-heading text-xs uppercase leading-[2] tracking-[0.25em] text-white/65 sm:text-sm">
            THE LIMITS YOU KNOW ARE NOT THE LIMITS THAT DEFINE YOU.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mt-12 flex justify-center">
          <MagneticButton href="#top">ENTER THE XOURELM WORLD</MagneticButton>
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <Marquee items={['XOURELM', 'BEYOND HUMAN LIMITS', 'EVOLVE YOURSELF', 'BUILT FOR THE UNBREAKABLE']} />
      </div>
    </section>
  );
}
