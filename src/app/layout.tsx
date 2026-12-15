import './globals.css';
import type { Metadata } from 'next';
import { Providers } from '../lib/providers';
import { SITE_URL } from '@/constants';
import { Geist, Geist_Mono } from 'next/font/google';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Color Lab',
  description:
    'Create, save, and explore stunning gradients, palettes, and glassmorphic themes. Mobile-first, interactive, and fully themed with PrimeReact.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
