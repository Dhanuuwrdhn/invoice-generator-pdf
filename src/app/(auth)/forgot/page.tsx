import { getLang } from '@/lib/lang';
import { ForgotForm } from '../forms';

export const metadata = { title: 'Lupa password — InvoicePDF' };

export default async function ForgotPage() {
  const lang = await getLang();
  return (
    <>
      <h1 className="font-cond text-3xl font-extrabold uppercase leading-none text-print">{lang === 'id' ? 'Reset password' : 'Reset your password'}</h1>
      <p className="mt-2 text-[15px] text-muted">
        {lang === 'id' ? 'Kami kirim tautan untuk membuat password baru.' : 'We will email you a link to set a new password.'}
      </p>
      <div className="mt-6"><ForgotForm /></div>
    </>
  );
}
