import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/current-user';
import { getLang } from '@/lib/lang';
import { RegisterForm } from '../forms';

export const metadata = { title: 'Daftar — InvoicePDF' };

export default async function RegisterPage() {
  if (await getCurrentUser()) redirect('/invoices');
  const lang = await getLang();
  return (
    <>
      <h1 className="font-cond text-3xl font-extrabold uppercase leading-none text-print">{lang === 'id' ? 'Buat akun' : 'Create account'}</h1>
      <p className="mt-2 text-[15px] text-muted">
        {lang === 'id' ? 'Verifikasi email Anda dan dapatkan 10 token gratis.' : 'Verify your email to get 10 free tokens.'}
      </p>
      <div className="mt-6"><RegisterForm /></div>
    </>
  );
}
