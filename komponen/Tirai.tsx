'use client';

import { useEffect, type CSSProperties } from 'react';
import { KOTAK_LOGO, LOGO, TEBAL_LOGO } from '@/lib/delapan';

const GERAK = { dur: '1.15s', fill: 'freeze', calcMode: 'spline', keyTimes: '0;1', keySplines: '0.45 0 0.3 1' } as const;

/** Layar pembuka. Tirainya terbuka lewat CSS, jadi tidak menunggu JavaScript selesai dimuat. */
export function Tirai() {
  useEffect(() => {
    const lepas = new AbortController();
    const lewati = () => {
      document.documentElement.dataset.tanpaTirai = '';
      lepas.abort();
    };
    const pilihan = { signal: lepas.signal, passive: true };
    addEventListener('pointerdown', lewati, pilihan);
    // Hanya tombol yang jelas berarti "lanjut". F5 yang masih tertahan setelah muat ulang tidak boleh menutup tirai.
    addEventListener('keydown', (e) => { if (!e.repeat && ['Escape', 'Enter', ' ', 'Tab'].includes(e.key)) lewati(); }, pilihan);
    return () => lepas.abort();
  }, []);

  return (
    <div className="tirai" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => <span key={i} className="kain" style={{ '--k': i } as CSSProperties} />)}
      <div className="tirai-logo logo">
        <svg viewBox={KOTAK_LOGO}>
          <path d={LOGO} fill="none" stroke="#1d4536" strokeWidth={TEBAL_LOGO} />
          <path d={LOGO} fill="none" stroke="#ff6a48" strokeWidth={TEBAL_LOGO} pathLength={1} strokeDasharray="1 1" strokeDashoffset="1">
            <animate attributeName="stroke-dashoffset" values="1;0" {...GERAK} />
          </path>
          <g className="tirai-sushi">
            <animateMotion path={LOGO} keyPoints="0;1" {...GERAK} />
            <circle r="128" fill="#fff" /><circle r="106" fill="#f2f0e6" />
            <g transform="rotate(-18)">
              <rect x="-70" y="-8" width="140" height="56" rx="28" fill="#fff" stroke="#10281f" strokeWidth="9" />
              <path d="M-82-8q0-44 42-44h80q42 0 42 44T40 18h-80q-42 18-42-26z" fill="#ff6a48" stroke="#10281f" strokeWidth="9" />
              <path d="M-34-48l-16 60M8-48L-8 12M50-46L34 12" stroke="#fff" strokeWidth="10" />
            </g>
          </g>
        </svg>
        {[...'makode'].map((h, i) => <span key={i} style={{ '--i': i } as CSSProperties}>{h}</span>)}
      </div>
    </div>
);
}
