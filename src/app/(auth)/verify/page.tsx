import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/current-user';
import { getLang } from '@/lib/lang';
import { logoutAction } from '../actions';
import { ResendVerificationButton, VerifyForm } from '../forms';

export const metadata = { title: 'Verifikasi email — InvoicePDF' };

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const lang = await getLang();
  const id = lang === 'id';
  const { token } = await searchParams;
  if (token) {
    return (
      <>
        <h1 className="font-cond text-3xl font-extrabold uppercase leading-none text-print">{id ? 'Konfirmasi email' : 'Confirm your email'}</h1>
        <div className="mt-6"><VerifyForm token={token} /></div>
      </>
    );
  }
  const user = await getCurrentUser();
  if (user?.emailVerifiedAt) redirect('/invoices');
  return (
    <>
      <h1 className="font-cond text-3xl font-extrabold uppercase leading-none text-print">{id ? 'Cek email Anda' : 'Check your email'}</h1>
      <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink">
        <p>
          {id ? 'Kami sudah mengirim tautan verifikasi' : 'We sent a verification link'}
          {user ? <> {id ? 'ke' : 'to'} <strong className="text-carbon">{user.email}</strong></> : null}.{' '}
          {id ? 'Tautan berlaku 1 jam.' : 'It expires in 1 hour.'}
        </p>
        <p className="text-muted">
          {id ? 'Tidak ketemu? Cek folder Spam atau Promosi untuk email dari' : "Can't find it? Check Spam or Promotions for an email from"}{' '}
          noreply@bornworks.biz.id.
        </p>
      </div>
      {!user && (
        <p className="mt-5 text-sm text-muted">
          {id ? 'Masih belum ada?' : 'Still nothing?'}{' '}
          <Link href="/login" className="font-medium text-carbon underline">
            {id ? 'Masuk untuk kirim ulang tautan' : 'Sign in to resend the link'}
          </Link>
        </p>
      )}
      {user && (
        <div className="mt-6 space-y-3">
          <ResendVerificationButton />
          <form action={logoutAction}>
            <button className="w-full text-sm text-muted hover:text-print">{id ? 'Keluar' : 'Sign out'}</button>
          </form>
        </div>
      )}
    </>
  );
}
