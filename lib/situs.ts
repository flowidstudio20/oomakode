export const situs = {
  nama: 'Oomakode',
  url: 'https://oomakode.web.id',
  email: 'halo@oomakode.web.id',
  instagram: 'https://www.instagram.com/oomakode.id/',
  portofolio: 'https://dittproject.my.id/',
  lokasi: 'Batam, Kepulauan Riau',
  // Format 628xxxxxxxxxx untuk tautan wa.me. Kalau dikosongkan, formulir kembali memakai email.
  whatsapp: '62884235283',
  whatsappTampil: '0884-235-283',
};

export const adaWhatsapp = situs.whatsapp !== '';

export function tautanPesan(pesan: string, subjek = 'Konsultasi proyek') {
  return adaWhatsapp
    ? `https://wa.me/${situs.whatsapp}?text=${encodeURIComponent(pesan)}`
    : `mailto:${situs.email}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(pesan)}`;
}

export const navigasi = [
  { href: '#karya', label: 'Karya' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#cara-kerja', label: 'Cara kerja' },
  { href: '#kontak', label: 'Kontak' },
];

export const piring = [
  { nama: 'SiBapak Riau', href: '#sibapak', ikon: 'sibapak' },
  { sushi: 'nigiri' },
  { nama: 'Semengu', href: '#semengu', ikon: 'semengu' },
  { sushi: 'maki' },
  { nama: 'PASIH PERDA', href: '#pasih-perda', ikon: 'pasihperda' },
  { sushi: 'onigiri' },
  { nama: 'PrintDrop', href: '#printdrop', ikon: 'printdrop' },
  { sushi: 'nigiri' },
  { nama: 'Katalog semen', href: '#katalog', ikon: 'katalog' },
];

export const karya = [
  {
    id: 'sibapak',
    nama: 'SiBapak Riau',
    klien: 'Kanwil Kementerian Hukum Riau',
    kebutuhan: 'Informasi Pos Bantuan Hukum di seluruh provinsi perlu bisa dicari warga dari satu tempat.',
    solusi: 'Peta interaktif berisi 251 lokasi, data paralegal beserta status keaktifannya, dan aplikasi Android pendamping.',
    tautan: 'https://sibapak.pocari.id/',
  },
  {
    id: 'semengu',
    nama: 'Semengu',
    klien: 'PT Ris Investindo Sarana',
    kebutuhan: 'Stok, penjualan, dan pengiriman semen dari banyak gudang perlu tercatat dalam satu sistem.',
    solusi: 'Stok multi-gudang, persetujuan penjualan, surat jalan, pelacakan armada, sampai laporan piutang.',
    tautan: 'https://gudang-semen.vercel.app/',
  },
  {
    id: 'pasih-perda',
    nama: 'PASIH PERDA',
    klien: 'Kanwil Kementerian Hukum Riau',
    kebutuhan: 'Hasil evaluasi peraturan daerah perlu terbuka untuk publik dan peneliti.',
    solusi: 'Portal di domain resmi kemenkum.go.id yang menyatukan data regulasi 13 pemerintah daerah.',
    tautan: 'https://pasihperda.kemenkum.go.id/',
  },
  {
    id: 'printdrop',
    nama: 'PrintDrop',
    klien: 'Alfatiha Fotocopy',
    kebutuhan: 'Kirim dokumen ke tukang fotokopi tanpa bertukar nomor atau flashdisk.',
    solusi: 'Pelanggan memindai QR code, mengunggah file, lalu pemilik toko mengelola antrean dari satu dashboard.',
    tautan: 'https://printdrop-taupe.vercel.app/',
  },
  {
    id: 'katalog',
    nama: 'Katalog semen',
    klien: 'PT Ris Investindo Sarana',
    kebutuhan: 'Distributor semen perlu dikenal dan mudah dihubungi calon pembeli.',
    solusi: 'Company profile dan katalog dengan spesifikasi tiap tipe semen, plus kontak langsung ke bagian penjualan.',
    tautan: 'https://emo-katalog-semen.vercel.app/',
  },
];

export const layanan = [
  { nama: 'Website', isi: 'Company profile, katalog produk, dan halaman promosi.', cocok: 'Usaha yang belum mudah ditemukan di internet' },
  { nama: 'Sistem custom', isi: 'Gudang, kasir, antrean, persetujuan, dan laporan.', cocok: 'Tim yang masih mengandalkan buku atau Excel' },
  { nama: 'Aplikasi mobile', isi: 'Aplikasi Android dengan Flutter atau Kotlin.', cocok: 'Layanan yang dipakai pelanggan di lapangan' },
  { nama: 'Fitur AI', isi: 'Membaca struk, mengenali objek dari foto, asisten tanya jawab.', cocok: 'Pekerjaan berulang yang memakan waktu' },
  { nama: 'Perawatan bulanan', isi: 'Perbaikan bug, pembaruan, dan pengecekan server.', cocok: 'Website atau sistem yang sudah berjalan' },
];

export const langkah = [
  { nama: 'Cerita', isi: 'Anda jelaskan masalahnya dengan bahasa sehari-hari. Konsultasi ini gratis.' },
  { nama: 'Rancang', isi: 'Anda menerima proposal tertulis: lingkup, waktu, harga, dan jumlah revisi.' },
  { nama: 'Bangun', isi: 'Pengerjaan dimulai setelah proposal disetujui. Anda melihat perkembangannya sebelum semuanya selesai.' },
  { nama: 'Sajikan', isi: 'Sistem dipasang di server dan siap dipakai. Perawatan bulanan bisa dilanjutkan.' },
];

export const sampingan = [
  { id: 'flowid', nama: 'FLOW.ID', isi: 'Pencatat keuangan', tautan: 'https://flowid-kohl.vercel.app/' },
  { id: 'kendaraan', nama: 'Deteksi kendaraan', isi: 'Mengenali kendaraan dengan AI', tautan: 'https://deteksi-kendaraann.vercel.app' },
  { id: 'simt', nama: 'SIMT', isi: 'Platform pelatihan', tautan: 'https://simt-app.vercel.app/' },
];

/** Tanpa `logo`, hanya namanya yang ditampilkan. */
export const pelanggan: { nama: string; logo?: { src: string; lebar: number; tinggi: number } }[] = [
  { nama: 'Kanwil Kementerian Hukum Riau', logo: { src: '/klien/kemenkum.webp', lebar: 220, tinggi: 240 } },
  { nama: 'PT Ris Investindo Sarana', logo: { src: '/klien/ris.webp', lebar: 240, tinggi: 240 } },
  // TODO: tambahkan logo Alfatiha Fotocopy ke public/klien kalau berkasnya sudah ada.
  { nama: 'Alfatiha Fotocopy' },
];
