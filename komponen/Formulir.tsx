'use client';

import { useRef, useState } from 'react';
import { adaWhatsapp, situs, tautanPesan } from '@/lib/situs';
import { teks, type Bahasa } from '@/lib/teks';

type Galat = { nama?: string; cerita?: string };

export function Formulir({ bahasa }: { bahasa: Bahasa }) {
  const t = teks[bahasa].formulir;
  const [galat, setGalat] = useState<Galat>({});
  const [pesan, setPesan] = useState('');
  const [salin, setSalin] = useState('');
  const form = useRef<HTMLFormElement>(null);

  function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nama = String(data.get('nama')).trim();
    const cerita = String(data.get('cerita')).trim();
    const baru: Galat = {};
    if (!nama) baru.nama = t.galatNama;
    if (cerita.length < 10) baru.cerita = t.galatCerita;
    setGalat(baru);
    if (baru.nama || baru.cerita) {
      setPesan('');
      form.current?.querySelector<HTMLElement>(baru.nama ? '#nama' : '#cerita')?.focus();
      return;
    }
    const isi = t.pesan(nama, String(data.get('jenis')), cerita);
    setPesan(isi);
    setSalin('');
    const url = tautanPesan(isi, t.subjek(nama));
    if (adaWhatsapp) window.open(url, '_blank', 'noopener');
    else window.location.href = url;
  }

  async function salinPesan() {
    try {
      await navigator.clipboard.writeText(pesan);
      setSalin(t.tersalin);
    } catch {
      setSalin(t.gagalSalin);
    }
  }

  return (
    <form ref={form} className="formulir" onSubmit={kirim} noValidate>
      <h3>{t.judul}</h3>
      <div className="isian">
        <label htmlFor="nama">{t.nama}</label>
        <input id="nama" name="nama" autoComplete="name" aria-invalid={!!galat.nama} aria-describedby={galat.nama ? 'galat-nama' : undefined} />
        {galat.nama && <p id="galat-nama" className="galat">{galat.nama}</p>}
      </div>
      <div className="isian">
        <label htmlFor="jenis">{t.jenis}</label>
        <select id="jenis" name="jenis">
          <option>{t.belumTahu}</option>
          {teks[bahasa].layanan.map((l) => <option key={l.nama}>{l.nama}</option>)}
        </select>
      </div>
      <div className="isian">
        <label htmlFor="cerita">{t.cerita}</label>
        <textarea id="cerita" name="cerita" rows={4} aria-invalid={!!galat.cerita} aria-describedby={galat.cerita ? 'galat-cerita' : undefined} />
        {galat.cerita && <p id="galat-cerita" className="galat">{galat.cerita}</p>}
      </div>
      <button type="submit" className="tombol">{adaWhatsapp ? t.kirimWhatsapp : t.kirimEmail}</button>
      <div role="status">
        {pesan && (
          <div className="hasil-kirim">
            <p>{adaWhatsapp ? t.hasil('WhatsApp', situs.whatsappTampil) : t.hasil(t.aplikasiEmail, situs.email)}</p>
            <pre>{pesan}</pre>
            <button type="button" className="tombol tombol-garis" onClick={salinPesan}>{t.salin}</button>
            {salin && <p>{salin}</p>}
          </div>
        )}
      </div>
    </form>
  );
}
