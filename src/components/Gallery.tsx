import { Reveal, SplitWords, MaskReveal } from './motion';
import { FigureCaption } from './primitives';
import { useParallax } from '@/lib/useParallax';
import { IMAGES } from '@/lib/images';

function ParallaxImage({
  src,
  alt,
  figure,
  caption,
  className,
}: {
  src: string;
  alt: string;
  figure: string;
  caption: string;
  className?: string;
}) {
  const ref = useParallax<HTMLDivElement>();
  return (
    <figure className={`grade-hover ${className ?? ''}`}>
      <MaskReveal className="h-full">
        <div className="relative h-full w-full overflow-hidden">
          <div ref={ref} className="absolute inset-0 scale-[1.18]">
            <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover img-grade" />
          </div>
        </div>
      </MaskReveal>
      <FigureCaption figure={figure} title={caption} />
    </figure>
  );
}

export function Gallery() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-28 sm:py-40">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF1638]/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-10 flex items-center gap-6">
          <span className="font-heading text-[11px] font-semibold tracking-[0.3em] text-[#FF1638]">( 06 )</span>
          <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">
            VISUAL GALLERY
          </span>
          <span className="h-px flex-1 bg-white/10" />
          <span className="hidden font-heading text-[10px] uppercase tracking-[0.3em] text-white/30 md:block">
            EDITORIAL SERIES — 001
          </span>
        </Reveal>

        <div className="mb-20 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-7xl lg:text-[5.5rem]">
            <SplitWords text="THE" /> <SplitWords text="XOURELM" />
            <br />
            <span className="text-outline-red">
              <SplitWords text="AESTHETIC." />
            </span>
          </h2>
          <Reveal delay={0.2}>
            <p className="max-w-sm font-body text-sm leading-[1.8] text-white/55 lg:text-right">
              Dark architecture. Cinematic light. Human form at its limit. A world built for the unbreakable.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <ParallaxImage
              src={IMAGES.gallery1}
              alt="Muscular athlete posing in dramatic silhouette"
              figure="PLATE 01"
              caption="FORM STUDY"
              className="aspect-[16/10]"
            />
          </Reveal>
          <Reveal delay={0.12} className="md:col-span-5 md:mt-28">
            <ParallaxImage
              src={IMAGES.gallery2}
              alt="Boxing training in a dimly lit gym"
              figure="PLATE 02"
              caption="COMBAT RITUAL"
              className="aspect-[4/5]"
            />
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-4">
            <ParallaxImage
              src={IMAGES.gallery3}
              alt="Dark futuristic spiral architecture"
              figure="PLATE 03"
              caption="ARCHITECTURE"
              className="aspect-[3/4]"
            />
          </Reveal>
          <Reveal delay={0.16} className="md:col-span-8 md:mt-20">
            <ParallaxImage
              src={IMAGES.gallery4}
              alt="Athlete wrapping hands in a dark boxing gym"
              figure="PLATE 04"
              caption="PREPARATION"
              className="aspect-[16/10]"
            />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5">
            <ParallaxImage
              src={IMAGES.gallery5}
              alt="Athlete standing in dramatic low light"
              figure="PLATE 05"
              caption="STILLNESS"
              className="aspect-[4/5]"
            />
          </Reveal>
          <Reveal delay={0.18} className="md:col-span-7 md:-mt-12">
            <ParallaxImage
              src={IMAGES.gallery6}
              alt="Intense leg press training session"
              figure="PLATE 06"
              caption="THE MACHINE"
              className="aspect-[16/10]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
