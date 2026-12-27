import { ImageResponse } from 'next/og';
import { KOTAK_LOGO, LOGO, TEBAL_LOGO } from '@/lib/delapan';
import { teks, type Bahasa } from '@/lib/teks';

const size = { width: 1200, height: 630 };

export function gambarBagikan(bahasa: Bahasa) {
  const t = teks[bahasa];
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 60, background: '#FF6A48', color: '#10281F' }}>
      <svg viewBox={KOTAK_LOGO} width={631} height={330}><path d={LOGO} fill="none" stroke="#10281F" strokeWidth={TEBAL_LOGO} /></svg>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 96, letterSpacing: -4 }}>{t.slogan}</div>
        <div style={{ fontSize: 34, marginTop: 8 }}>{t.softwareHousePendek}</div>
      </div>
    </div>,
    size,
  );
}
