import Link from 'next/link';
import { LangToggle } from '@/components/Lang';
import { KuitansiDemo } from '@/components/KuitansiDemo';
import { Wordmark, btnQuiet } from '@/components/Kuitansi';
import { getLang } from '@/lib/lang';

const t = {
  signIn: { en: 'Sign in', id: 'Masuk' },
  register: { en: 'Create account', id: 'Daftar' },
  printedTitle: { en: 'What the PDF prints for you', id: 'Yang dicetak PDF untuk Anda' },
  rulesTitle: { en: 'Terms on the back of the book', id: 'Ketentuan di balik sampul' },
  closeTitle: { en: 'Your next invoice starts on a fresh leaf.', id: 'Invoice berikutnya dimulai di lembar baru.' },
  closeCta: { en: 'Create a free account', id: 'Buat akun gratis' },
};

const printed = [
  { label: { en: 'Your letterhead', id: 'Kop Anda' }, text: { en: 'Your logo, one of three fonts, and your colour.', id: 'Logo Anda, satu dari tiga font, dan warna Anda.' } },
  { label: { en: 'Termin', id: 'Termin' }, text: { en: 'Down payment, progress, full, final, and termin I to V.', id: 'Down payment, progress, full, final, dan termin I sampai V.' } },
  { label: { en: 'PPN & discount', id: 'PPN & diskon' }, text: { en: 'Subtotal, discount and tax recompute as you type.', id: 'Subtotal, diskon, dan pajak dihitung ulang saat Anda mengetik.' } },
  { label: { en: 'SPK / PO', id: 'SPK / PO' }, text: { en: 'A PO reference per invoice and an SPK reference per line.', id: 'Referensi PO per invoice dan referensi SPK per baris.' } },
  { label: { en: 'Signature', id: 'Tanda tangan' }, text: { en: 'Payment instructions and a signature block, sized for A4.', id: 'Instruksi pembayaran dan blok tanda tangan, ukuran A4.' } },
  { label: { en: 'Terbilang', id: 'Terbilang' }, text: { en: 'The total written out in Indonesian, from the same function that prints the PDF.', id: 'Total ditulis dalam huruf, dari fungsi yang sama dengan yang mencetak PDF.' } },
];

const rules = [
  { en: 'Verify your email and get 10 tokens.', id: 'Verifikasi email, dapat 10 token.' },
  { en: 'A new invoice uses 1 token.', id: 'Invoice baru memakai 1 token.' },
  { en: 'Edits 1 to 5 are free; every 6th saved edit uses 1 token.', id: 'Edit ke-1 sampai ke-5 gratis; setiap edit ke-6 memakai 1 token.' },
  { en: 'Downloading again without changes is always free.', id: 'Unduh ulang tanpa perubahan selalu gratis.' },
  { en: 'Invoices and templates stay saved in your account.', id: 'Invoice dan template tersimpan di akun Anda.' },
];

export default async function LandingPage() {
  const lang = await getLang();
  return (
    <div className="flex min-h-screen flex-col bg-desk text-ink">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Wordmark />
        <div className="flex items-center gap-5">
          <LangToggle />
          <Link href="/login" className="label-print text-[14px] text-ink hover:text-print">{t.signIn[lang]}</Link>
          <Link href="/register" className={btnQuiet}>{t.register[lang]}</Link>
        </div>
      </nav>

      <main className="flex-1">
        <section className="mx-auto w-full max-w-6xl px-3 pb-16 pt-2 sm:px-8">
          <KuitansiDemo />
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
          <h2 className="font-cond text-4xl font-extrabold uppercase text-print sm:text-5xl">{t.printedTitle[lang]}</h2>
          <dl className="mt-8 grid border-t-2 border-print sm:grid-cols-2 lg:grid-cols-3">
            {printed.map((p) => (
              <div key={p.label.en} className="border-b border-rule-strong py-5 sm:pr-8">
                <dt className="label-print text-[15px] text-print">{p.label[lang]}</dt>
                <dd className="mt-1.5 text-[17px] leading-relaxed text-ink">{p.text[lang]}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-cover text-leaf">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <h2 className="font-cond text-4xl font-extrabold uppercase sm:text-5xl">{t.rulesTitle[lang]}</h2>
              <ol className="mt-6 space-y-3 text-[17px] leading-relaxed text-leaf/90">
                {rules.map((r, i) => (
                  <li key={r.en} className="flex gap-3">
                    <span className="font-cond font-bold text-copy-pink">{i + 1}.</span>
                    <span>{r[lang]}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col items-start justify-end gap-5 lg:items-end lg:text-right">
              <p className="font-cond text-3xl font-bold uppercase leading-tight sm:text-4xl">{t.closeTitle[lang]}</p>
              <Link href="/register" className="bg-copy-yellow px-6 py-3 font-cond text-lg font-bold uppercase tracking-[0.06em] text-cover transition-colors hover:bg-leaf">
                {t.closeCta[lang]}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 text-sm text-muted sm:px-8">
        <Wordmark className="text-base" />
        <span>InvoicePDF by bornworks · © 2026</span>
      </footer>
    </div>
  );
}
