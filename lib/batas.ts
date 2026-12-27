const MENIT = 60_000;
const HARI = 24 * 60 * MENIT;

const PER_MENIT = 6;
const PER_HARI = 25;
const MAKS_PENGUNJUNG = 5_000;

// Disimpan di memori proses: kembali nol saat server dimulai ulang, dan dihitung terpisah per server.
const catatan = new Map<string, number[]>();

/** Mencatat satu pesan. Mengembalikan false kalau pengunjung sudah melewati batas. */
export function bolehKirim(siapa: string, kini = Date.now()) {
  const lama = (catatan.get(siapa) ?? []).filter((t) => kini - t < HARI);
  const semenit = lama.filter((t) => kini - t < MENIT).length;
  if (semenit >= PER_MENIT || lama.length >= PER_HARI) return false;
  lama.push(kini);
  catatan.delete(siapa);
  catatan.set(siapa, lama);
  if (catatan.size > MAKS_PENGUNJUNG) catatan.delete(catatan.keys().next().value!);
  return true;
}
