import type { Bahasa, IdKarya } from './teks';

export const situs = {
  nama: 'Oomakode',
  url: 'https://oomakode.web.id',
  email: 'halo@oomakode.web.id',
  instagram: 'https://www.instagram.com/oomakode.id/',
  portofolio: 'https://dittproject.my.id/',
  lokasi: 'Batam, Kepulauan Riau',
  // Format 628xxxxxxxxxx untuk tautan wa.me. Kalau dikosongkan, formulir kembali memakai email.
  whatsapp: '628884235283',
  whatsappTampil: '0888-4235-283',
};

export const adaWhatsapp = situs.whatsapp !== '';

export function tautanPesan(pesan: string, subjek: string) {
  return adaWhatsapp
    ? `https://wa.me/${situs.whatsapp}?text=${encodeURIComponent(pesan)}`
    : `mailto:${situs.email}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(pesan)}`;
}

export const piring: { id?: IdKarya; ikon?: string; sushi?: string }[] = [
  { id: 'sibapak', ikon: 'sibapak' },
  { sushi: 'nigiri' },
  { id: 'semengu', ikon: 'semengu' },
  { sushi: 'maki' },
  { id: 'pasih-perda', ikon: 'pasihperda' },
  { sushi: 'onigiri' },
  { id: 'printdrop', ikon: 'printdrop' },
  { sushi: 'nigiri' },
  { id: 'katalog', ikon: 'katalog' },
];

export const karya = [
  { id: 'sibapak', tautan: 'https://sibapak.pocari.id/' },
  { id: 'semengu', tautan: 'https://gudang-semen.vercel.app/' },
  { id: 'pasih-perda', tautan: 'https://pasihperda.kemenkum.go.id/' },
  { id: 'printdrop', tautan: 'https://printdrop-taupe.vercel.app/' },
  { id: 'katalog', tautan: 'https://emo-katalog-semen.vercel.app/' },
] as const;

export const sampingan = [
  { id: 'flowid', tautan: 'https://flowid-kohl.vercel.app/' },
  { id: 'kendaraan', tautan: 'https://deteksi-kendaraann.vercel.app' },
  { id: 'simt', tautan: 'https://simt-app.vercel.app/' },
] as const;

/** Tanpa `logo`, hanya namanya yang ditampilkan. */
export const pelanggan: { nama: string | Record<Bahasa, string>; logo?: { src: string; lebar: number; tinggi: number } }[] = [
  { nama: { en: 'Ministry of Law, Riau Regional Office', id: 'Kanwil Kementerian Hukum Riau' }, logo: { src: '/klien/kemenkum.webp', lebar: 220, tinggi: 240 } },
  { nama: 'PT Ris Investindo Sarana', logo: { src: '/klien/ris.webp', lebar: 240, tinggi: 240 } },
  // TODO: tambahkan logo Alfatiha Fotocopy ke public/klien kalau berkasnya sudah ada.
  { nama: 'Alfatiha Fotocopy' },
];
