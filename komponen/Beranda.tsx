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
import { karya, situs, tautanPesan } from '@/lib/situs';
import { teks, type Bahasa } from '@/lib/teks';

export function Beranda({ bahasa }: { bahasa: Bahasa }) {
  const t = teks[bahasa];
  const chat = tautanPesan(t.sapaanWhatsapp, t.sapaanWhatsapp);
  return (
    <>
      <Tirai />
      <a href="#isi" className="lewati">{t.lewati}</a>
      <Kepala bahasa={bahasa} />
      <main id="atas">
      <div className="layar-awal">
        <section className="pembuka" id="isi">
          <Rel bahasa={bahasa} />
          <h1>{t.slogan}</h1>
          <div className="pembuka-bawah">
            <p>{t.pembuka.isi}</p>
            <div className="ajakan">
              <a className="tautan" href={chat} target="_blank" rel="noopener">{t.pembuka.whatsapp}<span className="sr"> {t.tabBaru}</span></a>
              <a className="tombol" href="#kontak">{t.pembuka.cerita}</a>
            </div>
          </div>
        </section>
      </div>

        <section className="omakase" aria-labelledby="judul-omakase">
          <p className="kanji" lang="ja" aria-hidden="true">お任せ</p>
          <div className="omakase-isi">
            <AdeganCerita id="dapur" bahasa={bahasa} />
            <div>
            <h2 id="judul-omakase">{t.omakase.judul}</h2>
              {t.omakase.isi.map((p) => <p key={p}>{p}</p>)}
              <p className="ucap">{t.omakase.ucap}</p>
            </div>
          </div>
        </section>

        <section className="karya" id="karya" aria-labelledby="judul-karya">
          <div className="karya-kepala">
            <h2 id="judul-karya">{t.judulKarya}</h2>
          </div>
          <div className="tumpukan">
            {karya.map((k) => (
              <article key={k.id} id={k.id}>
                <div className="karya-teks">
                  <p className="klien">{t.karya[k.id].klien}</p>
                  <h3>{t.karya[k.id].nama}</h3>
                  <p>{t.karya[k.id].kebutuhan}</p>
                  <p>{t.karya[k.id].solusi}</p>
                  <a className="tautan" href={k.tautan} target="_blank" rel="noopener">{t.bukaKarya} {t.karya[k.id].nama}<span className="sr"> {t.tabBaru}</span></a>
                </div>
                <AdeganCerita id={k.id} bahasa={bahasa} />
              </article>
            ))}
          </div>
          <Sampingan bahasa={bahasa} />
        </section>

        <section className="layanan" id="layanan" aria-labelledby="judul-layanan">
          <h2 id="judul-layanan">{t.judulLayanan}</h2>
          <ul>
            {t.layanan.map((l) => (
              <li key={l.nama}>
                <span className="cawan"><IkonMenu jenis={l.ikon} /></span>
                <h3>{l.nama}</h3>
                <div>
                  <p>{l.isi}</p>
                  <p>{t.cocokUntuk} {l.cocok}.</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="cara" id="cara-kerja" aria-labelledby="judul-cara">
          <h2 id="judul-cara">{t.judulCara}</h2>
          <svg className="ombak" viewBox="0 -60 1600 275" aria-hidden="true">
            <path pathLength={1} d="M-40 160C60 160 100 40 200 40S340 160 400 160 500 40 600 40 740 160 800 160 900 40 1000 40 1140 160 1200 160 1300 40 1400 40 1540 160 1640 160" />
            {t.langkah.map((l, i) => (
              <g key={l.nama} style={{ '--i': i } as CSSProperties}>
                <circle cx={200 + i * 400} cy="40" r="86" fill="#f2f0e6" stroke="#fff" strokeWidth="12" />
                <svg x={130 + i * 400} y="-30" width="140" height="140"><IkonMenu jenis={l.ikon} /></svg>
              </g>
            ))}
          </svg>
          <ol>
            {t.langkah.map((l) => (
              <li key={l.nama}>
                <span className="cawan"><IkonMenu jenis={l.ikon} /></span>
                <div>
                  <h3>{l.nama}</h3>
                  <p>{l.isi}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="langsung">{t.langsung} <a href={situs.portofolio} target="_blank" rel="noopener">{t.portofolio}</a></p>
        </section>

        <section className="kontak" id="kontak" aria-labelledby="judul-kontak">
          <h2 id="judul-kontak">{t.kontak.judul}</h2>
          <div className="kontak-teks">
            <p>{t.kontak.isi}</p>
            <p>WhatsApp<br /><a href={chat} target="_blank" rel="noopener">{situs.whatsappTampil}<span className="sr"> {t.tabBaru}</span></a></p>
            <p>Email<br /><a href={`mailto:${situs.email}`}>{situs.email}</a></p>
          </div>
          <Formulir bahasa={bahasa} />
        </section>

        <Pelanggan bahasa={bahasa} />
      </main>
      <footer className="kaki">
        <div>
          <Logo />
          <p>{t.softwareHouse}</p>
        </div>
        <ul>
          <li><a href={chat} target="_blank" rel="noopener">WhatsApp {situs.whatsappTampil}<span className="sr"> {t.tabBaru}</span></a></li>
          <li><a href={`mailto:${situs.email}`}>{situs.email}</a></li>
          <li><a href={situs.instagram} target="_blank" rel="noopener">Instagram @oomakode.id<span className="sr"> {t.tabBaru}</span></a></li>
          <li><a href="#atas">{t.kembaliKeAtas}</a></li>
        </ul>
      </footer>
      <Chat bahasa={bahasa} />
      <DataTerstruktur bahasa={bahasa} />
    </>
  );
}
