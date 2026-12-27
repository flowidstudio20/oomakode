'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useMuncul } from '../Gerak';

export function Adegan({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useMuncul(ref);

  useEffect(() => {
    const el = ref.current!;
    const amati = new IntersectionObserver(([e]) => el.classList.toggle('tampil', e.isIntersecting));
    amati.observe(el);
    return () => amati.disconnect();
  }, []);

  return (
    <div ref={ref} className="adegan">
      <svg viewBox="0 0 1000 720" role="img" aria-label={label}>{children}</svg>
    </div>
  );
}
