import { Balok, Lapis } from './Bentuk';

const MAP: [string, string][] = [['#ffb400', '#fff3d1'], ['#ff6a48', '#fff3d1'], ['#fff3d1', '#ff6a48'], ['#8db344', '#ffe0d6'], ['#b5d167', '#fff3d1'], ['#ffb400', '#5c1a0e'], ['#2c6a4f', '#fff3d1'], ['#ff6a48', '#ffd65c'], ['#fff3d1', '#8db344'], ['#b5d167', '#ffd65c'], ['#8db344', '#fff3d1'], ['#ffb400', '#fff3d1'], ['#2c6a4f', '#ffd65c']];

function Berkas({ i, x, y }: { i: number; x: number; y: number }) {
  const [a, b] = MAP[i];
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M46-120l14-8v120L46 0z" fill="#43120a" opacity="0.55" />
      <rect y="-120" width="46" height="120" rx="5" fill={a} />
      <rect x="9" y="-102" width="28" height="38" rx="4" fill={b} />
      <circle cx="23" cy="-24" r="9" fill="#43120a" />
    </g>
  );
}

export function Arsip() {
  return (
    <>
      <path fill="#e25a38" d="M-40-40h1080v800H-40z" />
      <Lapis d={5}>
        <path d="M-40-40h560v600H-40z" fill="#7a2412" />
        {[0, 1, 2].map((r) => (
          <g key={r} transform={`translate(0 ${r * 168})`}>
            {MAP.slice(r === 0 ? 0 : r === 1 ? 5 : 9, r === 0 ? 5 : r === 1 ? 9 : 13).map((_, i) => <Berkas key={i} i={(r === 0 ? 0 : r === 1 ? 5 : 9) + i} x={34 + i * 66} y={158} />)}
            <path d="M-40 158h540l20-12v18l-20 14H-40z" fill="#f29a8a" />
            <path d="M-40 158h540v20H-40z" fill="#ffc2b5" />
          </g>
        ))}
        <g transform="translate(322 326) rotate(-14)"><path d="M40-104l12-6V-6L40 0z" fill="#43120a" opacity="0.55" /><rect y="-104" width="40" height="104" rx="4" fill="#ffe0d6" /><path d="M0-84h40v12H0zM0-28h40v12H0z" fill="#ff6a48" /></g>
        <g transform="translate(434 146)"><path d="M-34 0h68v12h-68z" fill="#ffb400" /><path d="M-4-60h8V0h-8z" fill="#c97a00" /><circle cy="-60" r="34" fill="#6fae8a" /><path d="M-30-74q20-20 34-6t-6 24-10 24-18-42zM10-40q14-14 22-6-6 14-16 16z" fill="#b5d167" /></g>
        <path d="M500-40h26v600h-26z" fill="#ffc2b5" /><path d="M526-40l16 0v600h-16z" fill="#b23a1e" />
      </Lapis>
      <Lapis d={8}>
        <path d="M640 40h300v270H640z" fill="#b23a1e" transform="translate(12 12)" />
        <path d="M630 34h300v270H630z" fill="#fff3d1" /><path d="M648 52h264v234H648z" fill="#ffe9b0" />
        <path d="M648 240q60-40 130-10t134-16v72H648z" fill="#b5d167" />
        <path d="M704 236V170h152v66z" fill="#fff8e1" /><path d="M692 172l88-50 88 50z" fill="#ff6a48" />
        <path d="M716 178h12v56h-12zM746 178h12v56h-12zM802 178h12v56h-12zM832 178h12v56h-12z" fill="#e8c98f" /><path d="M768 236v-40h24v40z" fill="#7a2412" />
        <path d="M780 122V84" stroke="#7a2412" strokeWidth="5" /><g className="g-kibar"><path d="M782 84h36v11h-36z" fill="#ff2d2d" /><path d="M782 95h36v11h-36z" fill="#fff" /></g>
        <path d="M774 52h12v234h-12zM648 160h264v10H648z" fill="#fff3d1" opacity="0" />
        <path d="M616 304h328v18H616z" fill="#ffd65c" />
      </Lapis>
      <Lapis d={14}>
        <path d="M-40 540h1080v220H-40z" fill="#5c1a0e" />
      </Lapis>
      <Lapis d={20}>
        <path d="M-40 560l70-50h940l70 50z" fill="#6fae8a" />
        <path d="M-40 560h1080v200H-40z" fill="#1d4536" />
        <path d="M-40 560h1080v26H-40z" fill="#2c6a4f" />
        <path d="M80 620h250v100H80zM670 620h250v100H670z" fill="#143327" /><circle cx="205" cy="668" r="11" fill="#ffd65c" /><circle cx="795" cy="668" r="11" fill="#ffd65c" />
      </Lapis>
      <Lapis d={27}>
        <ellipse cx="160" cy="536" rx="92" ry="14" fill="#143327" opacity="0.6" />
        <path d="M104 530q0-22 56-22t56 22v8H104z" fill="#ffb400" /><path d="M170 509q46 3 46 21v8h-34z" fill="#c97a00" />
        <path d="M153 300h14v214h-14z" fill="#ffb400" /><path d="M160 300h7v214h-7z" fill="#c97a00" /><circle cx="160" cy="294" r="14" fill="#ffd65c" />
        <g className="g-timbang">
          <path d="M54 312h212v11H54z" fill="#ffd65c" />
          <path d="M60 320l-34 96h68zM260 320l-34 96h68z" fill="none" stroke="#fff3d1" strokeWidth="4" />
          <path d="M20 416h80q-6 32-40 32t-40-32zM220 416h80q-6 32-40 32t-40-32z" fill="#ffb400" /><path d="M64 416h36q-6 32-40 32 18-10 4-32zM264 416h36q-6 32-40 32 18-10 4-32z" fill="#c97a00" />
        </g>
      </Lapis>
      <Lapis d={34}>
        <ellipse cx="520" cy="566" rx="250" ry="22" fill="#143327" opacity="0.6" />
        <path d="M282 552l40-172q96-34 190 14 94-48 206-14l42 172q-130-30-248 16-104-46-230-16z" fill="#5c1a0e" />
        <path d="M296 536l38-158q96-28 180 14v158q-100-40-218-14z" fill="#fff8e1" />
        <path d="M514 392q96-42 192-14l40 158q-130-26-232 14z" fill="#f3e2bd" />
        <g fill="none" strokeWidth="9" strokeLinecap="round">
          <path d="M362 408q62-12 124 10" stroke="#ff6a48" strokeWidth="13" />
          <path d="M354 440q66-12 134 8M348 470q70-14 140 8M340 500q74-14 148 10" stroke="#d7c49a" />
          <path d="M544 418q70-24 134-12M544 448q74-24 142-12M544 478q78-24 150-12M544 508q80-24 158-12" stroke="#cdb685" />
        </g>
        <g className="g-periksa">
          <path d="M640 486l72 74" stroke="#10281f" strokeWidth="26" strokeLinecap="round" /><path d="M646 498l62 64" stroke="#8db344" strokeWidth="12" strokeLinecap="round" />
          <circle cx="596" cy="438" r="68" fill="#fffdf4" /><path d="M556 424q40-12 80-4M552 454q44-12 88-4" stroke="#ff6a48" strokeWidth="15" strokeLinecap="round" fill="none" />
          <circle cx="596" cy="438" r="68" fill="none" stroke="#10281f" strokeWidth="16" /><path d="M548 420a52 52 0 0 1 36-32" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" />
        </g>
      </Lapis>
      <Lapis d={40}>
        <Balok x={792} y={508} w={160} h={34} d={30} c={['#b5d167', '#fff3d1', '#5f8a2b']} /><Balok x={806} y={474} w={140} h={34} d={28} c={['#ff6a48', '#ff9a7f', '#c92a12']} /><Balok x={800} y={440} w={146} h={34} d={28} c={['#ffb400', '#ffd65c', '#c97a00']} />
        <path d="M816 516h60M824 482h50M818 448h54" stroke="#fff8e1" strokeWidth="7" strokeLinecap="round" />
        <g className="g-ketuk"><path d="M846 402l110-34" stroke="#8a4a16" strokeWidth="15" strokeLinecap="round" /><g transform="rotate(-17 850 398)"><rect x="826" y="362" width="46" height="72" rx="8" fill="#b86a2b" /><path d="M824 374h50v10h-50zM824 412h50v10h-50z" fill="#ffd65c" /></g></g>
      </Lapis>
      <Lapis d={50}>
        <path d="M40 760l18-70 150-20 14 90z" fill="#fff8e1" /><path d="M76 706l106-14M80 728l100-12" stroke="#d7c49a" strokeWidth="8" strokeLinecap="round" />
        <path d="M250 738l130-38 8 18-128 40z" fill="#ffb400" /><path d="M380 700l28 2-20 16z" fill="#10281f" />
      </Lapis>
    </>
  );
}
