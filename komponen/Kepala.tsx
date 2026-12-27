'use client';

import { useEffect, useRef, useState } from 'react';
import { navigasi } from '@/lib/situs';
import { BUKA_CHAT } from './Chat';
import { Logo } from './Logo';

export function Kepala() {
  const [buka, setBuka] = useState(false);
  const tombol = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!buka) return;
    const tutup = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setBuka(false);
      tombol.current?.focus();
    };
    addEventListener('keydown', tutup);
    return () => removeEventListener('keydown', tutup);
  }, [buka]);

  return (
    <header className="kepala">
      <a href="#atas" className="merek" onClick={() => setBuka(false)}><Logo /></a>
      <button ref={tombol} type="button" className="tombol-menu" aria-expanded={buka} aria-controls="menu" onClick={() => setBuka(!buka)}>
        {buka ? 'Tutup' : 'Menu'}
      </button>
      <nav id="menu" aria-label="Utama" data-buka={buka}>
        {navigasi.map((n) => <a key={n.href} href={n.href} onClick={() => setBuka(false)}>{n.label}</a>)}
        <button type="button" className="tanya" onClick={() => { setBuka(false); dispatchEvent(new Event(BUKA_CHAT)); }}>Tanya asisten</button>
      </nav>
    </header>
  );
}
