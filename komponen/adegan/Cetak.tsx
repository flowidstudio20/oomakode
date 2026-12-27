import { Balok, Lapis, Orang, Papan } from './Bentuk';

const QR = ['1110111', '1010101', '1110011', '0001010', '1101101', '0110010', '1110111'];

function Dokumen() {
  return (
    <>
      <path d="M-34-46h48l20 20v72h-68z" fill="#fff8e1" /><path d="M14-46l20 20H14z" fill="#e8c98f" />
      <path d="M-20-14h40M-20 4h40M-20 22h26" stroke="#2c6a4f" strokeWidth="7" strokeLinecap="round" />
    </>
  );
}

export function Cetak() {
  return (
    <>
      <path fill="#ffcb52" d="M-40-40h1080v800H-40z" />
      <Lapis d={4}>
        <path d="M-40-40h1080v560H-40z" fill="#ffcb52" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${i * 120 - 10}-40h60v560h-60z`} fill="#ffc132" />)}
        <path d="M-40 40h1080v14H-40z" fill="#d98f12" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <path key={i} d={`M${i * 108 - 20} 0h108v54q0 34-54 34t-54-34z`} fill={i % 2 ? '#ff6a48' : '#fff3d1'} />)}
        <path d="M-40-40h1080V10H-40z" fill="#d13f20" />
      </Lapis>
      <Lapis d={9}>
        <path d="M724 150h226v190H724z" fill="#d98f12" transform="translate(12 12)" />
        <rect x="716" y="144" width="226" height="190" rx="16" fill="#10281f" />
        <rect x="730" y="158" width="198" height="42" rx="7" fill="#ffb400" /><path d="M746 179h70" stroke="#10281f" strokeWidth="10" strokeLinecap="round" /><circle cx="904" cy="179" r="10" fill="#b5d167" className="g-kedip" />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${i * 38})`}><rect x="730" y="208" width="198" height="30" rx="6" fill="#2c6a4f" /><path d="M746 223h54" stroke="#dcebaf" strokeWidth="8" strokeLinecap="round" /><path d="M826 223h86" stroke="#143327" strokeWidth="10" strokeLinecap="round" /><path d={`M826 223h${[80, 50, 16][i]}`} stroke={['#b5d167', '#ffb400', '#ff6a48'][i]} strokeWidth="10" strokeLinecap="round" /></g>)}
        <Balok x={60} y={250} w={250} h={16} d={34} c={['#ffb400', '#ffd65c', '#c97a00']} />
        <Balok x={76} y={206} w={92} h={42} d={24} c={['#fff8e1', '#ffffff', '#d7c49a']} /><Balok x={80} y={164} w={88} h={42} d={24} c={['#fff8e1', '#ffffff', '#d7c49a']} />
        <path d="M76 218h92v14H76z" fill="#5fb3a8" /><path d="M80 176h88v14H80z" fill="#ff6a48" />
        <Balok x={206} y={180} w={28} h={68} d={14} c={['#2c6a4f', '#6fae8a', '#1d4536']} /><Balok x={250} y={196} w={28} h={52} d={14} c={['#ff6a48', '#ff9a7f', '#d13f20']} />
      </Lapis>
      <Lapis d={15}>
        <Orang x={606} y={510} s={1.8} baju="#ff6a48" gelap="#d13f20" rambut="#2a1a14" />
      </Lapis>
      <Lapis d={22}>
        <path d="M-40 540l80-54h960l80 54z" fill="#f2dcb4" /><path d="M-40 540h1080v220H-40z" fill="#c9804a" /><path d="M-40 540h1080v24H-40z" fill="#e0a870" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 190 - 10} 590h150v150H${i * 190 - 10}z`} fill="#b56d3a" />)}
      </Lapis>
      <Lapis d={30}>
        <path d="M356 524h380l40-24H396z" fill="#b98a50" opacity="0.7" />
        <Balok x={360} y={372} w={330} h={150} d={64} r={18} c={['#2c6a4f', '#6fae8a', '#1d4536']} />
        <path d="M400 356l30-18h270l-30 18z" fill="#1d4536" /><path d="M420 350l24-14h230l-24 14z" fill="#dcebaf" className="g-pindai" />
        <rect x="384" y="394" width="104" height="48" rx="8" fill="#10281f" /><path d="M398 412h54M398 426h34" stroke="#dcebaf" strokeWidth="6" strokeLinecap="round" /><circle cx="472" cy="418" r="7" fill="#b5d167" className="g-kedip" />
        <circle cx="520" cy="418" r="12" fill="#ffb400" /><circle cx="556" cy="418" r="12" fill="#ff6a48" /><circle cx="592" cy="418" r="12" fill="#b5d167" />
        <path d="M412 466h226v20H412z" fill="#10281f" />
        <svg x="400" y="476" width="260" height="190" viewBox="400 476 260 190"><g className="g-keluar"><path d="M430 476h190v140H430z" fill="#fff8e1" /><path d="M452 504h146M452 526h146M452 548h96" stroke="#2c6a4f" strokeWidth="9" strokeLinecap="round" /><path d="M452 572h60v26h-60z" fill="#ff6a48" /></g></svg>
      </Lapis>
      <Lapis d={34}>
        <path d="M774 548l70-18 60 6-70 24z" fill="#b98a50" opacity="0.7" />
        <Papan x={770} y={380} w={134} h={170} r={12} warna="#ff6a48" sisi="#b8321a" />
        <rect x="784" y="394" width="106" height="106" rx="7" fill="#fff8e1" />
        <g fill="#10281f">{QR.flatMap((b, r) => [...b].map((v, k) => v === '1' && <path key={`${r}${k}`} d={`M${793 + k * 12.6} ${403 + r * 12.6}h12.8v12.8h-12.8z`} />))}</g>
        <path d="M800 524h74" stroke="#fff8e1" strokeWidth="11" strokeLinecap="round" />
      </Lapis>
      <Lapis d={42}>
        <g transform="rotate(-10 190 520)">
          <Papan x={112} y={334} w={164} h={306} r={28} warna="#ff6a48" sisi="#b8321a" tebal={26} /><rect x="124" y="348" width="140" height="278" rx="18" fill="#fff8e8" />
          <path d="M146 388h70" stroke="#ff6a48" strokeWidth="13" strokeLinecap="round" /><path d="M146 412h96" stroke="#e4d6b8" strokeWidth="9" strokeLinecap="round" />
          <rect x="146" y="436" width="96" height="100" rx="12" fill="#fff" /><path d="M194 512v-46M174 484l20-20 20 20" stroke="#ff6a48" strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="146" y="558" width="96" height="38" rx="11" fill="#ff6a48" /><path d="M172 577h44" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        </g>
        <path d="M250 330Q370 210 520 322" fill="none" stroke="#fff3d1" strokeWidth="7" strokeLinecap="round" strokeDasharray="2 18" className="g-rute" />
        <g transform="translate(230 340)"><g className="g-kirim"><Dokumen /></g></g>
        <g transform="translate(230 340)"><g className="g-kirim" style={{ animationDelay: '-2.5s' }}><Dokumen /></g></g>
      </Lapis>
    </>
  );
}
