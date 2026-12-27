import { Adegan } from './Adegan';
import { Arsip } from './Arsip';
import { Cetak } from './Cetak';
import { Dapur } from './Dapur';
import { Etalase } from './Etalase';
import { Gudang } from './Gudang';
import { Posbankum } from './Posbankum';

const daftar = {
  dapur: { Isi: Dapur, label: 'Ilustrasi koki sushi menyajikan sushi berbentuk website kepada tamu yang bercerita' },
  sibapak: { Isi: Posbankum, label: 'Ilustrasi desa dengan penanda lokasi, dan HP yang menunjukkan rute ke Pos Bantuan Hukum terdekat' },
  semengu: { Isi: Gudang, label: 'Ilustrasi gudang semen dengan forklift, truk, dan layar yang memantau stok' },
  'pasih-perda': { Isi: Arsip, label: 'Ilustrasi ruang arsip dengan kaca pembesar yang memeriksa buku peraturan' },
  printdrop: { Isi: Cetak, label: 'Ilustrasi toko fotokopi, dokumen terkirim dari HP ke mesin cetak' },
  katalog: { Isi: Etalase, label: 'Ilustrasi derek yang menata karung semen ke etalase katalog online' },
};

export function AdeganCerita({ id }: { id: string }) {
  const { Isi, label } = daftar[id as keyof typeof daftar];
  return <Adegan label={label}><Isi /></Adegan>;
}
