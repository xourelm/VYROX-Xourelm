import { useCallback, useEffect, useState } from 'react';
import { Loader } from '@/components/Loader';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Philosophy } from '@/components/Philosophy';
import { Training } from '@/components/Training';
import { Athletes } from '@/components/Athletes';
import { Stats } from '@/components/Stats';
import { Membership } from '@/components/Membership';
import { Gallery } from '@/components/Gallery';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { GrainOverlay } from '@/components/primitives';
import { ScrollTrigger } from '@/lib/gsap';

export default function App() {
  const [loading, setLoading] = useState(true);

  const handleComplete = useCallback(() => {
    setLoading(false);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  return (
    <div className="min-h-screen bg-obsidian text-white">
      <GrainOverlay />
      {loading && <Loader onComplete={handleComplete} />}
      <CustomCursor />
      <Navbar />
      <main>
        <Hero ready={!loading} />
        <Philosophy />
        <Training />
        <Athletes />
        <Stats />
        <Membership />
        <Gallery />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
