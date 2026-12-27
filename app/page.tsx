import type { CSSProperties } from 'react';
import { AdeganCerita } from '@/komponen/adegan';
import { DataTerstruktur } from '@/komponen/DataTerstruktur';
import { Chat } from '@/komponen/Chat';
import { Formulir } from '@/komponen/Formulir';
import { IkonMenu } from '@/komponen/IkonMenu';
import { Kepala } from '@/komponen/Kepala';
import { Logo } from '@/komponen/Logo';
import { Pelanggan } from '@/komponen/Pelanggan';
import { Rel } from '@/komponen/Rel';
import { Sampingan } from '@/komponen/Sampingan';
import { Tirai } from '@/komponen/Tirai';
import { karya, langkah, layanan, situs, tautanPesan } from '@/lib/situs';

const chat = tautanPesan('Halo Oomakode, saya mau konsultasi.');

export default function Beranda() {
  return (
    <>
      <Tirai />
      <a href="#isi" className="lewati">Lewati ke isi</a>
      <Kepala />
      <main id="atas">
      <div className="layar-awal">
        <section className="pembuka" id="isi">
          <Rel />
          <h1>Serahkan pada ahlinya.</h1>
          <div className="pembuka-bawah">
            <p>Ceritakan masalah di usaha atau instansi Anda. Oomakode, software house di Batam, merancang dan membangun website, sistem, atau aplikasinya sampai siap dipakai.</p>
            <div className="ajakan">
              <a className="tautan" href={chat} target="_blank" rel="noopener">Chat WhatsApp<span className="sr"> (tab baru)</span></a>
              <a className="tombol" href="#kontak">Ceritakan kebutuhan Anda</a>
            </div>
          </div>
        </section>
      </div>

        <section className="omakase" aria-labelledby="judul-omakase">
          <p className="kanji" lang="ja" aria-hidden="true">お任せ</p>
          <div className="omakase-isi">
            <AdeganCerita id="dapur" />
            <div>
            <h2 id="judul-omakase">Omakase artinya “saya serahkan kepada Anda”.</h2>
              <p>Di restoran sushi, tamu yang memesan omakase tidak memilih menu. Koki yang menentukan, karena ia paling mengenal bahannya.</p>
              <p>Kami bekerja dengan cara yang sama. Anda paling mengenal usaha Anda, jadi cukup ceritakan masalahnya. Urusan teknologi, desain, dan server kami yang tentukan, lalu kami jelaskan alasannya.</p>
              <p className="ucap">Oomakode dibaca o-ma-ko-de.</p>
            </div>
          </div>
        </section>

        <section className="karya" id="karya" aria-labelledby="judul-karya">
          <div className="karya-kepala">
            <h2 id="judul-karya">Yang sudah disajikan</h2>
          </div>
          <div className="tumpukan">
            {karya.map((k) => (
              <article key={k.id} id={k.id}>
                <div className="karya-teks">
                  <p className="klien">{k.klien}</p>
                  <h3>{k.nama}</h3>
                  <p>{k.kebutuhan}</p>
                  <p>{k.solusi}</p>
                  <a className="tautan" href={k.tautan} target="_blank" rel="noopener">Buka {k.nama}<span className="sr"> (tab baru)</span></a>
                </div>
                <AdeganCerita id={k.id} />
              </article>
            ))}
          </div>
          <Sampingan />
        </section>

        <section className="layanan" id="layanan" aria-labelledby="judul-layanan">
          <h2 id="judul-layanan">Menu layanan</h2>
          <ul>
            {layanan.map((l) => (
              <li key={l.nama}>
                <span className="cawan"><IkonMenu jenis={l.nama} /></span>
                <h3>{l.nama}</h3>
                <div>
                  <p>{l.isi}</p>
                  <p>Cocok untuk: {l.cocok.charAt(0).toLowerCase() + l.cocok.slice(1)}.</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="cara" id="cara-kerja" aria-labelledby="judul-cara">
          <h2 id="judul-cara">Dari cerita sampai tersaji</h2>
          <svg className="ombak" viewBox="0 -60 1600 275" aria-hidden="true">
            <path pathLength={1} d="M-40 160C60 160 100 40 200 40S340 160 400 160 500 40 600 40 740 160 800 160 900 40 1000 40 1140 160 1200 160 1300 40 1400 40 1540 160 1640 160" />
            {langkah.map((l, i) => (
              <g key={l.nama} style={{ '--i': i } as CSSProperties}>
                <circle cx={200 + i * 400} cy="40" r="86" fill="#f2f0e6" stroke="#fff" strokeWidth="12" />
                <svg x={130 + i * 400} y="-30" width="140" height="140"><IkonMenu jenis={l.nama} /></svg>
              </g>
            ))}
          </svg>
          <ol>
            {langkah.map((l) => (
              <li key={l.nama}>
                <span className="cawan"><IkonMenu jenis={l.nama} /></span>
                <div>
                  <h3>{l.nama}</h3>
                  <p>{l.isi}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="langsung">Oomakode dikerjakan langsung oleh pendirinya, dari desain sampai server. Orang yang mendengar cerita Anda adalah orang yang membangunnya. <a href={situs.portofolio} target="_blank" rel="noopener">Lihat portofolio pendiri</a></p>
        </section>

        <section className="kontak" id="kontak" aria-labelledby="judul-kontak">
          <h2 id="judul-kontak">Apa yang sedang merepotkan Anda?</h2>
          <div className="kontak-teks">
            <p>Tulis seperti bercerita ke teman. Tidak perlu istilah teknis.</p>
            <p>WhatsApp<br /><a href={chat} target="_blank" rel="noopener">{situs.whatsappTampil}<span className="sr"> (tab baru)</span></a></p>
            <p>Email<br /><a href={`mailto:${situs.email}`}>{situs.email}</a></p>
          </div>
          <Formulir />
        </section>

        <Pelanggan />
      </main>
      <footer className="kaki">
        <div>
          <Logo />
          <p>Software house di {situs.lokasi}</p>
        </div>
        <ul>
          <li><a href={chat} target="_blank" rel="noopener">WhatsApp {situs.whatsappTampil}<span className="sr"> (tab baru)</span></a></li>
          <li><a href={`mailto:${situs.email}`}>{situs.email}</a></li>
          <li><a href={situs.instagram} target="_blank" rel="noopener">Instagram @oomakode.id<span className="sr"> (tab baru)</span></a></li>
          <li><a href="#atas">Kembali ke atas</a></li>
        </ul>
      </footer>
      <Chat />
      <DataTerstruktur />
    </>
  );
}
