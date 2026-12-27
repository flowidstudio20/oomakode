import { gambarBagikan } from '@/komponen/GambarBagikan';
import { teks } from '@/lib/teks';

export const alt = teks.id.meta.gambar;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Gambar() {
  return gambarBagikan('id');
}
