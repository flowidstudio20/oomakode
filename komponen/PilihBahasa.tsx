'use client';

import type { MouseEvent } from 'react';
import { teks, type Bahasa } from '@/lib/teks';

const pilihan: { kode: Bahasa; nama: string }[] = [{ kode: 'en', nama: 'English' }, { kode: 'id', nama: 'Bahasa Indonesia' }];

export function PilihBahasa({ bahasa }: { bahasa: Bahasa }) {
  function pilih(e: MouseEvent<HTMLAnchorElement>, kode: Bahasa) {
    // Pilihan diingat supaya kunjungan berikutnya ke alamat utama langsung memakai bahasa ini.
    try { localStorage.bahasa = kode; } catch {}
    e.currentTarget.href = teks[kode].alamat + location.hash;
  }

  return (
    <div className="bahasa" role="group" aria-label={teks[bahasa].menu.bahasa}>
      {pilihan.map(({ kode, nama }) => (
        <a key={kode} href={teks[kode].alamat} hrefLang={kode} lang={kode} aria-current={kode === bahasa ? 'true' : undefined} onClick={(e) => pilih(e, kode)}>
          <span aria-hidden="true">{kode.toUpperCase()}</span><span className="sr">{nama}</span>
        </a>
      ))}
    </div>
  );
}
