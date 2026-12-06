'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLang } from './Lang';
import { Rosette, btnPrimary } from './Kuitansi';
import { formatCurrency } from '@/lib/format';
import { numberToWords } from '@/lib/terbilang';
import { LANDING_DRAFT_KEY, type LandingDraft } from '@/lib/landing-draft';

const MAX_AMOUNT = 1e13; // the editor's per-line price cap

const t = {
  h1: { en: 'A tidy invoice, ready in minutes.', id: 'Invoice rapi, jadi dalam hitungan menit.' },
  sub: {
    en: 'Fill in this leaf and download a clean PDF. No Word, no Excel, no fixing table borders.',
    id: 'Isi lembar ini, unduh PDF yang rapi. Tanpa Word, tanpa Excel, tanpa merapikan garis tabel.',
  },
  example: { en: 'Example values, replace them with yours', id: 'Contoh isian, ganti dengan milik Anda' },
  billTo: { en: 'Billed to', id: 'Ditagihkan kepada' },
  amount: { en: 'Amount', id: 'Uang sejumlah' },
  words: { en: 'In words', id: 'Terbilang' },
  purpose: { en: 'For payment of', id: 'Untuk pembayaran' },
  next: {
    en: 'Line items, PPN, bank account and logo come next, in the editor.',
    id: 'Rincian item, PPN, rekening, dan logo diisi berikutnya di editor.',
  },
  cta: { en: 'Make this invoice', id: 'Buat invoice ini' },
  sign: { en: 'Sincerely,', id: 'Hormat kami,' },
  date: { en: 'Date', id: 'Tgl.' },
  stubTo: { en: 'To', id: 'Untuk' },
};

export function KuitansiDemo() {
  const lang = useLang();
  const router = useRouter();
  const [client, setClient] = useState('PT. Horizon Digital Indonesia');
  const [amount, setAmount] = useState(24_500_000);
  const [purpose, setPurpose] = useState('Down payment — sistem manajemen internal');
  const words = amount > 0 ? numberToWords(amount) : '';

  function start() {
    localStorage.setItem(LANDING_DRAFT_KEY, JSON.stringify({ client, amount, purpose } satisfies LandingDraft));
    router.push('/invoices/new');
  }

  return (
    <div className="relative mb-4 mr-4">
      {/* The carbon copies under the top leaf. */}
      <div aria-hidden="true" className="absolute inset-0 translate-x-[14px] translate-y-[14px] rotate-[0.4deg] bg-copy-yellow" />
      <div aria-hidden="true" className="absolute inset-0 translate-x-[7px] translate-y-[7px] bg-copy-pink" />

      <div className="relative grid bg-leaf shadow-[0_18px_40px_-24px_rgba(40,48,122,0.45)] md:grid-cols-[13rem_1rem_1fr]">
        {/* Stub: copies the leaf, as a kuitansi stub does. */}
        <aside className="hidden flex-col gap-4 border-r border-rule px-5 py-8 md:flex" aria-label="stub">
          <StubLine label="No.">INV/001</StubLine>
          <StubLine label={t.date[lang]}>{new Date().toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB')}</StubLine>
          <StubLine label={t.stubTo[lang]}>{client || '—'}</StubLine>
          <StubLine label="Rp">{formatCurrency(amount)}</StubLine>
        </aside>
        <div aria-hidden="true" className="perforation hidden md:block" />

        <div className="px-5 py-5 sm:px-10 sm:py-9">
          <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b-2 border-print pb-4 sm:pb-5">
            <div className="max-w-2xl">
              <h1 className="font-cond text-[clamp(2.4rem,5.2vw,4.4rem)] font-extrabold uppercase leading-[0.92] text-print text-balance">
                {t.h1[lang]}
              </h1>
              <p className="mt-2 max-w-[52ch] text-[15px] leading-snug text-muted sm:mt-3 sm:text-[17px] sm:leading-relaxed">{t.sub[lang]}</p>
            </div>
            <p className="label-print text-[11px] text-muted">{t.example[lang]}</p>
          </header>

          <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-5">
            <Line label={t.billTo[lang]} htmlFor="demo-client">
              <textarea
                id="demo-client"
                rows={1}
                value={client}
                maxLength={120}
                onChange={(e) => setClient(e.target.value.replace(/\n/g, ' '))}
                className="field-sizing-content w-full resize-none bg-transparent font-hand text-2xl leading-snug text-carbon focus:outline-none"
              />
            </Line>

            <div className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[10rem_1fr]">
              <label htmlFor="demo-amount" className="label-print text-[13px] text-print">{t.amount[lang]}</label>
              <div className="flex max-w-md items-baseline gap-3 border-2 border-print px-4 py-2">
                <span className="font-cond text-2xl font-bold text-print">Rp</span>
                <input
                  id="demo-amount"
                  inputMode="numeric"
                  value={amount ? formatCurrency(amount) : ''}
                  onChange={(e) => setAmount(Math.min(MAX_AMOUNT, Number(e.target.value.replace(/\D/g, '')) || 0))}
                  className="tnum w-full bg-transparent font-hand text-4xl font-bold text-carbon focus:outline-none"
                />
              </div>
            </div>

            <Line label={t.words[lang]}>
              <p aria-live="polite" className="min-h-[1.4em] font-hand text-xl leading-snug text-carbon sm:text-2xl">
                <span key={words} className="ink-in inline-block">{words}</span>
              </p>
            </Line>

            <Line label={t.purpose[lang]} htmlFor="demo-purpose">
              <textarea
                id="demo-purpose"
                rows={1}
                value={purpose}
                maxLength={160}
                onChange={(e) => setPurpose(e.target.value.replace(/\n/g, ' '))}
                className="field-sizing-content w-full resize-none bg-transparent font-hand text-2xl leading-snug text-carbon focus:outline-none"
              />
            </Line>
          </div>

          <footer className="mt-5 flex sm:mt-8 flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-end">
            <p className="max-w-[40ch] text-[15px] leading-relaxed text-muted">{t.next[lang]}</p>
            <div className="relative flex flex-col items-start gap-3 sm:min-w-[16rem] sm:items-center">
              <Rosette className="pointer-events-none absolute -top-10 left-32 h-32 w-32 text-print/35 sm:left-auto sm:-right-8" />
              <span className="label-print relative text-[12px] text-print">{t.sign[lang]}</span>
              <button type="button" onClick={start} className={`${btnPrimary} relative px-7 py-3 text-lg`}>
                {t.cta[lang]}
              </button>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

function Line({ label, htmlFor, children }: { label: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div className="grid items-start gap-x-6 gap-y-1 sm:grid-cols-[10rem_1fr]">
      {/* Padding puts the label on the first written line's baseline, as on a printed kuitansi row. */}
      <label htmlFor={htmlFor} className="label-print text-[13px] text-print sm:pt-2.5">{label}</label>
      <div className="write-line pb-1">{children}</div>
    </div>
  );
}

function StubLine({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="label-print text-[11px] text-print">{label}</p>
      <p suppressHydrationWarning className="write-line truncate pb-1 font-hand text-lg text-carbon">{children}</p>
    </div>
  );
}
