import { bolehKirim } from '@/lib/batas';
import { petunjukKoki } from '@/lib/koki';
import type { Bahasa } from '@/lib/teks';

export const maxDuration = 60;

type Pesan = { role: 'user' | 'assistant'; content: string };

const MODEL_BAWAAN = 'nvidia/nemotron-3.5-super-vl:free,nvidia/nemotron-3.5-lightning:free,openrouter/free';
const MAKS_BADAN = 24_000;

const gagal = (kode: string, status: number) => Response.json({ kode }, { status });

function daftarModel() {
  // Model berbayar disaring supaya salah isi tidak menimbulkan tagihan.
  const gratis = (teks: string) => teks.split(',').map((m) => m.trim()).filter((m) => m.endsWith(':free') || m === 'openrouter/free').slice(0, 3);
  const pilihan = gratis(process.env.OPENROUTER_MODELS ?? '');
  return pilihan.length ? pilihan : gratis(MODEL_BAWAAN);
}

function bacaBahasa(teks: string): Bahasa {
  return (JSON.parse(teks) as { bahasa?: unknown }).bahasa === 'en' ? 'en' : 'id';
}

function bacaPesan(teks: string): Pesan[] | null {
  let data: unknown;
  try { data = JSON.parse(teks); } catch { return null; }
  const pesan = (data as { pesan?: unknown } | null)?.pesan;
  if (!Array.isArray(pesan) || pesan.length === 0 || pesan.length > 12) return null;
  const bersih: Pesan[] = [];
  for (const p of pesan) {
    if (p?.role !== 'user' && p?.role !== 'assistant') return null;
    if (typeof p.content !== 'string' || !p.content.trim() || p.content.length > (p.role === 'user' ? 600 : 3000)) return null;
    bersih.push({ role: p.role, content: p.content });
  }
  return bersih.at(-1)!.role === 'user' ? bersih : null;
}

function asalSama(req: Request) {
  const asal = req.headers.get('origin');
  try { return !!asal && new URL(asal).host === req.headers.get('host'); } catch { return false; }
}

function alamatIp(req: Request) {
  // Di Vercel hanya x-forwarded-for yang ditulis ulang oleh server. Header Cloudflare di sana bisa dipalsukan pengunjung.
  const cloudflare = process.env.VERCEL ? null : req.headers.get('cf-connecting-ip');
  return cloudflare ?? req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'tanpa-ip';
}

export async function POST(req: Request) {
  if (!asalSama(req)) return gagal('asal', 403);
  const teks = await req.text();
  const pesan = teks.length <= MAKS_BADAN ? bacaPesan(teks) : null;
  if (!pesan) return gagal('isi', 400);

  const kunci = process.env.OPENROUTER_API_KEY;
  if (!kunci) return gagal('belum-aktif', 503);

  if (!bolehKirim(alamatIp(req))) return gagal('batas', 429);

  const batasWaktu = AbortSignal.any([req.signal, AbortSignal.timeout(50_000)]);
  let status = 502;
  // Model gratis kadang penuh atau menjawab kosong, jadi dicoba sekali lagi sebelum menyerah.
  for (let coba = 0; coba < 2 && !batasWaktu.aborted; coba++) {
    try {
      const hulu = await tanya(kunci, pesan, bacaBahasa(teks), batasWaktu);
      if (!hulu.ok || !hulu.body) {
        status = hulu.status;
        console.error('chat: OpenRouter menolak', status, (await hulu.text()).slice(0, 300));
        if (status === 401 || status === 402 || status === 403) break;
        continue;
      }
      const jawaban = hulu.body.pipeThrough(new TextDecoderStream()).pipeThrough(ambilTeks()).getReader();
      const awal = await jawaban.read();
      if (awal.done) continue;
      return new Response(sambung(awal.value, jawaban).pipeThrough(new TextEncoderStream()), {
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' },
      });
    } catch (e) {
      console.error('chat: percobaan gagal', e instanceof Error ? e.message : e);
    }
  }
  return status === 429 ? gagal('penuh', 429) : gagal('gangguan', 502);
}

function tanya(kunci: string, pesan: Pesan[], bahasa: Bahasa, signal: AbortSignal) {
  return fetch(`${process.env.OPENROUTER_BASE_URL ?? 'https://openrouter.ai/api/v1'}/chat/completions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${kunci}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      models: daftarModel(),
      messages: [{ role: 'system', content: petunjukKoki(bahasa) }, ...pesan],
      // Mode berpikir menghabiskan jatah token sampai jawabannya kosong.
      reasoning: { enabled: false },
      max_tokens: 1500,
      temperature: 0.3,
      stream: true,
    }),
    signal,
  });
}

/** Menyambung potongan pertama yang sudah dibaca dengan sisa jawabannya. */
function sambung(awal: string, sisa: ReadableStreamDefaultReader<string>) {
  return new ReadableStream<string>({
    start(keluar) { keluar.enqueue(awal); },
    async pull(keluar) {
      const { done, value } = await sisa.read();
      if (done) keluar.close();
      else keluar.enqueue(value);
    },
    cancel(alasan) { return sisa.cancel(alasan); },
  });
}

/** Mengubah aliran SSE dari OpenRouter menjadi teks jawaban saja. */
function ambilTeks() {
  let sisa = '';

  function baris(b: string, keluar: TransformStreamDefaultController<string>) {
    if (!b.startsWith('data:')) return;
    const data = b.slice(5).trim();
    if (!data || data === '[DONE]') return;
    let paket: { error?: { code?: number }; choices?: { delta?: { content?: string } }[] };
    try { paket = JSON.parse(data); } catch { return; }
    if (paket.error) {
      console.error('chat: jawaban terputus', paket.error.code);
      keluar.error(new Error('terputus'));
      return;
    }
    const isi = paket.choices?.[0]?.delta?.content;
    if (isi) keluar.enqueue(isi);
  }

  return new TransformStream<string, string>({
    transform(potongan, keluar) {
      const semua = (sisa + potongan).split('\n');
      sisa = semua.pop()!;
      for (const b of semua) baris(b.trimEnd(), keluar);
    },
    flush(keluar) {
      baris(sisa, keluar);
    },
  });
}
