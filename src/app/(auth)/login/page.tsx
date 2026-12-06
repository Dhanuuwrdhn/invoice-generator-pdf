import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/current-user';
import { getLang } from '@/lib/lang';
import { LoginForm } from '../forms';

export const metadata = { title: 'Masuk — InvoicePDF' };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ reset?: string }> }) {
  if (await getCurrentUser()) redirect('/invoices');
  const lang = await getLang();
  const { reset } = await searchParams;
  return (
    <>
      <h1 className="font-cond text-3xl font-extrabold uppercase leading-none text-print">{lang === 'id' ? 'Masuk' : 'Sign in'}</h1>
      {reset && (
        <p role="status" className="mt-3 text-sm font-medium text-carbon">
          {lang === 'id' ? 'Password diperbarui. Masuk dengan password baru.' : 'Password updated. Sign in with your new password.'}
        </p>
      )}
      <div className="mt-6"><LoginForm /></div>
    </>
  );
}
