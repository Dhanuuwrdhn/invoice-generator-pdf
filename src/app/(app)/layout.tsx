import Link from 'next/link';
import { logoutAction } from '@/app/(auth)/actions';
import { Wordmark } from '@/components/Kuitansi';
import { LangToggle } from '@/components/Lang';
import { AppNav } from '@/components/AppNav';
import { isAdminEmail } from '@/lib/auth/admin-emails';
import { requireVerifiedUser } from '@/lib/auth/current-user';
import { getLang } from '@/lib/lang';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireVerifiedUser();
  const lang = await getLang();
  return (
    <div className="min-h-screen bg-desk">
      <header className="border-b-2 border-print bg-leaf">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link href="/invoices" aria-label="InvoicePDF"><Wordmark /></Link>
          <AppNav admin={isAdminEmail(user.email)} />
          <div className="ml-auto flex items-center gap-4">
            <span
              data-testid="token-balance"
              title={lang === 'id' ? 'Saldo token' : 'Token balance'}
              className="tnum border border-carbon px-2 py-0.5 font-cond text-sm font-bold uppercase tracking-[0.06em] text-carbon"
            >
              {user.tokenBalance} token
            </span>
            <span className="hidden text-xs text-muted md:inline">{user.email}</span>
            <LangToggle />
            <form action={logoutAction}>
              <button className="label-print text-[13px] text-muted hover:text-print">{lang === 'id' ? 'Keluar' : 'Sign out'}</button>
            </form>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
