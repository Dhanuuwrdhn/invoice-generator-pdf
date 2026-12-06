import { getLang } from '@/lib/lang';
import { ResetForm } from '../forms';

export const metadata = { title: 'Password baru — InvoicePDF' };

export default async function ResetPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const lang = await getLang();
  const { token } = await searchParams;
  return (
    <>
      <h1 className="font-cond text-3xl font-extrabold uppercase leading-none text-print">{lang === 'id' ? 'Buat password baru' : 'Set a new password'}</h1>
      <div className="mt-6">
        {token ? (
          <ResetForm token={token} />
        ) : (
          <p role="alert" className="text-sm font-medium text-print">
            {lang === 'id' ? 'Token reset tidak ada. Minta tautan baru.' : 'Missing reset token. Request a new link.'}
          </p>
        )}
      </div>
    </>
  );
}
