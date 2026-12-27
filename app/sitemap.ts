import type { MetadataRoute } from 'next';
import { situs } from '@/lib/situs';

// Tambahkan alamat di sini setiap kali ada halaman baru.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${situs.url}/` }];
}
