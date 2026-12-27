import { sampingan } from '@/lib/situs';
import { teks, type Bahasa } from '@/lib/teks';

function Gambar({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      {id === 'flowid' && (
        <>
          <path fill="#ffcb52" d="M0 0h200v200H0z" /><path fill="#ffc132" d="M0 0h34v200H0zM68 0h34v200H68zM136 0h34v200h-34z" />
          <path d="M0 146h200v54H0z" fill="#c9804a" /><path d="M0 146h200v9H0z" fill="#f2dcb4" />
          <g className="s-naik"><path d="M66 52h72v70H66z" fill="#fffdf4" /><path d="M124 52h14v70h-14z" fill="#e4d6b8" /><path d="M76 98h9v16h-9zM91 86h9v28h-9z" fill="#2c6a4f" /><path d="M106 72h9v42h-9z" fill="#ff6a48" /><path d="M76 64h26" stroke="#cdbfa4" strokeWidth="5" strokeLinecap="round" /></g>
          <path d="M44 92h104l12-8v62l-12 10H44z" fill="#143327" /><rect x="40" y="92" width="108" height="64" rx="9" fill="#2c6a4f" /><path d="M48 102h92" stroke="#6fae8a" strokeWidth="3" strokeDasharray="6 5" /><path d="M112 113h42v22h-42q-11 0-11-11t11-11z" fill="#ff6a48" /><circle cx="114" cy="124" r="5" fill="#fffdf4" />
          <ellipse cx="54" cy="160" rx="20" ry="7" fill="#d98f12" /><ellipse cx="54" cy="155" rx="20" ry="7" fill="#ffdb80" /><ellipse cx="54" cy="150" rx="20" ry="7" fill="#d98f12" /><ellipse cx="54" cy="145" rx="20" ry="7" fill="#ffdb80" />
        </>
      )}
      {id === 'kendaraan' && (
        <>
          <path fill="#a5dacf" d="M0 0h200v200H0z" /><circle cx="146" cy="52" r="18" fill="#ffdb80" />
          <path d="M0 74h30V52h26v30h22V62h28v32h26V74h26v18h42v50H0z" fill="#7cc0b4" /><path d="M0 116q50-22 100-8t100-4v40H0z" fill="#8db344" />
          <path d="M0 132h200v68H0z" fill="#10281f" /><path d="M0 170h200" stroke="#f2f0e6" strokeWidth="5" strokeDasharray="18 14" />
          <g className="s-maju"><path d="M66 106l14-24h42l18 24z" fill="#d13f20" /><path d="M78 104l9-16h13v16zM106 104V88h12l12 16z" fill="#e3f4ef" /><path d="M50 114q0-9 9-9h84q12 0 12 13v22H50z" fill="#ff6a48" /><path d="M50 130h105v10H50z" fill="#d13f20" /><path d="M147 114h8v9h-8z" fill="#ffdb80" /><circle cx="75" cy="141" r="12" fill="#06110c" /><circle cx="75" cy="141" r="5" fill="#cdbfa4" /><circle cx="130" cy="141" r="12" fill="#06110c" /><circle cx="130" cy="141" r="5" fill="#cdbfa4" /></g>
          <g className="s-bidik"><path d="M36 88V68h20M148 68h20v20M168 140v20h-20M56 160H36v-20" fill="none" stroke="#ffc43d" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M74 48h56q6 0 6 6v10q0 6-6 6H74q-6 0-6-6V54q0-6 6-6z" fill="#ffc43d" /><path d="M78 59h28M114 59h12" stroke="#10281f" strokeWidth="5" strokeLinecap="round" /></g>
        </>
      )}
      {id === 'simt' && (
        <>
          <path fill="#ff9a7f" d="M0 0h200v200H0z" /><path d="M0 150h200v50H0z" fill="#e0a870" /><path d="M0 150h200v8H0z" fill="#f2dcb4" />
          <path d="M44 36h118l8-5v76l-8 6H44z" fill="#8a4a16" /><path d="M38 36h124v76H38z" fill="#c9804a" /><path d="M45 43h110v62H45z" fill="#2c6a4f" />
          <path d="M56 56h40M56 68h28M56 80h34" stroke="#dcebaf" strokeWidth="5" strokeLinecap="round" /><path d="M106 92l14-18 11 9 14-22" fill="none" stroke="#ffc43d" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M58 160q0-24 20-24t20 24v14H58z" fill="#fffdf4" /><circle cx="78" cy="120" r="15" fill="#c97b4a" /><path d="M62 120q-1-18 16-18t16 18q-7-7-16-7t-16 7z" fill="#2a1a14" />
          <path d="M106 160q0-24 20-24t20 24v14h-40z" fill="#ffc43d" /><circle cx="126" cy="120" r="15" fill="#b0683a" /><path d="M110 120q-1-18 16-18t16 18q-7-7-16-7t-16 7z" fill="#2a1a14" />
          <g className="s-topi"><path d="M78 88l28 11-28 11-28-11z" fill="#10281f" /><path d="M65 104v9q13 7 26 0v-9l-13 5z" fill="#1d4536" /><path d="M104 99v14" stroke="#ff6a48" strokeWidth="4" strokeLinecap="round" /></g>
          <path d="M44 172h112v28H44z" fill="#a87b45" />
        </>
      )}
    </svg>
  );
}

export function Sampingan({ bahasa }: { bahasa: Bahasa }) {
  const t = teks[bahasa];
  return (
    <div className="sampingan">
      <h3>{t.judulSampingan}</h3>
      <ul>
        {sampingan.map((s) => (
          <li key={s.id}>
            <a href={s.tautan} target="_blank" rel="noopener">
              <span className="piring-besar"><Gambar id={s.id} /></span>
              <span className="sampingan-teks"><strong>{t.sampingan[s.id].nama}</strong>{t.sampingan[s.id].isi}<span className="sr"> {t.tabBaru}</span></span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
