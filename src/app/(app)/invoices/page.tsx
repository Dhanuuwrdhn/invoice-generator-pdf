import Link from 'next/link';
import { btnPrimary } from '@/components/Kuitansi';
import { requireVerifiedUser } from '@/lib/auth/current-user';
import { listInvoices } from '@/lib/invoices/service';
import { getLang } from '@/lib/lang';

export const metadata = { title: 'Invoice — InvoicePDF' };

export default async function InvoicesPage() {
  const user = await requireVerifiedUser();
  const lang = await getLang();
  const id = lang === 'id';
  const rows = await listInvoices(user.id);
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-cond text-4xl font-extrabold uppercase leading-none text-print">{id ? 'Invoice Anda' : 'Your invoices'}</h1>
        <Link href="/invoices/new" className={btnPrimary}>{id ? 'Invoice baru' : 'New invoice'}</Link>
      </div>

      {rows.length === 0 ? (
        <div className="border-2 border-dashed border-rule-strong bg-leaf px-6 py-12 text-center">
          <p className="font-cond text-2xl font-bold uppercase text-ink">{id ? 'Belum ada invoice' : 'No invoices yet'}</p>
          <p className="mt-2 text-[15px] text-muted">
            {id ? 'Invoice pertama memakai 1 token. Semua invoice tersimpan di sini.' : 'Your first invoice uses 1 token. Every invoice is kept here.'}
          </p>
        </div>
      ) : (
        // Each row is a stub from the kuitansi book: number, client, last change.
        <ul className="border-t-2 border-print bg-leaf">
          {rows.map((r) => (
            <li key={r.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-rule px-4 py-3 sm:grid-cols-[14rem_1fr_auto_auto]">
              <Link href={`/invoices/${r.id}`} className="font-cond text-lg font-bold text-carbon hover:underline">
                {r.invoiceNumber || (id ? '(tanpa nomor)' : '(no number)')}
              </Link>
              <span className="order-3 col-span-2 truncate text-[15px] text-ink sm:order-none sm:col-span-1">{r.clientCompany}</span>
              <span className="tnum hidden text-sm text-muted sm:inline">
                {r.editCount} {id ? 'edit' : r.editCount === 1 ? 'edit' : 'edits'} · {r.updatedAt.toLocaleDateString(id ? 'id-ID' : 'en-GB')}
              </span>
              <a href={`/invoices/${r.id}/pdf`} className="label-print justify-self-end text-[13px] text-print hover:underline">
                {id ? 'Unduh PDF' : 'Download PDF'}
              </a>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
