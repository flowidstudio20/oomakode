'use client';

import { useRef, useState } from 'react';
import { adaWhatsapp, layanan, situs, tautanPesan } from '@/lib/situs';

type Galat = { nama?: string; cerita?: string };

export function Formulir() {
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
    if (!nama) baru.nama = 'Isi nama Anda supaya kami tahu harus menyapa siapa.';
    if (cerita.length < 10) baru.cerita = 'Ceritakan sedikit kebutuhannya, satu kalimat sudah cukup.';
    setGalat(baru);
    if (baru.nama || baru.cerita) {
      setPesan('');
      form.current?.querySelector<HTMLElement>(baru.nama ? '#nama' : '#cerita')?.focus();
      return;
    }
    const isi = `Halo Oomakode, saya ${nama}.\n\nKebutuhan: ${data.get('jenis')}\n\n${cerita}`;
    setPesan(isi);
    setSalin('');
    const url = tautanPesan(isi, `Konsultasi proyek dari ${nama}`);
    if (adaWhatsapp) window.open(url, '_blank', 'noopener');
    else window.location.href = url;
  }

  async function salinPesan() {
    try {
      await navigator.clipboard.writeText(pesan);
      setSalin('Pesan tersalin.');
    } catch {
      setSalin('Browser menolak menyalin. Blok teks di atas, lalu salin manual.');
    }
  }

  return (
    <form ref={form} className="formulir" onSubmit={kirim} noValidate>
      <h3>Bon pesanan</h3>
      <div className="isian">
        <label htmlFor="nama">Nama</label>
        <input id="nama" name="nama" autoComplete="name" aria-invalid={!!galat.nama} aria-describedby={galat.nama ? 'galat-nama' : undefined} />
        {galat.nama && <p id="galat-nama" className="galat">{galat.nama}</p>}
      </div>
      <div className="isian">
        <label htmlFor="jenis">Yang dibutuhkan</label>
        <select id="jenis" name="jenis">
          <option>Belum tahu, mau konsultasi dulu</option>
          {layanan.map((l) => <option key={l.nama}>{l.nama}</option>)}
        </select>
      </div>
      <div className="isian">
        <label htmlFor="cerita">Ceritanya</label>
        <textarea id="cerita" name="cerita" rows={4} aria-invalid={!!galat.cerita} aria-describedby={galat.cerita ? 'galat-cerita' : undefined} />
        {galat.cerita && <p id="galat-cerita" className="galat">{galat.cerita}</p>}
      </div>
      <button type="submit" className="tombol">{adaWhatsapp ? 'Lanjutkan di WhatsApp' : 'Lanjutkan di email'}</button>
      <div role="status">
        {pesan && (
          <div className="hasil-kirim">
            <p>{adaWhatsapp ? 'WhatsApp' : 'Aplikasi email'} dibuka dengan pesan ini. Tekan kirim di sana. Kalau tidak terbuka, salin pesannya dan kirim ke {adaWhatsapp ? situs.whatsappTampil : situs.email}.</p>
            <pre>{pesan}</pre>
            <button type="button" className="tombol tombol-garis" onClick={salinPesan}>Salin pesan</button>
            {salin && <p>{salin}</p>}
          </div>
        )}
      </div>
    </form>
  );
}
