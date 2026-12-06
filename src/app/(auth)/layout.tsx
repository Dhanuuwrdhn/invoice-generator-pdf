import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { LangToggle } from '@/components/Lang';
import { Wordmark } from '@/components/Kuitansi';
import { getLang } from '@/lib/lang';

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <main className="flex min-h-screen flex-col bg-desk px-4">
      <div className="mx-auto flex w-full max-w-md items-center justify-between py-6">
        <Link href="/" aria-label="InvoicePDF"><Wordmark /></Link>
        <LangToggle />
      </div>
      <div className="mx-auto w-full max-w-md flex-1 pb-16 pt-4">
        <div className="relative">
          <div aria-hidden="true" className="absolute inset-0 translate-x-[14px] translate-y-[14px] rotate-[0.4deg] bg-copy-yellow" />
          <div aria-hidden="true" className="absolute inset-0 translate-x-[7px] translate-y-[7px] bg-copy-pink" />
          <div className="relative border-t-[6px] border-print bg-leaf px-6 py-8 shadow-[0_18px_40px_-24px_rgba(40,48,122,0.45)] sm:px-8">
            {children}
          </div>
        </div>
        <Link href="/" className="mt-10 flex items-center justify-center gap-1.5 text-sm text-muted hover:text-print">
          <ArrowLeft size={15} aria-hidden="true" /> {lang === 'id' ? 'Kembali ke beranda' : 'Back to home'}
        </Link>
      </div>
    </main>
  );
}
