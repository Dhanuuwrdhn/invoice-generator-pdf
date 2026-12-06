'use client';

import { btnPrimary } from '@/components/Kuitansi';
import { useLang } from '@/components/Lang';

// Last-resort boundary so an unexpected server error shows a retry instead of Next's bare error page.
export default function AppError({ reset }: { error: Error; reset: () => void }) {
  const id = useLang() === 'id';
  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 py-16 text-center">
      <h1 className="font-cond text-3xl font-extrabold uppercase text-print">{id ? 'Terjadi kesalahan' : 'Something went wrong'}</h1>
      <p className="text-[15px] text-muted">{id ? 'Silakan coba lagi. Invoice yang tersimpan tetap aman.' : 'Please try again. Your saved invoices are safe.'}</p>
      <button onClick={reset} className={btnPrimary}>{id ? 'Coba lagi' : 'Try again'}</button>
    </main>
  );
}
