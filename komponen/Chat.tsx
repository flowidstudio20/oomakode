'use client';

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { situs, tautanPesan } from '@/lib/situs';
import { teks, type Bahasa } from '@/lib/teks';

type Pesan = { role: 'user' | 'assistant'; content: string };

export const BUKA_CHAT = 'oomakode:buka-chat';

function Koki() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M12 104q0-28 38-28t38 28z" fill="#fffdf4" /><path d="M38 76l12 20 12-20z" fill="#c97b4a" /><path d="M32 78l18 26 18-26-7-3-11 17-11-17z" fill="#1d4536" />
      <circle cx="50" cy="50" r="27" fill="#c97b4a" /><path d="M50 23a27 27 0 0 1 9 52q15-24-9-52z" fill="#b0683a" />
      <path d="M22 48q-3-32 28-32t28 32q-6-12-28-12T22 48z" fill="#2a1a14" /><path d="M22 36q28-10 56 0v10q-28-10-56 0z" fill="#ff6a48" /><path d="M77 37l14-6-2 9 6 7-17-2z" fill="#d13f20" />
      <path d="M36 54q4 4 7 0M57 54q4 4 7 0M42 64q8 7 16 0" stroke="#2a1a14" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Chat({ bahasa }: { bahasa: Bahasa }) {
  const t = teks[bahasa].chat;
  const [buka, setBuka] = useState(false);
  const [pesan, setPesan] = useState<Pesan[]>([]);
  const [tulis, setTulis] = useState('');
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState('');
  const [lewat, setLewat] = useState(false);
  const isian = useRef<HTMLTextAreaElement>(null);
  const riwayat = useRef<HTMLDivElement>(null);
  const pemicu = useRef<HTMLElement | null>(null);
  const melayang = useRef<HTMLButtonElement>(null);
  const baruTutup = useRef(false);

  useEffect(() => {
    const dibuka = () => {
      pemicu.current = document.activeElement as HTMLElement | null;
      setBuka(true);
    };
    addEventListener(BUKA_CHAT, dibuka);
    return () => removeEventListener(BUKA_CHAT, dibuka);
  }, []);

  useEffect(() => {
    // Disembunyikan di layar awal, formulir, dan footer supaya tidak menutupi isinya.
    const terlihat = new Set<Element>();
    const amati = new IntersectionObserver((daftar) => {
      for (const e of daftar) terlihat[e.isIntersecting ? 'add' : 'delete'](e.target);
      setLewat(terlihat.size === 0);
    });
    document.querySelectorAll('.layar-awal, .kontak, .kaki').forEach((el) => amati.observe(el));
    return () => amati.disconnect();
  }, []);

  useEffect(() => {
    if (buka) isian.current?.focus();
    else if (baruTutup.current) {
      baruTutup.current = false;
      // Tombol melayang dibuat ulang saat chat ditutup, jadi pemicu lama bisa sudah tidak ada di halaman.
      (pemicu.current?.isConnected ? pemicu.current : melayang.current)?.focus();
    }
  }, [buka]);
  useEffect(() => { riwayat.current?.scrollTo({ top: riwayat.current.scrollHeight }); }, [pesan, galat, sibuk]);

  function tutup() {
    baruTutup.current = true;
    setBuka(false);
  }

  async function kirim(tulisan: string) {
    const isi = tulisan.trim();
    if (!isi || sibuk) return;
    const lama: Pesan[] = [...pesan, { role: 'user', content: isi }];
    setPesan(lama);
    setTulis('');
    setGalat('');
    setSibuk(true);
    let jawaban = '';
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bahasa, pesan: lama.slice(-11).map((p) => ({ ...p, content: p.content.slice(0, p.role === 'user' ? 600 : 3000) })) }),
      });
      if (!res.ok || !res.body) {
        const { kode } = await res.json().catch(() => ({ kode: '' }));
        throw new Error(kode);
      }
      const baca = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await baca.read();
        if (done) break;
        jawaban += value;
        setPesan([...lama, { role: 'assistant', content: jawaban.replace(/\*\*/g, '') }]);
      }
    } catch (e) {
      // Pertanyaan yang gagal dikembalikan ke kolom tulis supaya tidak perlu diketik ulang.
      setPesan(pesan);
      setTulis(isi);
      setGalat(t.galat[(e as Error).message] ?? t.galatUmum);
    } finally {
      setSibuk(false);
      isian.current?.focus();
    }
  }

  function tombol(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      kirim(tulis);
    }
  }

  const cerita = [...pesan.filter((p) => p.role === 'user').map((p) => p.content), ...(galat && tulis ? [tulis] : [])].join('\n').slice(0, 1200);
  const menunggu = sibuk && pesan.at(-1)?.role === 'user';

  return (
    <>
      {!buka && lewat && (
        <button ref={melayang} type="button" className="chat-tombol" onClick={() => dispatchEvent(new Event(BUKA_CHAT))}>
          <Koki /><span>{t.tombol}</span>
        </button>
      )}
      {buka && (
        <section className="chat" role="dialog" aria-label={t.label} onKeyDown={(e) => { if (e.key === 'Escape') tutup(); }}>
          <header>
            <Koki />
            <div><h2>{t.judul}</h2><p>{t.keterangan}</p></div>
            <button type="button" onClick={tutup}>{t.tutup}</button>
          </header>
          <div ref={riwayat} className="chat-isi" role="log" aria-live="polite" aria-busy={sibuk} tabIndex={0}>
            <p className="gelembung">{t.sambutan}</p>
            {pesan.length === 0 && !galat && (
              <div className="chat-contoh">{t.contoh.map((c) => <button key={c} type="button" onClick={() => kirim(c)}>{c}</button>)}</div>
            )}
            {pesan.map((p, i) => <p key={i} className={p.role === 'user' ? 'gelembung gelembung-tamu' : 'gelembung'}>{p.content}</p>)}
            {menunggu && <p className="gelembung">{t.menunggu}</p>}
            {galat && <p className="galat" role="alert">{galat}</p>}
          </div>
          <form onSubmit={(e: FormEvent) => { e.preventDefault(); kirim(tulis); }}>
            <label htmlFor="chat-tulis" className="sr">{t.pesanAnda}</label>
            <textarea id="chat-tulis" ref={isian} rows={2} maxLength={600} placeholder={t.tulis} value={tulis} onChange={(e) => setTulis(e.target.value)} onKeyDown={tombol} />
            <button type="submit" disabled={sibuk || !tulis.trim()}>{t.kirim}</button>
          </form>
          <footer>
            <a href={tautanPesan(cerita ? `${t.lanjutan}\n\n${cerita}` : teks[bahasa].sapaanWhatsapp, teks[bahasa].sapaanWhatsapp)} target="_blank" rel="noopener">{t.lanjut} {situs.whatsappTampil}</a>
            <p>{t.privasi}</p>
          </footer>
        </section>
      )}
    </>
  );
}
