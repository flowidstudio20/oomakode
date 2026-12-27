'use client';

import { useEffect, useSyncExternalStore, type RefObject } from 'react';
import { teks, type Bahasa } from '@/lib/teks';

let pilihan: boolean | null = null;
const pendengar = new Set<() => void>();

const diamSekarang = () => pilihan ?? matchMedia('(prefers-reduced-motion: reduce)').matches;

function langganan(fn: () => void) {
  pendengar.add(fn);
  return () => { pendengar.delete(fn); };
}

export function useDiam() {
  return useSyncExternalStore(langganan, diamSekarang, () => false);
}

/** Memberi kelas "hidup" sekali saat elemen pertama terlihat. Kelas "siap" menahannya di posisi awal, jadi tanpa JavaScript isinya tetap tampil. */
export function useMuncul(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current!;
    el.classList.add('siap');
    const amati = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add('hidup');
      amati.disconnect();
    }, { rootMargin: '0px 0px -20% 0px' });
    amati.observe(el);
    return () => amati.disconnect();
  }, [ref]);
}

/** Untuk pengguna keyboard, yang tidak bisa menghentikan gerakan dengan menyentuhnya. Baru terlihat saat mendapat fokus. */
export function TombolGerak({ bahasa }: { bahasa: Bahasa }) {
  const diam = useDiam();

  function ganti() {
    pilihan = !diam;
    document.documentElement.toggleAttribute('data-diam', pilihan);
    pendengar.forEach((fn) => fn());
  }

  return <button type="button" className="jeda" onClick={ganti}>{diam ? teks[bahasa].gerak.jalan : teks[bahasa].gerak.henti}</button>;
}
