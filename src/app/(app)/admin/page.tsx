import { btnQuiet } from '@/components/Kuitansi';
import { listUsersForAdmin } from '@/lib/admin';
import { requireAdmin } from '@/lib/auth/current-user';
import { getLang } from '@/lib/lang';
import { topUpAction } from './actions';

export const metadata = { title: 'Admin — InvoicePDF' };

export default async function AdminPage() {
  await requireAdmin();
  const id = (await getLang()) === 'id';
  const users = await listUsersForAdmin();
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <h1 className="font-cond text-4xl font-extrabold uppercase leading-none text-print">{id ? 'Pengguna' : 'Users'}</h1>
      <ul className="border-t-2 border-print bg-leaf">
        {users.map((u) => (
          <li key={u.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-rule px-4 py-3">
            <span className="min-w-0 flex-1 truncate font-medium text-ink">{u.email}</span>
            <span className={`label-print text-[12px] ${u.emailVerifiedAt ? 'text-carbon' : 'text-muted'}`}>
              {u.emailVerifiedAt ? (id ? 'terverifikasi' : 'verified') : id ? 'belum verifikasi' : 'unverified'}
            </span>
            <span className="tnum w-20 text-right font-cond text-lg font-bold text-carbon">{u.tokenBalance} token</span>
            <form action={topUpAction} className="flex items-center gap-2">
              <input type="hidden" name="userId" value={u.id} />
              <label className="sr-only" htmlFor={`amt-${u.id}`}>{id ? 'Jumlah token' : 'Token amount'}</label>
              <input
                id={`amt-${u.id}`}
                name="amount"
                type="number"
                min={1}
                max={1000}
                defaultValue={10}
                className="tnum w-20 border border-rule-strong bg-white px-2 py-1.5 text-carbon focus:border-carbon focus:outline-none"
              />
              <button className={btnQuiet}>{id ? 'Tambah' : 'Top up'}</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}
