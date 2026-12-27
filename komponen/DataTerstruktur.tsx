import { situs } from '@/lib/situs';
import { teks, type Bahasa, type Teks } from '@/lib/teks';

const usaha = `${situs.url}/#usaha`;

// Hanya memuat hal yang juga terlihat di halaman. Rating, harga, dan alamat lengkap tidak dicantumkan karena belum ada datanya.
const data = (t: Teks) => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${situs.url}/#situs`, url: `${situs.url}/`, name: situs.nama, inLanguage: ['en', 'id'], publisher: { '@id': usaha } },
    {
      '@type': 'ProfessionalService',
      '@id': usaha,
      name: situs.nama,
      url: `${situs.url}/`,
      description: t.softwareHouse,
      image: `${situs.url}/opengraph-image`,
      logo: `${situs.url}/icon1.png`,
      sameAs: [situs.instagram],
      email: situs.email,
      telephone: `+${situs.whatsapp}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Batam', addressRegion: 'Kepulauan Riau', addressCountry: 'ID' },
      makesOffer: t.layanan.map((l) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: l.nama, description: l.isi } })),
    },
  ],
});

export function DataTerstruktur({ bahasa }: { bahasa: Bahasa }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data(teks[bahasa])).replace(/</g, '\\u003c') }} />;
}
