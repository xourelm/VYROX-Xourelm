import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const onMove = (e: PointerEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      setActive(!!target?.closest('[data-cursor="pointer"], a, button'));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
    >
      <div
        className="rounded-full border border-[#FF1638] transition-all duration-300"
        style={{
          width: active ? 40 : 16,
          height: active ? 40 : 16,
          marginLeft: active ? -20 : -8,
          marginTop: active ? -20 : -8,
          backgroundColor: active ? 'rgba(255,22,56,0.12)' : 'transparent',
        }}
      />
      <div className="absolute left-0 top-0 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF1638]" />
    </div>
  );
}
