import type { Metadata } from 'next';
import { Albert_Sans, Gabarito } from 'next/font/google';
import type { ReactNode } from 'react';
import { situs } from '@/lib/situs';
import { teks, type Bahasa } from '@/lib/teks';
import '@/app/globals.css';

const judul = Gabarito({ subsets: ['latin'], variable: '--font-judul' });
const isi = Albert_Sans({ subsets: ['latin'], variable: '--font-teks' });

export function metadataUntuk(bahasa: Bahasa): Metadata {
  const { alamat, meta } = teks[bahasa];
  const gambar = { url: `${alamat === '/' ? '' : alamat}/opengraph-image`, width: 1200, height: 630, alt: meta.gambar };
  return {
    metadataBase: new URL(situs.url),
    title: meta.judul,
    description: meta.deskripsi,
    alternates: { canonical: alamat, languages: { en: teks.en.alamat, id: teks.id.alamat, 'x-default': teks.en.alamat } },
    openGraph: { title: meta.judulBagikan, description: meta.deskripsi, url: alamat, siteName: situs.nama, locale: meta.locale, type: 'website', images: [gambar] },
    twitter: { card: 'summary_large_image', images: [gambar] },
    // Kode dari Google Search Console, metode tag HTML. Tag tidak muncul selama variabelnya kosong.
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  };
}

// Dijalankan sebelum halaman digambar supaya tirai tidak sempat berkedip pada pemuatan berikutnya.
const TIRAI_SEKALI = `try{if(sessionStorage.tirai)document.documentElement.dataset.tanpaTirai='';sessionStorage.tirai=1}catch(e){}`;
// Pengunjung yang pernah memilih bahasa Indonesia langsung dibawa ke sana. Kunjungan pertama tetap bahasa Inggris.
const INGAT_BAHASA = `(function(){try{if(localStorage.bahasa==='id'){location.replace('${teks.id.alamat}'+location.search+location.hash);return}}catch(e){}${TIRAI_SEKALI}})()`;

export function Kerangka({ bahasa, children }: { bahasa: Bahasa; children: ReactNode }) {
  return (
    <html suppressHydrationWarning lang={teks[bahasa].html} className={`${judul.variable} ${isi.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: bahasa === 'en' ? INGAT_BAHASA : TIRAI_SEKALI }} />
        {children}
      </body>
    </html>
  );
}
