import { Balok, Karung, Lapis } from './Bentuk';

export function Gudang() {
  return (
    <>
      <path fill="#24523f" d="M-40-40h1080v600H-40z" />
      <Lapis d={4}>
        <path d="M-40-40h1080v90H-40z" fill="#173a2c" />
        <path d="M60-40v600M260-40v600M460-40v600M660-40v600M860-40v600" stroke="#1f4838" strokeWidth="14" />
        <path d="M740 180h250v360H740z" fill="#10281f" />
        <path d="M756 196h218v344H756z" fill="#ffdb80" />
        <circle cx="900" cy="260" r="34" fill="#fff8e8" />
        <path d="M756 440q60-60 120-20t98-20v140H756z" fill="#b5d167" />
        <path d="M740 180h250v44H740z" fill="#ffb400" />
        <path d="M740 196h250M740 210h250" stroke="#d98a00" strokeWidth="5" />
      </Lapis>
      <Lapis d={7}>
        <g>
          <path d="M470 90h224v150H470z" fill="#0a1a14" transform="translate(12 10)" opacity="0.45" />
          <rect x="462" y="84" width="224" height="150" rx="14" fill="#0a1a14" />
          <rect x="474" y="96" width="200" height="126" rx="7" fill="#fff8e8" />
          <path d="M490 206h112" stroke="#0a1a14" strokeWidth="5" strokeLinecap="round" />
          <g className="g-batang"><path d="M494 136h18v68h-18z" fill="#2c6a4f" /></g>
          <g className="g-batang" style={{ animationDelay: '-1.4s' }}><path d="M520 152h18v52h-18z" fill="#ffc43d" /></g>
          <g className="g-batang" style={{ animationDelay: '-2.3s' }}><path d="M546 122h18v82h-18z" fill="#b5d167" /></g>
          <path d="M572 184h18v20h-18z" fill="#ff4b2b" className="g-kedip" />
          <path d="M616 116h44M616 134h30M616 152h38" stroke="#cdbfa4" strokeWidth="8" strokeLinecap="round" />
          <path d="M638 172l22 36h-44z" fill="#ff4b2b" strokeLinejoin="round" stroke="#ff4b2b" strokeWidth="6" className="g-kedip" />
          <path d="M638 184v10M638 201v1" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </g>
        <path d="M352-40v104M352 64l-46 34h92z" fill="#ffb400" stroke="#0a1a14" strokeWidth="5" />
        <path d="M306 98h92l80 200H226z" fill="#ffe28a" opacity="0.13" />
      </Lapis>
      <Lapis d={11}>
        <path d="M-40 520h1080v240H-40z" fill="#ecd0a3" />
        <path d="M-40 520h1080v18H-40z" fill="#c99e68" />
        <path d="M140 760l130-222M700 760l-60-222M980 760L860 538" stroke="#dcb985" strokeWidth="8" />
        <path d="M-40 640h1080" stroke="#dcb985" strokeWidth="8" />
      </Lapis>
      <Lapis d={16}>
        <path d="M740 548V330q0-16 16-16h204q16 0 16 16v218z" fill="#ff6a48" />
        <path d="M760 336h196v170H760z" fill="#8c2a16" />
        <Karung x={776} y={452} warna="#2c6a4f" /><Karung x={862} y={452} warna="#2c6a4f" />
        <Karung x={818} y={398} warna="#2c6a4f" />
        <path d="M730 506h256v40H730z" fill="#d13f20" />
        <circle cx="750" cy="526" r="9" fill="#ffe28a" className="g-kedip" /><circle cx="966" cy="526" r="9" fill="#ffe28a" className="g-kedip" />
        <path d="M762 546h50v36h-50zM904 546h50v36h-50z" fill="#0a1a14" />
      </Lapis>
      <Lapis d={20}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${i * 160})`}>
            <path d="M-40 222l40-24h390l-40 24z" fill="#ffd65c" />
            <path d="M350 222l40-24v22l-40 24z" fill="#c97a00" />
            <Karung x={6} y={156} /><Karung x={112} y={156} />
            {i !== 1 && <Karung x={218} y={156} />}
            {i !== 1 && <Karung x={58} y={102} />}
            {i === 2 && <Karung x={164} y={102} />}
            <path d="M-40 222h390v22H-40z" fill="#ffb400" />
          </g>
        ))}
        <path d="M330 60h24v544h-24z" fill="#ffb400" /><path d="M354 60l22-13v544l-22 13z" fill="#c97a00" />
        <path d="M-40 60h24v544h-24z" fill="#ffb400" />
        <rect x="216" y="336" width="92" height="36" rx="8" fill="#ff4b2b" className="g-kedip" />
        <path d="M236 354h52" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      </Lapis>
      <Lapis d={34}>
        <ellipse cx="590" cy="668" rx="210" ry="20" fill="#a87b45" opacity="0.55" />
        <path d="M478 330h16v320h-16zM510 330h16v320h-16z" fill="#d98f12" />
        <path d="M478 330h48v14h-48zM478 470h48v12h-48z" fill="#d98f12" />
        <g className="g-angkat">
          <path d="M366 622h138v12H366z" fill="#0a1a14" /><path d="M488 540h20v94h-20z" fill="#0a1a14" />
          <Balok x={360} y={604} w={116} h={18} d={22} c={['#b86a2b', '#e39a55', '#8a4a16']} />
          <Karung x={372} y={550} warna="#ffc43d" />
          <Karung x={372} y={496} warna="#ffc43d" />
        </g>
        <path d="M560 420l28-20h120l30 150-30 20z" fill="#5f8a2b" />
        <path d="M548 420h138l34 160H548z" fill="none" stroke="#b5d167" strokeWidth="16" strokeLinejoin="round" />
        <g>
          <path d="M590 566v-62q0-24 24-24t24 24v62z" fill="#ff6a48" /><circle cx="614" cy="458" r="21" fill="#c97b4a" />
          <path d="M590 456a24 24 0 0 1 48 0z" fill="#ffb400" /><path d="M584 452h34v8h-34z" fill="#ffb400" />
          <path d="M610 510l-44 14" stroke="#d13f20" strokeWidth="14" strokeLinecap="round" /><path d="M556 500l16 44" stroke="#0a1a14" strokeWidth="8" strokeLinecap="round" />
        </g>
        <Balok x={536} y={556} w={200} h={84} d={34} r={14} c={['#b5d167', '#dcebaf', '#8db344']} />
        <path d="M690 556h46v84h-46z" fill="#8db344" /><path d="M552 578h100v12H552z" fill="#dcebaf" />
        {[582, 700].map((x) => <g key={x}><circle cx={x} cy="640" r="34" fill="#0a1a14" /><circle cx={x} cy="640" r="15" fill="#ffb400" /><circle cx={x} cy="640" r="5" fill="#0a1a14" /></g>)}
        <path d="M690 404h20v-14h-20z" fill="#ff4b2b" className="g-kedip" />
      </Lapis>
      <Lapis d={48}>
        <path d="M850 700l34-108h22l34 108z" fill="#ff4b2b" /><path d="M895 592h11l34 108h-34z" fill="#c92a12" />
        <path d="M871 634h48l7 24h-62z" fill="#fff8e1" /><path d="M832 696h126v18H832z" fill="#c92a12" />
      </Lapis>
    </>
  );
}
