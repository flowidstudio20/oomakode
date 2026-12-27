import type { ReactNode } from 'react';
import type { Viewport } from 'next';
import { Kerangka, metadataUntuk } from '@/komponen/Kerangka';

export const metadata = metadataUntuk('id');
export const viewport: Viewport = { themeColor: '#FF6A48' };

export default function Layout({ children }: { children: ReactNode }) {
  return <Kerangka bahasa="id">{children}</Kerangka>;
}
