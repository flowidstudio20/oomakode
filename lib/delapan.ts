// Logo: 8 tidur dengan lingkaran besar (r 235) lalu kecil (r 140), berpusat di y 0. Kotaknya sudah termasuk tebal garis.
export const LOGO = 'M646.3 0L811.3 -114.9A140 140 0 1 1 811.3 114.9L369.3 -192.9A235 235 0 1 0 369.3 192.9Z';
export const KOTAK_LOGO = '-73 -308 1177.25 616';
export const TEBAL_LOGO = 146;

// Rel sushi: dua lingkaran sama besar (r 200) yang dihubungkan dua garis bersilang di (600, 240).
export const JALUR = 'M600 240L835.7 75.9A200 200 0 1 1 835.7 404.1L364.3 75.9A200 200 0 1 0 364.3 404.1Z';
export const KOTAK = '-15 -25 1230 530';
export const LEBAR = 1230;

const GARIS = 287.2;
const SUDUT = Math.PI * 2 - 2 * Math.acos(200 / 350);
const BUSUR = 200 * SUDUT;
export const PANJANG = 4 * GARIS + 2 * BUSUR;
export const SILANG = PANJANG / 2;

const ux = 235.7 / GARIS;
const uy = 164.1 / GARIS;

export function titik(jarak: number): [number, number] {
  const s = ((jarak % PANJANG) + PANJANG) % PANJANG;
  if (s < GARIS) return [600 + ux * s, 240 - uy * s];
  if (s < GARIS + BUSUR) {
    const a = -SUDUT / 2 + (s - GARIS) / 200;
    return [950 + 200 * Math.cos(a), 240 + 200 * Math.sin(a)];
  }
  if (s < 3 * GARIS + BUSUR) {
    const d = s - 2 * GARIS - BUSUR;
    return [600 - ux * d, 240 - uy * d];
  }
  if (s < 3 * GARIS + 2 * BUSUR) {
    const a = Math.PI + SUDUT / 2 - (s - 3 * GARIS - BUSUR) / 200;
    return [250 + 200 * Math.cos(a), 240 + 200 * Math.sin(a)];
  }
  const d = PANJANG - s;
  return [600 - ux * d, 240 + uy * d];
}
