import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Masthead } from '@/components/Masthead';
import { site } from '@/site.config';
import './globals.css';

const serif = localFont({
  variable: '--font-serif', display: 'swap',
  src: [
    { path: '../fonts/newsreader-latin-standard-normal.woff2', weight: '200 800', style: 'normal' },
    { path: '../fonts/newsreader-latin-standard-italic.woff2', weight: '200 800', style: 'italic' },
  ],
});
const sans = localFont({ variable: '--font-sans', display: 'swap', src: [{ path: '../fonts/instrument-sans-latin-standard-normal.woff2', weight: '400 700' }] });
const mono = localFont({ variable: '--font-mono', display: 'swap', src: [{ path: '../fonts/ibm-plex-mono-latin-400-normal.woff2', weight: '400' }] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Models trained on your expertise`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: 'website', images: [{ url: '/share.png', width: 1200, height: 630, alt: 'Expertise belongs to those who earned it. Recursive Domain.' }] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Masthead />
        {children}
        <Footer />
      </body>
    </html>
  );
}
