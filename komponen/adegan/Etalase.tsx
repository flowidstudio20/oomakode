import { Balok, Karung, Lapis, Orang } from './Bentuk';

export function Etalase() {
  return (
    <>
      <path fill="#a5dacf" d="M-40-40h1080v800H-40z" />
      <Lapis d={3}>
        <circle cx="170" cy="150" r="92" fill="#ffd65c" /><circle cx="170" cy="150" r="60" fill="#fff0b3" />
        <g className="g-geser"><path d="M330 130a34 34 0 0 1 62-22 44 44 0 0 1 82 14 28 28 0 0 1 4 56H334a26 26 0 0 1-4-48z" fill="#fff" /></g>
        <g className="g-geser" style={{ animationDelay: '-5s' }}><path d="M30 290a26 26 0 0 1 48-16 34 34 0 0 1 62 12 21 21 0 0 1 2 42H34a20 20 0 0 1-4-38z" fill="#e3f4ef" /></g>
      </Lapis>
      <Lapis d={7}>
        <path d="M-40 560V430h70v-60h80v90h60V330h90v230zM600 560V390h70v-70h90v110h50V290h110v90h160v180z" fill="#7cc0b4" />
        <path d="M130 380h20v20h-20zM190 360h20v20h-20zM190 410h20v20h-20zM690 350h20v20h-20zM690 400h20v20h-20zM850 330h20v20h-20zM850 380h20v20h-20z" fill="#d3ece6" />
      </Lapis>
      <Lapis d={12}>
        <path d="M760 590V210h20v380zM940 590V210h20v380z" fill="#ffb400" /><path d="M780 210l14-8v380l-14 8zM960 210l14-8v380l-14 8z" fill="#c97a00" />
        {[210, 300, 390, 480].map((y) => <g key={y}><Balok x={730} y={y} w={280} h={16} d={30} c={['#f2a03d', '#ffc26b', '#c4600a']} /></g>)}
        <path d="M784 410h70v70h-70zM784 500h154v90H784z" fill="#ff6a48" /><path d="M784 432h70M784 456h70M818 410v22M804 432v24M834 432v24M784 530h154M784 560h154M820 500v30M880 500v30M850 530v30M910 530v30" stroke="#d13f20" strokeWidth="4" />
        <path d="M772 210v-50M850 210v-40M950 210v-50" stroke="#8a4a16" strokeWidth="7" strokeLinecap="round" />
      </Lapis>
      <Lapis d={16}>
        <path d="M-40 580q300-50 1080 0v180H-40z" fill="#f0d9b0" /><path d="M-40 640q400-50 1080 10v110H-40z" fill="#dcb985" />
      </Lapis>
      <Lapis d={20}>
        <path d="M640 600V70h34v530z" fill="#ff6a48" /><path d="M674 70l16-10v530l-16 10z" fill="#d13f20" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M642 ${110 + i * 70}l30 40M672 ${110 + i * 70}l-30 40`} stroke="#d13f20" strokeWidth="6" />)}
        <path d="M250 62h700v26H250z" fill="#ff6a48" /><path d="M250 62l14-10h700l-14 10z" fill="#ff9a7f" />
        <path d="M657 14L300 62M657 14l270 48" stroke="#8c2a16" strokeWidth="5" /><path d="M640 62l17-52 17 52z" fill="#d13f20" />
        <Balok x={880} y={88} w={66} h={54} d={16} c={['#2c6a4f', '#6fae8a', '#1d4536']} />
        <Balok x={676} y={96} w={56} h={62} d={16} r={6} c={['#ffd65c', '#fff0b3', '#c97a00']} /><path d="M686 106h36v28h-36z" fill="#8fcfc4" />
        <Balok x={606} y={584} w={104} h={26} d={26} c={['#8c2a16', '#b23a1e', '#43120a']} />
      </Lapis>
      <Lapis d={26}>
        <path d="M80 330l36-22h460l-36 22z" fill="#6fae8a" /><path d="M540 330l36-22v290l-36 24z" fill="#1d4536" />
        <rect x="80" y="330" width="460" height="292" rx="18" fill="#2c6a4f" /><path d="M96 378h428v212q0 16-16 16H112q-16 0-16-16z" fill="#fff8e1" />
        <circle cx="112" cy="354" r="8" fill="#ff6a48" /><circle cx="136" cy="354" r="8" fill="#ffb400" /><circle cx="160" cy="354" r="8" fill="#8db344" /><rect x="188" y="344" width="326" height="20" rx="10" fill="#6fae8a" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${116 + i * 136} 0)`}>
            <rect y="396" width="118" height="190" rx="13" fill={['#ffe0d6', '#e3f4ef', '#e6f0c4'][i]} />
            {i < 2 && <Karung x={8} y={436} warna={['#ff6a48', '#2c6a4f'][i]} />}
            {i === 2 && <rect x="12" y="426" width="94" height="66" rx="11" fill="none" stroke="#8db344" strokeWidth="5" strokeDasharray="11 9" />}
            <path d="M14 518h72M14 536h46" stroke={['#ff6a48', '#2c6a4f', '#8db344'][i]} strokeWidth="8" strokeLinecap="round" /><rect x="14" y="552" width="90" height="22" rx="7" fill={['#ff6a48', '#2c6a4f', '#5f8a2b'][i]} />
          </g>
        ))}
      </Lapis>
      <Lapis d={26}>
        <svg x="300" y="84" width="300" height="640" viewBox="300 84 300 640"><g className="g-turun">
          <path d="M440-300v640" stroke="#10281f" strokeWidth="5" />
          <path d="M424 336h32v18h-32z" fill="#ffb400" /><path d="M440 354l-46 46M440 354l46 46" stroke="#10281f" strokeWidth="5" />
          <Karung x={394} y={396} warna="#8db344" />
        </g></svg>
        <rect x="422" y="54" width="40" height="42" rx="6" fill="#2c6a4f" />
      </Lapis>
      <Lapis d={36}>
        <Balok x={700} y={664} w={230} h={18} d={36} c={['#b86a2b', '#e39a55', '#8a4a16']} />
        <Karung x={712} y={610} /><Karung x={816} y={610} /><Karung x={764} y={556} />
        <Orang x={618} y={694} s={1.12} baju="#8db344" gelap="#5f8a2b" />
        <path d="M588 556a30 30 0 0 1 60 0z" fill="#ffb400" /><path d="M580 554h76v9h-76z" fill="#c97a00" />
      </Lapis>
      <Lapis d={48}>
        <path d="M20 740l28-92h20l28 92z" fill="#ff4b2b" /><path d="M58 648h10l28 92H68z" fill="#c92a12" /><path d="M37 684h42l6 20H31z" fill="#fff8e1" /><path d="M4 734h110v14H4z" fill="#c92a12" />
      </Lapis>
    </>
  );
}
