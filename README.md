# Oomakode

Situs Oomakode, software house di Batam. Dibuat dengan Next.js. Alasan setiap keputusan desain ada di [DESIGN.md](DESIGN.md).

## Menjalankan di komputer

Butuh Node.js 24.

1. `npm install`
2. Salin `.env.example` menjadi `.env.local`, lalu isi `OPENROUTER_API_KEY`.
3. `npm run dev`, lalu buka http://localhost:3000

Semua teks ada di `lib/teks.ts`, dalam bahasa Inggris (`en`, alamat `/`) dan Indonesia (`id`, alamat `/id`). Kontak dan tautan proyek ada di `lib/situs.ts`.

## Memasang di Vercel

1. Di Vercel, pilih **Add New > Project**, lalu impor repo ini. Pengaturan build sudah ada di `vercel.json`.
2. Isi **Environment Variables** sebelum menekan Deploy:

   | Nama | Wajib | Isi |
   |---|---|---|
   | `OPENROUTER_API_KEY` | Ya, untuk chatbot | Kunci dari https://openrouter.ai/settings/keys |
   | `OPENROUTER_MODELS` | Tidak | Maksimal 3 model gratis, dipisah koma |
   | `GOOGLE_SITE_VERIFICATION` | Tidak | Kode dari Google Search Console |

3. Setelah jadi, buka **Settings > Domains**, tambahkan `oomakode.web.id`, lalu isi catatan DNS yang ditampilkan Vercel di panel DNS domain.

Variabel yang diubah baru berlaku setelah Redeploy.

## Setelah online

1. Daftarkan domain di https://search.google.com/search-console
2. Kirim `https://oomakode.web.id/sitemap.xml` di menu Sitemaps.

Setiap halaman baru perlu ditambahkan ke `app/sitemap.ts`.
