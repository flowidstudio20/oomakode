# Arah desain Oomakode

Dibaca sebagai: company profile software house untuk pemilik usaha dan instansi di Batam, Kepulauan Riau, dan Riau, gaya hangat dengan tipografi bulat. Dial: ENERGY 3 / RHYTHM 3 / MOTION 2.

| Keputusan | Alasan |
|---|---|
| Motif angka 8 tidur | "oo" di nama brand disatukan menjadi 8 tidur, lingkaran pertama lebih besar supaya terbaca "Oo". Di halaman awal bentuk yang sama, dengan lingkaran simetris, menjadi rel sushi yang membawa proyek |
| Warna nasi `#F2F0E6`, nori `#10281F` | Diambil dari bahan sushi, sejalan dengan asal kata omakase |
| Aksen salmon `#FF6A48` | Warna penuh di layar awal dan kontak, yaitu dua tempat pengunjung diajak bercerita |
| Font Gabarito dan Albert Sans | Huruf "o" Gabarito nyaris lingkaran, cocok dengan motif; Albert Sans tenang untuk teks panjang |
| Tema terang saja | Latar nasi adalah bagian identitas |
| Layanan sebagai daftar menu | Mengikuti cara restoran menyajikan pilihan, bukan deretan kartu |
| Rel terus bergerak | Memperlihatkan hasil kerja tanpa perlu menggulir. Berhenti saat disentuh kursor dan bisa dimatikan lewat tombol |
| Panel karya menumpuk | Setiap proyek mendapat satu layar penuh, seperti hidangan yang datang satu per satu |
| Ilustrasi berlapis per proyek | Menjelaskan fungsi aplikasi sekali lihat. Setiap gerakan menunjukkan satu proses: rute, stok, pemeriksaan, cetak, dan penataan katalog |
| Warna ilustrasi dari bahan sushi | Salmon, nori, nasi, telur `#FFC43D`, wasabi `#B5D167`, jahe `#FFC2B5`, dan hijau air untuk langit serta sungai. Tidak ada ungu, magenta, atau biru |
| Koki di bagian omakase | Tokoh utama cerita brand, menyajikan sushi berbentuk website |
| Formulir sebagai bon pesanan | Menutup cerita: tamu memesan, koki mengerjakan |
| Chat "Tanya asisten" | Koki yang sama dengan adegan omakase, tertulis jelas sebagai asisten AI. Tombol melayang baru muncul setelah layar awal supaya tidak menutupi ajakan utama |
| Gerak tenang | Situs ini juga dibaca instansi dan perusahaan. Bagian masuk dengan geser halus tanpa putaran atau pantulan, ilustrasi bergerak pelan, dan gerak berulang berhenti saat disentuh kursor. Tombol henti tetap ada untuk pengguna keyboard |
| Tirai pembuka | Masuk website seperti masuk restoran sushi: logo tergambar, lalu noren terbuka. Kurang dari 3 detik, sekali per kunjungan, bisa dilewati, dan tidak muncul untuk pengguna yang mematikan gerak |
| Proyek digeser ke samping di HP | Lima panel penuh membuat halaman HP terlalu panjang. Kartu berikutnya mengintip supaya terlihat bisa digeser |
| Logo klien abu-abu di atas footer | Permintaan pemilik: bukti kerja sama tampil tenang, dibatasi gelombang yang sama dengan pita cara kerja, tanpa ilustrasi dan animasi. Hanya logo asli, tidak ada logo karangan |
| Dua bahasa, Inggris lebih dulu | Permintaan pemilik. Bahasa Indonesia punya alamat sendiri, `/id`, supaya tetap ditemukan di Google. Pilihan pengunjung diingat |

Kontak dan lokasi ada di `lib/situs.ts`. Logo ada di `komponen/Logo.tsx`, bentuk logo dan rel di `lib/delapan.ts`, ikon tab di `app/icon.svg`.
