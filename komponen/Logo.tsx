import { KOTAK_LOGO, LOGO, TEBAL_LOGO } from '@/lib/delapan';

export function Logo() {
  return (
    <span className="logo" role="img" aria-label="Oomakode">
      <svg viewBox={KOTAK_LOGO} aria-hidden="true"><path d={LOGO} fill="none" stroke="currentColor" strokeWidth={TEBAL_LOGO} /></svg>
      <span aria-hidden="true">makode</span>
    </span>
  );
}
