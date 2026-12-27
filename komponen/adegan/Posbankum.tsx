import { Balok, Lapis, Orang, Papan } from './Bentuk';

function Rumah({ x, y, s = 1, d, a }: { x: number; y: number; s?: number; d: [string, string]; a: [string, string] }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M80-56l38-22v56L80 0z" fill={d[1]} />
      <path d="M0 0v-56l40-38 40 38V0z" fill={d[0]} />
      <path d="M40-106l40-24 50 48-40 24z" fill={a[1]} />
      <path d="M-10-58l50-48 50 48-9 9-41-40-41 40z" fill={a[0]} />
      <path d="M30 0v-30h20V0z" fill={a[1]} />
      <circle cx="40" cy="-56" r="8" fill={a[1]} />
      <path d="M92-44l14-8v20l-14 8z" fill="#ffe28a" />
    </g>
  );
}

function Pin({ x, y, s = 1, jeda = 0, utama = false }: { x: number; y: number; s?: number; jeda?: number; utama?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy="2" rx="16" ry="6" fill="#10281f" opacity="0.35" />
      <g className="g-apung" style={{ animationDelay: `${jeda}s` }}>
        <path d="M0 0C-9-22-28-34-28-56a28 28 0 1 1 56 0C28-34 9-22 0 0z" fill={utama ? '#ff4b2b' : '#2c6a4f'} />
        <path d="M0 0c9-22 28-34 28-56a28 28 0 0 0-28-28c30 22 14 50 0 84z" fill={utama ? '#c92a12' : '#1d4536'} />
        <circle cy="-56" r="11" fill="#fff8e1" />
      </g>
    </g>
  );
}

export function Posbankum() {
  return (
    <>
      <path fill="#ffc43d" d="M-40-40h1080v800H-40z" />
      <Lapis d={3}>
        <circle cx="720" cy="170" r="150" fill="#ffdb80" />
        <circle cx="720" cy="170" r="96" fill="#fff0c2" />
      </Lapis>
      <Lapis d={5}>
        <g className="g-geser"><path d="M120 150a34 34 0 0 1 62-22 44 44 0 0 1 82 14 28 28 0 0 1 4 56H124a26 26 0 0 1-4-48z" fill="#fff8e1" /></g>
        <g className="g-geser" style={{ animationDelay: '-4s' }}><path d="M860 96a22 22 0 0 1 40-14 30 30 0 0 1 54 10 19 19 0 0 1 2 38h-94a17 17 0 0 1-2-34z" fill="#fff8e1" /></g>
      </Lapis>
      <Lapis d={8}>
        <path d="M-40 380q120-150 280-90 130-130 300-20 160-100 280 0 120-40 260 50v460H-40z" fill="#ff9a7f" />
        <path d="M240 290q40 60 20 130h-300v-40q120-150 280-90zM540 270q70 50 60 150h240q0-90-20-150-120-100-280 0z" fill="#ff7a58" />
      </Lapis>
      <Lapis d={13}>
        <path d="M-40 440q200-110 420-20 220-110 700-10v400H-40z" fill="#b5d167" />
        <path d="M380 420q90 40 120 110l580 60V410q-480-100-700 10z" fill="#9fc04f" />
        <Rumah x={70} y={430} s={0.8} d={['#fff3d1', '#e8c98f']} a={['#ff6a48', '#d13f20']} />
        <Pin x={118} y={345} s={0.7} jeda={-0.6} />
        <Rumah x={790} y={432} s={0.75} d={['#ffe0d6', '#f29a8a']} a={['#2c6a4f', '#1d4536']} />
        <Pin x={836} y={352} s={0.7} jeda={-1.7} />
      </Lapis>
      <Lapis d={18}>
        <path d="M600 440q-120 40-60 110t-130 210h210q90-110 40-190t30-130z" fill="#5fb3a8" />
        <path d="M600 440q-120 40-60 110t-130 210h50q150-130 120-210t60-110z" fill="#8fcfc4" />
        <path className="g-arus" d="M612 520q34 60-20 130M560 600q14 40-24 90" fill="none" stroke="#e3f4ef" strokeWidth="7" strokeLinecap="round" />
        <g fill="#2c6a4f"><path d="M330 470l34-90 34 90zM336 430l28-80 28 80z" /><path d="M930 520l34-100 34 100zM936 470l28-86 28 86z" /></g>
        <g fill="#1d4536"><path d="M364 350l34 120h-34zM964 384l34 136h-34z" /><path d="M358 470h12v26h-12zM958 520h12v26h-12z" fill="#7a3b12" /></g>
      </Lapis>
      <Lapis d={24}>
        <path d="M-40 560q190-70 430 20 110 40 90 180H-40zM610 760q-20-150 130-180 180-40 340 10v170z" fill="#3f8f68" />
        <path className="g-rute" d="M236 660C330 610 380 640 470 626S560 560 700 604" fill="none" stroke="#fff8e1" strokeWidth="11" strokeLinecap="round" strokeDasharray="4 26" />
        <Balok x={690} y={470} w={190} h={120} d={62} c={['#fff3d1', '#ffe28a', '#e8c98f']} />
        <path d="M670 474l112-86 112 86z" fill="#ff6a48" />
        <path d="M782 388l64-38 112 86-64 38z" fill="#d13f20" />
        <path d="M708 482h16v108h-16zM742 482h16v108h-16zM812 482h16v108h-16zM846 482h16v108h-16z" fill="#e8c98f" />
        <path d="M766 590v-66q0-16 19-16t19 16v66z" fill="#1d4536" />
        <g stroke="#fff8e1" strokeWidth="5" fill="none" strokeLinecap="round"><path d="M782 414v40M766 454h32M758 424h48" /><path d="M750 440q8 10 16 0zM798 440q8 10 16 0z" fill="#fff8e1" /></g>
        <path d="M676 590h222v14H676z" fill="#c9a15a" />
        <Pin x={786} y={372} s={1.35} utama />
      </Lapis>
      <Lapis d={34}>
        <Orang x={196} y={676} s={1.05} baju="#ff6a48" gelap="#d13f20" />
        <g transform="rotate(-7 330 560)">
          <Papan x={300} y={460} w={122} h={216} r={22} warna="#10281f" sisi="#06110c" />
          <rect x="310" y="472" width="102" height="192" rx="13" fill="#e6f0c4" />
          <path d="M310 580q40-34 102-10v80q0 14-13 14h-76q-13 0-13-14z" fill="#b5d167" />
          <path d="M370 472q-34 60 10 96t-16 96h26q36-60 4-100t4-92z" fill="#8fcfc4" />
          <path className="g-rute" d="M334 634q10-50 44-62" fill="none" stroke="#10281f" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 13" />
          <circle cx="334" cy="634" r="9" fill="#10281f" />
          <circle className="g-denyut" cx="334" cy="634" r="9" fill="none" stroke="#10281f" strokeWidth="4" />
          <path d="M382 570c-5-12-16-18-16-31a16 16 0 1 1 32 0c0 13-11 19-16 31z" fill="#ff4b2b" />
          <circle cx="382" cy="539" r="6" fill="#fff8e1" />
        </g>
      </Lapis>
      <Lapis d={48}>
        <path d="M-60 760V640q40-40 70-10 10-50 60-34 40 14 30 60 40-14 60 20 16 34-10 84zM880 760q-6-60 40-66 6-50 56-46 30-30 84-6v118z" fill="#1d4536" />
        <path d="M30 690q20-30 0-60M940 720q20-30 10-60" stroke="#3f8f68" strokeWidth="8" fill="none" strokeLinecap="round" />
      </Lapis>
    </>
  );
}
