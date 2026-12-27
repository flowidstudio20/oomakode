import type { MetadataRoute } from 'next';
import { situs } from '@/lib/situs';
import { teks } from '@/lib/teks';

// Tambahkan alamat di sini setiap kali ada halaman baru.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${situs.url}/`, id: `${situs.url}${teks.id.alamat}`, 'x-default': `${situs.url}/` };
  return [languages.en, languages.id].map((url) => ({ url, alternates: { languages } }));
}
