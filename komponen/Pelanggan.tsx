import { pelanggan } from '@/lib/situs';
import { teks, type Bahasa } from '@/lib/teks';

const GELOMBANG = 'M0 0V50C100 50 100 90 200 90S300 50 400 50 500 90 600 90 700 50 800 50 900 90 1000 90 1100 50 1200 50 1300 90 1400 90 1500 50 1600 50V0z';

function Gelombang({ letak }: { letak: 'atas' | 'bawah' }) {
  return <svg className={`gelombang gelombang-${letak}`} viewBox="0 0 1600 100" preserveAspectRatio="none" aria-hidden="true"><path d={GELOMBANG} /></svg>;
}

export function Pelanggan({ bahasa }: { bahasa: Bahasa }) {
  return (
    <section className="pelanggan" aria-labelledby="judul-pelanggan">
      <Gelombang letak="atas" />
      <h2 id="judul-pelanggan">{teks[bahasa].judulPelanggan}</h2>
      <ul>
        {pelanggan.map((p) => {
          const nama = typeof p.nama === 'string' ? p.nama : p.nama[bahasa];
          return (
          <li key={nama}>
            {p.logo && <img src={p.logo.src} alt="" width={p.logo.lebar} height={p.logo.tinggi} loading="lazy" />}
            <span>{nama}</span>
          </li>
          );
        })}
      </ul>
      <Gelombang letak="bawah" />
    </section>
  );
}
