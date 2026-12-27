import type { ReactNode } from 'react';

type Warna = [depan: string, atas: string, samping: string];

/** Balok 3D miring: sisi depan, atas, dan kanan. */
export function Balok({ x, y, w, h, d = 40, c, r = 0 }: { x: number; y: number; w: number; h: number; d?: number; c: Warna; r?: number }) {
  const n = d * 0.6;
  return (
    <>
      <path d={`M${x} ${y + r}l${d} ${-n - r}h${w}l${-d} ${n + r}z`} fill={c[1]} />
      <path d={`M${x + w - r} ${y}l${d + r} ${-n}v${h}l${-d - r} ${n}z`} fill={c[2]} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={c[0]} />
    </>
  );
}

/** Lapisan yang bergeser mengikuti kursor. Makin besar d, makin dekat ke mata. */
export function Lapis({ d, children }: { d: number; children: ReactNode }) {
  return <g className="lapis" style={{ '--d': d } as React.CSSProperties}>{children}</g>;
}

/** Papan tebal bersudut bulat, untuk HP dan papan QR. */
export function Papan({ x, y, w, h, r, warna, sisi, tebal = 20 }: { x: number; y: number; w: number; h: number; r: number; warna: string; sisi: string; tebal?: number }) {
  return (
    <>
      {Array.from({ length: tebal / 2 }, (_, i) => <rect key={i} x={x + tebal - i * 2} y={y - (tebal - i * 2) * 0.5} width={w} height={h} rx={r} fill={sisi} />)}
      <rect x={x} y={y} width={w} height={h} rx={r} fill={warna} />
    </>
  );
}

export function Karung({ x, y, warna = '#ff6a48' }: { x: number; y: number; warna?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M84 6l16-9q6 1 6 8v32q0 6-6 9l-14 8z" fill="#cdbfa4" />
      <path d="M6 4L22-6q3-3 8-3h64q6 0 8 4L86 8z" fill="#fffdf4" />
      <rect width="90" height="52" rx="11" fill="#f6ecd6" />
      <path d="M0 18h90v17H0z" fill={warna} />
      <path d="M8 7v5M18 7v5M28 7v5M38 7v5M48 7v5M58 7v5M68 7v5M78 7v5" stroke="#cdbfa4" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export function Orang({ x, y, s = 1, baju, gelap, rambut = '#2b1420', kulit = '#c97b4a' }: { x: number; y: number; s?: number; baju: string; gelap: string; rambut?: string; kulit?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><g className="g-napas">
      <path d="M-22 0v-46h44V0H4v-28h-8V0z" fill={rambut} />
      <path d="M-30-34v-34q0-28 30-28t30 28v34z" fill={baju} />
      <path d="M8-95q22 4 22 27v34H14z" fill={gelap} />
      <path d="M-8-104h16v14q-8 7-16 0z" fill={kulit} />
      <circle cy="-118" r="22" fill={kulit} />
      <path d="M-23-114q-4-30 23-30t23 30q-10-12-23-12t-23 12z" fill={rambut} />
    </g></g>
  );
}
