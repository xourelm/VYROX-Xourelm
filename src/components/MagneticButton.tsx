import { useRef, useState, type ReactNode, type MouseEvent } from 'react';

type MagneticButtonProps = {
  children: ReactNode;
  href: string;
  variant?: 'primary' | 'ghost';
  className?: string;
  onClick?: () => void;
};

export function MagneticButton({ children, href, variant = 'primary', className = '', onClick }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setTranslate({ x: dx * 0.2, y: dy * 0.2 });
  };

  const base =
    'group relative inline-flex items-center justify-center gap-3 px-9 py-4 font-heading text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] transition-colors duration-500 overflow-hidden select-none';
  const styles =
    variant === 'primary'
      ? 'bg-[#FF1638] text-white hover:bg-[#e01030]'
      : 'border border-white/25 text-white hover:border-[#FF1638]/70';

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setTranslate({ x: 0, y: 0 });
        setHover(false);
      }}
      onMouseEnter={() => setHover(true)}
      data-cursor="pointer"
      className={`${base} ${styles} ${className}`}
      style={{
        transform: `translate(${translate.x}px, ${translate.y}px)`,
        transition: hover ? 'transform 0.15s ease-out' : 'transform 0.5s cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </a>
  );
}
