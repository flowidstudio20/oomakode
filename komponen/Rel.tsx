'use client';

import { useEffect, useRef } from 'react';
import { JALUR, KOTAK, LEBAR, PANJANG, SILANG, titik } from '@/lib/delapan';
import { piring } from '@/lib/situs';
import { teks, type Bahasa } from '@/lib/teks';
import { TombolGerak, useDiam } from './Gerak';
import { Sushi } from './Sushi';

const JARAK = PANJANG / piring.length;
const KECEPATAN = 95;

function letak(s: number) {
  const [x, y] = titik(s);
  const p = ((s % PANJANG) + PANJANG) % PANJANG;
  return {
    transform: `translate(${(((x + 15) / LEBAR) * 100).toFixed(3)}cqi, ${(((y + 25) / LEBAR) * 100).toFixed(3)}cqi) translate(-50%, -50%)`,
    // Piring di garis bawah harus lewat di kolong persilangan.
    zIndex: Math.abs(p - SILANG) < 230 ? 1 : 3,
  };
}

export function Rel({ bahasa }: { bahasa: Bahasa }) {
  const diam = useDiam();
  const wadah = useRef<HTMLDivElement>(null);
  const jalanRef = useRef(true);
  jalanRef.current = !diam;
  const tahan = useRef(false);

  useEffect(() => {
    const el = wadah.current!;
    const isi = [...el.querySelectorAll<HTMLElement>('.piring')];
    let geser = 0;
    let laju = 0;
    const [alurBawah, alurAtas] = el.querySelectorAll<SVGPathElement>('.alur');
    let dorong = 0;
    let lalu = 0;
    let gulir = scrollY;
    let id = 0;

    const langkah = (kini: number) => {
      const dt = Math.min((kini - lalu) / 1000, 0.05);
      lalu = kini;
      const bebas = jalanRef.current && !tahan.current;
      dorong = Math.min(dorong + Math.abs(scrollY - gulir) * 0.8, 220) * Math.exp(-3 * dt);
      gulir = scrollY;
      laju += ((bebas ? KECEPATAN + dorong : 0) - laju) * Math.min(1, dt * 7);
      if (laju > 0.5) {
        geser += laju * dt;
        isi.forEach((p, i) => {
          Object.assign(p.style, letak(geser + i * JARAK));
        });
        alurBawah.style.strokeDashoffset = String(-geser % 18);
        alurAtas.style.strokeDashoffset = String(-(geser + 151.1) % 18);
      }
      id = requestAnimationFrame(langkah);
    };
    const amati = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id);
      if (!e.isIntersecting) return;
      lalu = performance.now();
      id = requestAnimationFrame(langkah);
    });
    amati.observe(el);
    return () => { cancelAnimationFrame(id); amati.disconnect(); };
  }, []);

  return (
    <div className="rel-luar">
      <div ref={wadah} className="rel" onPointerEnter={() => { tahan.current = true; }} onPointerLeave={() => { tahan.current = false; }}>
        <svg viewBox={KOTAK} className="rel-bawah" aria-hidden="true">
          <path d={JALUR} className="lintasan" />
          <path d={JALUR} className="alur" />
        </svg>
        <svg viewBox={KOTAK} className="rel-atas" aria-hidden="true">
          <path d="M477 325.6L723 154.4" className="celah" />
          <path d="M476 326.3L724 153.7" className="lintasan" />
          <path d="M476 326.3L724 153.7" className="alur" />
        </svg>
        {piring.map((p, i) => p.id && p.ikon ? (
          <a key={i} href={`#${p.id}`} className="piring" style={letak(i * JARAK)}
            onFocus={(e) => { tahan.current = e.currentTarget.matches(':focus-visible'); }} onBlur={() => { tahan.current = false; }}>
            <span className="isi-piring"><Sushi jenis={p.ikon} /></span>
            <span className="nama-piring">{teks[bahasa].karya[p.id].nama}</span>
          </a>
        ) : (
          <span key={i} className="piring" style={letak(i * JARAK)} aria-hidden="true">
            <span className="isi-piring"><Sushi jenis={p.sushi ?? 'maki'} /></span>
          </span>
        ))}
      </div>
      <TombolGerak bahasa={bahasa} />
    </div>
  );
}
