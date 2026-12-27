import type { Metadata, Viewport } from 'next';
import { Albert_Sans, Gabarito } from 'next/font/google';
import { situs } from '@/lib/situs';
import './globals.css';

const judul = Gabarito({ subsets: ['latin'], variable: '--font-judul' });
const teks = Albert_Sans({ subsets: ['latin'], variable: '--font-teks' });

const judulHalaman = 'Software House Batam: Website, Sistem, Aplikasi | Oomakode';
const deskripsi = 'Software house di Batam untuk website, sistem custom, aplikasi mobile, dan fitur AI. Ceritakan kebutuhannya, Oomakode yang membangun.';

export const metadata: Metadata = {
  metadataBase: new URL(situs.url),
  title: judulHalaman,
  description: deskripsi,
  alternates: { canonical: '/' },
  openGraph: { title: 'Oomakode | Serahkan pada ahlinya', description: deskripsi, url: '/', siteName: situs.nama, locale: 'id_ID', type: 'website' },
  twitter: { card: 'summary_large_image' },
  // Kode dari Google Search Console, metode tag HTML. Tag tidak muncul selama variabelnya kosong.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export const viewport: Viewport = { themeColor: '#FF6A48' };

// Dijalankan sebelum halaman digambar supaya tirai tidak sempat berkedip pada pemuatan berikutnya.
const TIRAI_SEKALI = `try{if(sessionStorage.tirai)document.documentElement.dataset.tanpaTirai='';sessionStorage.tirai=1}catch(e){}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="id" className={`${judul.variable} ${teks.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: TIRAI_SEKALI }} />
        {children}
      </body>
    </html>
  );
}
