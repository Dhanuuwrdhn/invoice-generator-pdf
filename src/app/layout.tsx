import type { Metadata } from 'next';
import { Barlow, Barlow_Condensed, Kalam } from 'next/font/google';
import { LangProvider } from '@/components/Lang';
import { getLang } from '@/lib/lang';
import './globals.css';

const barlow = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-barlow', display: 'swap' });
const barlowCond = Barlow_Condensed({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-barlow-cond', display: 'swap' });
const kalam = Kalam({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-kalam', display: 'swap' });

const description =
  'Buat invoice PDF untuk freelancer & konsultan: terbilang otomatis, termin, PPN, dan logo sendiri. 10 token gratis setelah verifikasi email.';

export const metadata: Metadata = {
  metadataBase: new URL('https://invoice.bornworks.biz.id'),
  title: 'InvoicePDF — Invoice PDF dengan terbilang otomatis',
  description,
  openGraph: {
    title: 'InvoicePDF — Invoice PDF dengan terbilang otomatis',
    description,
    url: '/',
    siteName: 'InvoicePDF by bornworks',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const lang = await getLang();
  return (
    <html lang={lang} className={`h-full ${barlow.variable} ${barlowCond.variable} ${kalam.variable}`}>
      <body className="min-h-full flex flex-col">
        <LangProvider lang={lang}>{children}</LangProvider>
      </body>
    </html>
  );
}
