import { layanan, situs } from '@/lib/situs';

const usaha = `${situs.url}/#usaha`;

// Hanya memuat hal yang juga terlihat di halaman. Rating, harga, dan alamat lengkap tidak dicantumkan karena belum ada datanya.
const data = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${situs.url}/#situs`, url: `${situs.url}/`, name: situs.nama, inLanguage: 'id-ID', publisher: { '@id': usaha } },
    {
      '@type': 'ProfessionalService',
      '@id': usaha,
      name: situs.nama,
      url: `${situs.url}/`,
      description: `Software house di ${situs.lokasi}`,
      image: `${situs.url}/opengraph-image`,
      logo: `${situs.url}/icon1.png`,
      sameAs: [situs.instagram],
      email: situs.email,
      telephone: `+${situs.whatsapp}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Batam', addressRegion: 'Kepulauan Riau', addressCountry: 'ID' },
      makesOffer: layanan.map((l) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: l.nama, description: l.isi } })),
    },
  ],
};

export function DataTerstruktur() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
