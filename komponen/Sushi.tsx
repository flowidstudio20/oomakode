const NORI = '#10281f';
const SALMON = '#ff6a48';

/** Isi piring di rel: sushi, atau lambang salah satu proyek. */
export function Sushi({ jenis }: { jenis: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {jenis === 'nigiri' && (
        <g transform="rotate(-28 50 50)">
          <rect x="17" y="32" width="66" height="36" rx="16" fill="#fff" stroke={NORI} strokeWidth="4" />
          <rect x="13" y="29" width="74" height="30" rx="15" fill={SALMON} stroke={NORI} strokeWidth="4" />
          <path d="M31 31l-7 25M48 31l-7 25M65 31l-7 25" stroke="#fff" strokeWidth="4" />
        </g>
      )}
      {jenis === 'maki' && (
        <g>
          <circle cx="50" cy="50" r="33" fill={NORI} />
          <circle cx="50" cy="50" r="24" fill="#fff" />
          <circle cx="50" cy="50" r="10" fill={SALMON} />
        </g>
      )}
      {jenis === 'onigiri' && (
        <g strokeLinejoin="round">
          <path d="M50 22L80 74H20Z" fill="#fff" stroke={NORI} strokeWidth="14" />
          <path d="M50 22L80 74H20Z" fill="#fff" stroke="#fff" strokeWidth="6" />
          <path d="M38 54h24v24H38z" fill={NORI} />
        </g>
      )}
      {jenis === 'sibapak' && (
        <g>
          <path d="M16 40l22-9 24 9 22-9v44l-22 9-24-9-22 9z" fill="#8db344" /><path d="M38 31l24 9v44l-24-9z" fill="#5f8a2b" /><path d="M70 37q-14 14 0 22t-6 24l8-3q14-14 2-24t6-22z" fill="#8fcfc4" />
          <path d="M44 68C40 56 28 50 28 37a16 16 0 1 1 32 0c0 13-12 19-16 31z" fill="#ff4b2b" /><path d="M44 68c4-12 16-18 16-31a16 16 0 0 0-16-16c16 14 8 28 0 47z" fill="#c92a12" /><circle cx="44" cy="37" r="6" fill="#fff" />
        </g>
      )}
      {jenis === 'semengu' && (
        <g>
          <path d="M18 74h64v7H18z" fill="#8a4a16" />
          <rect x="16" y="50" width="33" height="22" rx="6" fill="#ffd65c" /><path d="M16 57h33v8H16z" fill="#2c6a4f" /><rect x="52" y="50" width="33" height="22" rx="6" fill="#ffb400" /><path d="M52 57h33v8H52z" fill="#1d4536" />
          <rect x="34" y="26" width="33" height="22" rx="6" fill="#ffd65c" /><path d="M34 33h33v8H34z" fill="#2c6a4f" />
        </g>
      )}
      {jenis === 'pasihperda' && (
        <g>
          <path d="M14 30q20-8 36 2 16-10 36-2v44q-20-6-36 4-16-10-36-4z" fill="#ff6a48" /><path d="M20 32q16-4 30 5v35q-14-7-30-4z" fill="#fff" /><path d="M80 32q-16-4-30 5v35q14-7 30-4z" fill="#ffe0d6" />
          <path d="M65 63l14 15" stroke="#1d4536" strokeWidth="8" strokeLinecap="round" /><circle cx="56" cy="52" r="15" fill="#fffdf4" stroke="#1d4536" strokeWidth="6" />
        </g>
      )}
      {jenis === 'printdrop' && (
        <g>
          <path d="M32 18h36v26H32z" fill="#fff" stroke={NORI} strokeWidth="3" /><path d="M39 27h22M39 34h14" stroke="#2c6a4f" strokeWidth="4" strokeLinecap="round" />
          <rect x="17" y="40" width="66" height="32" rx="8" fill="#2c6a4f" /><path d="M66 40h9q8 0 8 8v16q0 8-8 8h-9z" fill="#1d4536" /><path d="M29 58h42v24H29z" fill="#ffd65c" /><path d="M36 67h28M36 74h16" stroke="#c97a00" strokeWidth="4" strokeLinecap="round" /><circle cx="28" cy="49" r="3" fill="#dcebaf" />
        </g>
      )}
      {jenis === 'katalog' && (
        <g>
          <rect x="16" y="24" width="68" height="54" rx="8" fill="#2c6a4f" /><path d="M20 38h60v32q0 4-4 4H24q-4 0-4-4z" fill="#fff" /><circle cx="25" cy="31" r="3" fill="#fff" /><circle cx="34" cy="31" r="3" fill="#ffd65c" />
          <rect x="26" y="45" width="21" height="15" rx="4" fill={SALMON} /><path d="M26 50h21v5H26z" fill="#fff" /><rect x="53" y="45" width="21" height="15" rx="4" fill="#8db344" /><path d="M53 50h21v5H53z" fill="#fff" /><path d="M27 67h18M54 67h18" stroke="#cdbfa4" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
