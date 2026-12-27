import { teks, type Bahasa } from '@/lib/teks';
import { Adegan } from './Adegan';
import { Arsip } from './Arsip';
import { Cetak } from './Cetak';
import { Dapur } from './Dapur';
import { Etalase } from './Etalase';
import { Gudang } from './Gudang';
import { Posbankum } from './Posbankum';

const daftar = {
  dapur: Dapur,
  sibapak: Posbankum,
  semengu: Gudang,
  'pasih-perda': Arsip,
  printdrop: Cetak,
  katalog: Etalase,
};

export function AdeganCerita({ id, bahasa }: { id: keyof typeof daftar; bahasa: Bahasa }) {
  const Isi = daftar[id];
  return <Adegan label={teks[bahasa].adegan[id]}><Isi /></Adegan>;
}
