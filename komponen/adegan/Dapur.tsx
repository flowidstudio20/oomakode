import { LOGO } from '@/lib/delapan';
import { Balok, Lapis, Papan } from './Bentuk';

function Lambang({ x, y, s, warna }: { x: number; y: number; s: number; warna: string }) {
  return <path d={LOGO} transform={`translate(${x} ${y}) scale(${s}) translate(84 240)`} fill="none" stroke={warna} strokeWidth="130" />;
}

function Piring({ x, y, rx = 100 }: { x: number; y: number; rx?: number }) {
  return (
    <>
      <ellipse cx={x} cy={y + 16} rx={rx * 0.95} ry={rx * 0.2} fill="#a87b45" opacity="0.5" />
      <ellipse cx={x} cy={y + 7} rx={rx} ry={rx * 0.23} fill="#cdbfa4" /><ellipse cx={x} cy={y} rx={rx} ry={rx * 0.23} fill="#fffdf4" />
      <ellipse cx={x} cy={y} rx={rx * 0.76} ry={rx * 0.15} fill="#e4e1d2" />
    </>
  );
}

function Nasi({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <>
      <rect x={x + 10} y={y - 6} width={w} height="42" rx="20" fill="#d9ccb0" /><rect x={x} y={y} width={w} height="42" rx="20" fill="#fffdf4" />
      <path d={`M${x + 18} ${y + 26}h9M${x + 40} ${y + 32}h9M${x + w - 36} ${y + 28}h9`} stroke="#d9ccb0" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

export function Dapur() {
  return (
    <>
      <path fill="#ffcb52" d="M-40-40h1080v800H-40z" />
      <Lapis d={5}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${i * 124 - 20}-40h62v600h-62z`} fill="#ffc132" />)}
        <Balok x={50} y={306} w={230} h={16} d={30} c={['#c9804a', '#e0a870', '#8a4a16']} /><Balok x={730} y={306} w={220} h={16} d={30} c={['#c9804a', '#e0a870', '#8a4a16']} />
        <path d="M72 262h70q0 42-35 42t-35-42z" fill="#ff6a48" /><path d="M112 262h30q0 42-35 42 14-14 5-42z" fill="#d13f20" /><path d="M66 254h82v10H66z" fill="#ffe0d6" />
        <path d="M176 246h62v58h-62z" fill="#2c6a4f" /><path d="M214 246h24v58h-24z" fill="#1d4536" /><path d="M188 246q0-22 19-22t19 22z" fill="#b5d167" />
        <path d="M756 220h44v84h-44z" fill="#10281f" /><path d="M764 204h28v18h-28z" fill="#ff6a48" /><path d="M764 246h28v34h-28z" fill="#f2f0e6" />
      </Lapis>
      <Lapis d={11}>
        <path d="M-40 26h1080v14H-40z" fill="#8a4a16" />
        {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M${40 + i * 188} 34h180v126q-90 20-180 0z`} fill="#1d4536" /><path d={`M${190 + i * 188} 34h30v126l-30 6z`} fill="#143327" /><Lambang x={72 + i * 188} y={68} s={0.09} warna="#f2f0e6" /></g>)}
      </Lapis>
      <Lapis d={18}>
        <path d="M322 560V430q0-88 90-100h176q90 12 90 100v130z" fill="#fffdf4" /><path d="M560 330h28q90 12 90 100v130h-84z" fill="#e4d6b8" />
        <path d="M452 330l48 92 48-92z" fill="#c97b4a" /><path d="M434 330l66 124 66-124-22-6-44 84-44-84z" fill="#1d4536" />
        <path d="M470 280h60v50q-30 26-60 0z" fill="#b0683a" />
        <circle cx="500" cy="236" r="68" fill="#c97b4a" /><path d="M500 168a68 68 0 0 1 22 132q38-60-22-132z" fill="#b0683a" />
        <path d="M430 232q-8-80 70-80t70 80q-16-30-70-30t-70 30z" fill="#2a1a14" /><path d="M430 204q70-26 140 0v24q-70-26-140 0z" fill="#ff6a48" /><path d="M568 206l34-14-4 22 14 18-42-6z" fill="#d13f20" />
        <path d="M466 246q8 9 16 0M518 246q8 9 16 0" stroke="#2a1a14" strokeWidth="6" strokeLinecap="round" fill="none" /><path d="M480 270q20 17 40 0" stroke="#2a1a14" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M356 500h288v70H356z" fill="#1d4536" />
      </Lapis>
      <Lapis d={22}>
        <g className="g-timbang"><path d="M880 30v96" stroke="#10281f" strokeWidth="5" /><path d="M844 122h72v14h-72zM844 270h72v14h-72z" fill="#10281f" /><path d="M836 134h88q36 70 0 138h-88q-36-68 0-138z" fill="#ff6a48" /><path d="M890 134h34q36 70 0 138h-34q30-68 0-138z" fill="#d13f20" /><path d="M822 168h116M816 204h128M822 240h116" stroke="#b8321a" strokeWidth="4" /><Lambang x={836} y={184} s={0.073} warna="#f2f0e6" /></g>
      </Lapis>
      <Lapis d={28}>
        <path d="M-40 566l80-56h940l80 56z" fill="#f2dcb4" /><path d="M-40 566h1100v26H-40z" fill="#e0a870" /><path d="M-40 592h1100v170H-40z" fill="#c9804a" />
        <path d="M-40 640h1100M-40 694h1100" stroke="#b56d3a" strokeWidth="7" />
      </Lapis>
      <Lapis d={33}>
        <Piring x={800} y={540} rx={92} /><Nasi x={744} y={492} w={108} />
        <g transform="rotate(-4 798 470)"><Papan x={738} y={440} w={122} h={62} r={14} warna="#10281f" sisi="#06110c" tebal={10} /><rect x="748" y="448" width="102" height="46" rx="8" fill="#e6f0c4" /><path d="M748 480q40-20 102-6v12q0 8-8 8h-86q-8 0-8-8z" fill="#b5d167" /><path d="M800 486c-5-12-14-15-14-26a14 14 0 1 1 28 0c0 11-9 14-14 26z" fill="#ff4b2b" /></g>
        <Piring x={214} y={546} rx={84} /><circle cx="184" cy="514" r="29" fill="#10281f" /><circle cx="184" cy="514" r="21" fill="#fffdf4" /><circle cx="184" cy="514" r="9" fill="#ff6a48" /><circle cx="246" cy="516" r="29" fill="#10281f" /><circle cx="246" cy="516" r="21" fill="#fffdf4" /><circle cx="246" cy="516" r="9" fill="#b5d167" />
      </Lapis>
      <Lapis d={38}>
        <g className="g-saji">
          <path d="M346 400q-60 80 44 120" stroke="#fffdf4" strokeWidth="62" strokeLinecap="round" fill="none" /><path d="M654 400q60 80-44 120" stroke="#e4d6b8" strokeWidth="62" strokeLinecap="round" fill="none" />
          <circle cx="398" cy="526" r="30" fill="#c97b4a" /><circle cx="602" cy="526" r="30" fill="#b0683a" />
          <Piring x={500} y={530} rx={140} />
          <Nasi x={414} y={470} w={172} />
          <Papan x={404} y={372} w={192} h={114} r={16} warna="#ff6a48" sisi="#d13f20" tebal={16} />
          <circle cx="422" cy="386" r="5" fill="#fffdf4" /><circle cx="437" cy="386" r="5" fill="#ffdb80" /><path d="M414 398h172v68q0 10-10 10H424q-10 0-10-10z" fill="#fffdf4" />
          <path d="M428 412h66v50h-66z" fill="#ffdb80" /><circle cx="446" cy="428" r="7" fill="#fffdf4" /><path d="M428 462l22-24 14 12 12-10 18 22z" fill="#8db344" /><path d="M508 418h62M508 434h44" stroke="#cdbfa4" strokeWidth="7" strokeLinecap="round" /><path d="M508 448h42v14h-42z" fill="#ff6a48" />
        </g>
      </Lapis>
      <Lapis d={50}>
        <path d="M60 760V690q0-62 74-66 74 4 74 66v70z" fill="#2c6a4f" /><path d="M150 626q58 10 58 64v70h-46z" fill="#1d4536" /><circle cx="134" cy="590" r="50" fill="#2a1a14" /><circle cx="134" cy="540" r="18" fill="#2a1a14" />
        <g transform="translate(-78 -78)"><g className="g-cerita"><path d="M204 470q0-24 24-24h124q24 0 24 24v44q0 24-24 24H250l-36 28 6-32q-16-4-16-20z" fill="#ff6a48" /><circle cx="256" cy="492" r="9" fill="#fffdf4" /><circle cx="290" cy="492" r="9" fill="#fffdf4" /><circle cx="324" cy="492" r="9" fill="#fffdf4" /></g></g>
      </Lapis>
    </>
  );
}
