import { JALUR } from '@/lib/delapan';

export function Logo() {
  return (
    <span className="logo" role="img" aria-label="Oomakode">
      <svg viewBox="-28 -38 1256 556" aria-hidden="true"><path d={JALUR} fill="none" stroke="currentColor" strokeWidth="156" /></svg>
      <span aria-hidden="true">makode</span>
    </span>
  );
}
