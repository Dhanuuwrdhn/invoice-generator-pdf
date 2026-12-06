'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronDown, Plus, Trash2, X } from 'lucide-react';
import { InvoiceData, InvoiceItem } from '@/types/invoice';
import { calcSubtotal, calcTax, calcTotal, formatCurrency } from '@/lib/format';
import { numberToWords } from '@/lib/terbilang';
import { newItem } from '@/lib/invoices/empty';
import { nextPaidEdit } from '@/lib/invoices/rules';
import { FONT_CSS } from '@/lib/invoices/style';
import type { SavedTemplate } from '@/lib/templates';
import { createInvoiceAction, deleteTemplateAction, saveTemplateAction, updateInvoiceAction } from '@/app/(app)/invoices/actions';
import { btnPrimary, btnQuiet, fieldInput, fieldLabel } from './Kuitansi';
import { LANDING_DRAFT_KEY, type LandingDraft } from '@/lib/landing-draft';
import { useMsg } from './Feedback';
import { useLang } from './Lang';
import { StylePicker } from './StylePicker';

// ── Constants ──────────────────────────────────────────────────────────────────

const INVOICE_TYPES = [
  { group: 'Payment Type', options: ['DOWN PAYMENT', 'PROGRESS PAYMENT', 'FULL PAYMENT', 'FINAL PAYMENT'] },
  { group: 'Term Payment', options: ['TERMIN I', 'TERMIN II', 'TERMIN III', 'TERMIN IV', 'TERMIN V'] },
];

// ── Built-in templates ─────────────────────────────────────────────────────────

// Template A — IT Consultant, DOWN PAYMENT (Termin I dari III)
const TPL_A: InvoiceData = {
  fontFamily: 'Caladea',
  primaryColor: '#1A3A5C',
  senderName: 'Ahmad Rizki Pratama',
  senderTitle: 'IT Consultant & Developer',
  senderLocation: 'Jakarta, Indonesia',
  senderPhone: '0812-3456-7890',
  senderEmail: 'ahmad.rizki@itconsult.id',
  clientCompany: 'PT. Horizon Digital Indonesia',
  clientPIC: 'Siti Nurhaliza',
  clientRole: 'CEO',
  clientAddress: 'Jl. TB Simatupang No. 18, Jakarta Selatan 12430',
  clientEmail: 'finance@horizondigital.id',
  invoiceNumber: 'INV-DP/001/IV/2026',
  invoiceType: 'DOWN PAYMENT',
  poRef: 'QUO/HDI/001/IV/2026',
  invoiceDate: '01 April 2026',
  dueDate: '15 April 2026',
  items: [{
    id: crypto.randomUUID(),
    description: 'Down Payment — IT Consulting Project',
    subDescription: 'Pengembangan Sistem Manajemen Internal PT. Horizon Digital',
    spkRef: 'Ref. SPK No. HDI/SPK/2026/001 · Termin I dari III',
    qty: 1, unit: 'Paket', price: 10_000_000,
  }],
  discount: 0, taxRate: 0,
  bankName: 'BCA',
  accountNumber: '8877665544',
  accountHolder: 'Ahmad Rizki Pratama',
};

// Template B — UI/UX Designer, TERMIN II dari IV
const TPL_B: InvoiceData = {
  fontFamily: 'Lato',
  primaryColor: '#1A6B3C',
  senderName: 'Rina Kusuma Dewi',
  senderTitle: 'Freelance UI/UX Designer',
  senderLocation: 'Bandung, Indonesia',
  senderPhone: '0821-9988-7766',
  senderEmail: 'rina.kusuma@designstudio.id',
  clientCompany: 'PT. Kreasi Digital Nusantara',
  clientPIC: 'Budi Santoso',
  clientRole: 'Creative Director',
  clientAddress: 'Jl. Jend. Sudirman Kav. 45, Jakarta Pusat 10270',
  clientEmail: 'creative@kdn.co.id',
  invoiceNumber: 'INV-T2/002/IV/2026',
  invoiceType: 'TERMIN II',
  poRef: 'PO/KDN/2026/045',
  invoiceDate: '10 April 2026',
  dueDate: '24 April 2026',
  items: [
    {
      id: crypto.randomUUID(),
      description: 'UI/UX Design — Termin II (Wireframe & Prototype)',
      subDescription: 'Desain antarmuka aplikasi mobile e-commerce KDN',
      spkRef: 'Ref. SPK No. KDN/BRF/2026/03 · Termin II dari IV',
      qty: 1, unit: 'Paket', price: 8_000_000,
    },
    {
      id: crypto.randomUUID(),
      description: 'Design System & Component Library',
      subDescription: 'Dokumentasi komponen & panduan gaya visual',
      spkRef: '',
      qty: 1, unit: 'Paket', price: 2_000_000,
    },
  ],
  discount: 0, taxRate: 0,
  bankName: 'Mandiri',
  accountNumber: '1122334455',
  accountHolder: 'Rina Kusuma Dewi',
};

// Template C — Software Agency, TERMIN III dari V
const TPL_C: InvoiceData = {
  fontFamily: 'Montserrat',
  primaryColor: '#3730A3',
  senderName: 'PT. CodeCraft Solutions',
  senderTitle: 'Software Development Agency',
  senderLocation: 'Surabaya, Indonesia',
  senderPhone: '031-5678-9012',
  senderEmail: 'billing@codecraft.id',
  clientCompany: 'PT. Maju Bersama Tbk.',
  clientPIC: 'Dewi Rahayu',
  clientRole: 'Head of Technology',
  clientAddress: 'Gedung Graha Maju Lt. 12, Jl. Pemuda No. 10, Surabaya 60271',
  clientEmail: 'dewi.rahayu@majubersama.co.id',
  invoiceNumber: 'INV-T3/003/IV/2026',
  invoiceType: 'TERMIN III',
  poRef: 'PO/MB/2026/IT-007',
  invoiceDate: '15 April 2026',
  dueDate: '29 April 2026',
  items: [{
    id: crypto.randomUUID(),
    description: 'Software Development — Termin III (Backend & API)',
    subDescription: 'Pengembangan backend API dan integrasi database sistem ERP',
    spkRef: 'Ref. SPK No. CC/SPK/2026/007 · Termin III dari V',
    qty: 1, unit: 'Phase', price: 25_000_000,
  }],
  discount: 0, taxRate: 11,
  bankName: 'BNI',
  accountNumber: '9876543210',
  accountHolder: 'PT. CodeCraft Solutions',
};

const BUILTIN_TEMPLATES = [
  { id: 'tpl-a', name: 'Template A — IT Consultant (Termin I)',    data: TPL_A },
  { id: 'tpl-b', name: 'Template B — UI/UX Designer (Termin II)',  data: TPL_B },
  { id: 'tpl-c', name: 'Template C — Software Agency (Termin III)', data: TPL_C },
];

function cloneTemplate(tpl: InvoiceData): InvoiceData {
  return { ...tpl, items: tpl.items.map(i => ({ ...i, id: crypto.randomUUID() }) ) };
}

// ── Copy ───────────────────────────────────────────────────────────────────────

const t = {
  back: { en: 'Invoices', id: 'Invoice' },
  newTitle: { en: 'New invoice', id: 'Invoice baru' },
  generate: { en: 'Generate PDF', id: 'Buat PDF' },
  saveDownload: { en: 'Save & download', id: 'Simpan & unduh' },
  saving: { en: 'Saving…', id: 'Menyimpan…' },
  costNew: { en: 'This invoice uses 1 token. The next 5 edits are free.', id: 'Invoice ini memakai 1 token. 5 edit berikutnya gratis.' },
  costEdit: {
    en: (n: number, next: number) => `Saved edits: ${n}. Edit #${next} uses 1 token. Unchanged downloads are free.`,
    id: (n: number, next: number) => `Edit tersimpan: ${n}. Edit ke-${next} memakai 1 token. Unduh ulang tanpa perubahan gratis.`,
  },
  style: { en: 'Letterhead', id: 'Kop' },
  templates: { en: 'Templates', id: 'Template' },
  load: { en: 'Load template', id: 'Pakai template' },
  builtin: { en: 'Examples', id: 'Contoh' },
  saved: { en: 'Saved', id: 'Tersimpan' },
  saveCurrent: { en: 'Save as template', id: 'Simpan sebagai template' },
  tplName: { en: 'Template name', id: 'Nama template' },
  save: { en: 'Save', id: 'Simpan' },
  cancel: { en: 'Cancel', id: 'Batal' },
  deleteTpl: { en: 'Delete template', id: 'Hapus template' },
  sender: { en: 'From', id: 'Dari' },
  client: { en: 'Billed to', id: 'Ditagihkan kepada' },
  details: { en: 'Invoice details', id: 'Detail invoice' },
  items: { en: 'Line items', id: 'Rincian' },
  payment: { en: 'Payment', id: 'Pembayaran' },
  summary: { en: 'Total', id: 'Total' },
  item: { en: 'Item', id: 'Item' },
  remove: { en: 'Remove', id: 'Hapus' },
  addItem: { en: 'Add item', id: 'Tambah item' },
  subtotal: { en: 'Subtotal', id: 'Subtotal' },
  discount: { en: 'Discount', id: 'Diskon' },
  tax: { en: 'Tax', id: 'Pajak' },
  total: { en: 'Total due', id: 'Total tagihan' },
  inWords: { en: 'In words', id: 'Terbilang' },
  downloadNote: { en: 'The PDF downloads to your device.', id: 'PDF langsung terunduh ke perangkat Anda.' },
};

type Lbl = { en: string; id: string };
const L = (en: string, id: string): Lbl => ({ en, id });

// ── Component ──────────────────────────────────────────────────────────────────

type Props = {
  mode: 'new' | 'edit';
  invoiceId?: string;
  editCount?: number;
  initialData: InvoiceData;
  templates: SavedTemplate[];
};

export function InvoiceForm({ mode, invoiceId, editCount: initialEditCount = 0, initialData, templates }: Props) {
  const lang = useLang();
  const msg = useMsg();
  const router = useRouter();
  const [data, setData]                   = useState<InvoiceData>(initialData);
  const [currentId, setCurrentId]         = useState<string | undefined>(mode === 'edit' ? invoiceId : undefined);
  const [editCount, setEditCount]         = useState(initialEditCount);
  // One key per opened "new invoice" form, kept across retries and double clicks.
  const [idempotencyKey]                  = useState(() => crypto.randomUUID());
  const [loading, setLoading]             = useState(false);
  const [error, setError]                 = useState<string | null>(null);
  const [savedTemplates, setSavedTemplates] = useState<SavedTemplate[]>(templates);
  const [saveMode, setSaveMode]           = useState(false);
  const [saveName, setSaveName]           = useState('');
  const [templateOpen, setTemplateOpen]   = useState(false);

  // Values typed on the landing page's leaf carry into the first new invoice, once.
  useEffect(() => {
    if (mode !== 'new') return;
    const raw = localStorage.getItem(LANDING_DRAFT_KEY);
    if (!raw) return;
    localStorage.removeItem(LANDING_DRAFT_KEY);
    try {
      const d = JSON.parse(raw) as LandingDraft;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time import from localStorage after hydration
      setData(prev => ({
        ...prev,
        clientCompany: String(d.client ?? '').slice(0, 120),
        items: [{ ...prev.items[0], description: String(d.purpose ?? '').slice(0, 160), qty: 1, price: Number(d.amount) || 0 }, ...prev.items.slice(1)],
      }));
    } catch { /* a malformed draft is ignored */ }
  }, [mode]);

  useEffect(() => {
    if (!templateOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setTemplateOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [templateOpen]);

  const set = useCallback(<K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => {
    setData(prev => ({ ...prev, [key]: value }));
  }, []);

  const updateItem = useCallback((id: string, field: keyof InvoiceItem, value: string | number) => {
    setData(prev => ({ ...prev, items: prev.items.map(i => i.id === id ? { ...i, [field]: value } : i) }));
  }, []);

  function loadTemplate(tplData: InvoiceData) {
    setData(cloneTemplate(tplData));
    setTemplateOpen(false);
  }

  async function handleSave() {
    if (!saveName.trim()) return;
    const result = await saveTemplateAction(saveName.trim(), data);
    if (!result.ok) { setError(result.error); return; }
    setSavedTemplates(result.templates);
    setSaveMode(false);
    setSaveName('');
  }

  async function deleteTemplate(id: string) {
    const result = await deleteTemplateAction(id);
    if (result.ok) setSavedTemplates(result.templates);
  }

  const subtotal = calcSubtotal(data.items);
  const taxAmt   = calcTax(subtotal, data.discount, data.taxRate);
  const total    = calcTotal(subtotal, data.discount, taxAmt);
  const fontCss  = FONT_CSS[data.fontFamily || 'Caladea'];

  async function handleGenerate() {
    setError(null);
    setLoading(true);
    try {
      const result = currentId ? await updateInvoiceAction(currentId, data) : await createInvoiceAction(data, idempotencyKey);
      if (!result.ok) { setError(result.error); return; }
      setEditCount(result.editCount);
      // The PDF route is free and ownership-checked; it serves the saved version.
      const a = document.createElement('a');
      a.href = `/invoices/${result.id}/pdf`;
      a.click();
      if (!currentId) {
        // Later clicks become edits, so a double-click cannot create a second invoice.
        setCurrentId(result.id);
        router.replace(`/invoices/${result.id}`);
      }
      router.refresh();
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const costNote = currentId ? t.costEdit[lang](editCount, nextPaidEdit(editCount)) : t.costNew[lang];
  const actionLabel = loading ? t.saving[lang] : currentId ? t.saveDownload[lang] : t.generate[lang];
  const inputProps = { fontCss };

  return (
    <div className="min-h-screen bg-desk">

      {/* ── Top bar ── */}
      <div className="sticky top-0 z-20 border-b border-rule-strong bg-desk/95">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
          <Link href="/invoices" className="flex shrink-0 items-center gap-1.5 text-muted hover:text-print">
            <ArrowLeft size={16} aria-hidden="true" />
            <span className="label-print text-[14px]">{t.back[lang]}</span>
          </Link>
          <p className="min-w-0 flex-1 truncate font-cond text-lg font-bold text-carbon">
            {data.invoiceNumber || t.newTitle[lang]}
          </p>
          <button onClick={handleGenerate} disabled={loading} className={`${btnPrimary} shrink-0 lg:hidden`}>{actionLabel}</button>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[1fr_20rem] lg:items-start">
        <div className="space-y-6">

          {/* ── Letterhead + templates ── */}
          <Sheet title={t.style[lang]}>
            <StylePicker
              font={data.fontFamily || 'Caladea'}
              color={data.primaryColor}
              onFont={f => set('fontFamily', f)}
              onColor={c => set('primaryColor', c)}
            />
            <div className="mt-6 border-t border-rule pt-5">
              <p className={fieldLabel}>{t.templates[lang]}</p>
              <div className="mt-1 flex flex-wrap items-start gap-2">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setTemplateOpen(o => !o)}
                    aria-expanded={templateOpen}
                    aria-haspopup="menu"
                    className={btnQuiet}
                  >
                    {t.load[lang]}
                    <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${templateOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {templateOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setTemplateOpen(false)} />
                      <div role="menu" className="absolute left-0 top-full z-30 mt-1 w-80 border border-print bg-leaf shadow-[0_12px_30px_-16px_rgba(40,48,122,0.5)]">
                        <p className="label-print border-b border-rule px-4 py-2 text-[11px] text-muted">{t.builtin[lang]}</p>
                        {BUILTIN_TEMPLATES.map(tpl => (
                          <button key={tpl.id} role="menuitem" onClick={() => loadTemplate(tpl.data)}
                            className="block w-full px-4 py-2.5 text-left text-sm text-ink hover:bg-copy-pink/50">
                            {tpl.name}
                          </button>
                        ))}
                        {savedTemplates.length > 0 && (
                          <>
                            <p className="label-print border-y border-rule px-4 py-2 text-[11px] text-muted">{t.saved[lang]}</p>
                            {savedTemplates.map(tpl => (
                              <div key={tpl.id} className="flex items-center hover:bg-copy-pink/50">
                                <button role="menuitem" onClick={() => loadTemplate(tpl.data)}
                                  className="flex-1 px-4 py-2.5 text-left text-sm text-ink">
                                  {tpl.name}
                                </button>
                                <button onClick={() => deleteTemplate(tpl.id)} aria-label={`${t.deleteTpl[lang]}: ${tpl.name}`}
                                  className="px-3 py-2.5 text-muted hover:text-print">
                                  <Trash2 size={14} aria-hidden="true" />
                                </button>
                              </div>
                            ))}
                          </>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {!saveMode ? (
                  <button type="button" onClick={() => setSaveMode(true)} className="px-2 py-2 text-sm font-medium text-carbon underline">
                    {t.saveCurrent[lang]}
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      autoFocus
                      aria-label={t.tplName[lang]}
                      value={saveName}
                      onChange={e => setSaveName(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') { setSaveMode(false); setSaveName(''); } }}
                      placeholder={t.tplName[lang]}
                      className={`${fieldInput} w-48`}
                    />
                    <button type="button" onClick={handleSave} className={btnPrimary}>{t.save[lang]}</button>
                    <button type="button" onClick={() => { setSaveMode(false); setSaveName(''); }} className="px-2 text-sm text-muted hover:text-print">{t.cancel[lang]}</button>
                  </div>
                )}
              </div>
            </div>
          </Sheet>

          {/* ── Sender ── */}
          <Sheet title={t.sender[lang]}>
            <Grid>
              <Field label={L('Full name', 'Nama lengkap')}>
                <Input value={data.senderName} onChange={v => set('senderName', v)} placeholder="Ahmad Rizki" {...inputProps} />
              </Field>
              <Field label={L('Title / position', 'Jabatan')}>
                <Input value={data.senderTitle} onChange={v => set('senderTitle', v)} placeholder="IT Consultant" {...inputProps} />
              </Field>
              <Field label={L('City', 'Kota')}>
                <Input value={data.senderLocation} onChange={v => set('senderLocation', v)} placeholder="Jakarta, Indonesia" {...inputProps} />
              </Field>
              <Field label={L('Phone', 'Telepon')}>
                <Input value={data.senderPhone} onChange={v => set('senderPhone', v)} placeholder="0812-xxxx-xxxx" {...inputProps} />
              </Field>
              <Field label={L('Email', 'Email')} full>
                <Input value={data.senderEmail} onChange={v => set('senderEmail', v)} placeholder="you@email.com" type="email" {...inputProps} />
              </Field>
            </Grid>
          </Sheet>

          {/* ── Client ── */}
          <Sheet title={t.client[lang]}>
            <Grid>
              <Field label={L('Company', 'Perusahaan')}>
                <Input value={data.clientCompany} onChange={v => set('clientCompany', v)} placeholder="PT. Nama Perusahaan" {...inputProps} />
              </Field>
              <Field label={L('Client email', 'Email klien')}>
                <Input value={data.clientEmail} onChange={v => set('clientEmail', v)} placeholder="finance@company.com" type="email" {...inputProps} />
              </Field>
              <Field label={L('PIC name', 'Nama PIC')}>
                <Input value={data.clientPIC} onChange={v => set('clientPIC', v)} placeholder="Siti Nurhaliza" {...inputProps} />
              </Field>
              <Field label={L('PIC role', 'Jabatan PIC')}>
                <Input value={data.clientRole} onChange={v => set('clientRole', v)} placeholder="CEO / Manager" {...inputProps} />
              </Field>
              <Field label={L('Address', 'Alamat')} full>
                <textarea
                    value={data.clientAddress}
                    onChange={e => set('clientAddress', e.target.value)}
                    rows={3}
                    className={`${fieldInput} resize-y`}
                    style={{ fontFamily: fontCss }}
                  />
              </Field>
            </Grid>
          </Sheet>

          {/* ── Details ── */}
          <Sheet title={t.details[lang]}>
            <Grid>
              <Field label={L('Invoice number', 'Nomor invoice')}>
                <Input value={data.invoiceNumber} onChange={v => set('invoiceNumber', v)} placeholder="INV-DP/001/IV/2026" {...inputProps} />
              </Field>
              <Field label={L('Invoice type', 'Jenis invoice')}>
                  <select
                    value={data.invoiceType}
                    onChange={e => set('invoiceType', e.target.value)}
                    className={fieldInput}
                    style={{ fontFamily: fontCss }}
                  >
                    {INVOICE_TYPES.map(group => (
                      <optgroup key={group.group} label={group.group}>
                        {group.options.map(o => <option key={o} value={o}>{o}</option>)}
                      </optgroup>
                    ))}
                  </select>
              </Field>
              <Field label={L('PO / WO reference', 'Referensi PO / WO')}>
                <Input value={data.poRef} onChange={v => set('poRef', v)} placeholder="QUO/001/IV/2026" {...inputProps} />
              </Field>
              <Field label={L('Invoice date', 'Tanggal invoice')}>
                <Input value={data.invoiceDate} onChange={v => set('invoiceDate', v)} placeholder="05 April 2026" {...inputProps} />
              </Field>
              <Field label={L('Due date', 'Jatuh tempo')}>
                <Input value={data.dueDate} onChange={v => set('dueDate', v)} placeholder="19 April 2026" {...inputProps} />
              </Field>
            </Grid>
          </Sheet>

          {/* ── Items ── */}
          <Sheet title={t.items[lang]}>
            <ol className="space-y-5">
              {data.items.map((item, i) => (
                <li key={item.id} className="border-l-0 border-t border-rule pt-4 first:border-t-0 first:pt-0">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="label-print text-[13px] text-ink">{t.item[lang]} {i + 1}</span>
                    {data.items.length > 1 && (
                      <button type="button" onClick={() => setData(p => ({ ...p, items: p.items.filter(x => x.id !== item.id) }))}
                        className="flex items-center gap-1 text-sm text-muted hover:text-print">
                        <X size={14} aria-hidden="true" /> {t.remove[lang]}
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-6">
                    <Field label={L('Description', 'Deskripsi')} className="col-span-2 sm:col-span-6">
                      <Input value={item.description} onChange={v => updateItem(item.id, 'description', v)} placeholder={lang === 'id' ? 'Nama layanan / produk' : 'Service / product'} {...inputProps} />
                    </Field>
                    <Field label={L('Detail', 'Keterangan')} className="col-span-2 sm:col-span-3">
                      <Input value={item.subDescription} onChange={v => updateItem(item.id, 'subDescription', v)} placeholder={lang === 'id' ? 'Opsional' : 'Optional'} {...inputProps} />
                    </Field>
                    <Field label={L('SPK / term ref', 'Ref. SPK / termin')} className="col-span-2 sm:col-span-3">
                      <Input value={item.spkRef} onChange={v => updateItem(item.id, 'spkRef', v)} placeholder={lang === 'id' ? 'Opsional' : 'Optional'} {...inputProps} />
                    </Field>
                    <Field label={L('Qty', 'Qty')}>
                      <Input value={String(item.qty)} onChange={v => updateItem(item.id, 'qty', parseFloat(v) || 0)} type="number" min="0" {...inputProps} />
                    </Field>
                    <Field label={L('Unit', 'Satuan')}>
                      <Input value={item.unit} onChange={v => updateItem(item.id, 'unit', v)} placeholder="Paket" {...inputProps} />
                    </Field>
                    <Field label={L('Unit price (Rp)', 'Harga satuan (Rp)')} className="col-span-2">
                      <Input value={String(item.price)} onChange={v => updateItem(item.id, 'price', parseFloat(v) || 0)} type="number" min="0" {...inputProps} />
                    </Field>
                    <div className="col-span-2">
                      <p className={fieldLabel}>{lang === 'id' ? 'Jumlah' : 'Amount'}</p>
                      <p className="tnum border-b border-dotted border-print px-1 py-2 text-right font-cond text-lg font-bold text-carbon">
                        Rp {formatCurrency(item.qty * item.price)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => setData(p => ({ ...p, items: [...p.items, newItem()] }))}
              className="mt-5 flex w-full items-center justify-center gap-1.5 border border-dashed border-rule-strong py-3 text-sm font-medium text-carbon hover:border-carbon"
            >
              <Plus size={15} aria-hidden="true" /> {t.addItem[lang]}
            </button>
          </Sheet>

          {/* ── Payment ── */}
          <Sheet title={t.payment[lang]}>
            <Grid>
              <Field label={L('Bank', 'Bank')}>
                <Input value={data.bankName} onChange={v => set('bankName', v)} placeholder="BCA / Mandiri / BNI" {...inputProps} />
              </Field>
              <Field label={L('Account number', 'No. rekening')}>
                <Input value={data.accountNumber} onChange={v => set('accountNumber', v)} placeholder="1234567890" {...inputProps} />
              </Field>
              <Field label={L('Account holder', 'Atas nama')}>
                <Input value={data.accountHolder} onChange={v => set('accountHolder', v)} {...inputProps} />
              </Field>
              <Field label={L('Discount (Rp)', 'Diskon (Rp)')}>
                <Input value={String(data.discount)} onChange={v => set('discount', parseFloat(v) || 0)} type="number" min="0" {...inputProps} />
              </Field>
              <Field label={L('Tax rate (%)', 'Pajak (%)')}>
                <Input value={String(data.taxRate)} onChange={v => set('taxRate', parseFloat(v) || 0)} type="number" min="0" max="100" step="0.1" {...inputProps} />
              </Field>
            </Grid>
          </Sheet>
        </div>

        {/* ── Running total: the kuitansi's amount box ── */}
        <aside className="lg:sticky lg:top-20">
          <div className="border-t-[6px] border-print bg-leaf px-5 py-5 shadow-[0_18px_40px_-24px_rgba(40,48,122,0.45)]">
            <h2 className="font-cond text-2xl font-extrabold uppercase text-print">{t.summary[lang]}</h2>
            <dl className="mt-3 space-y-1.5 text-[15px]">
              <SummaryRow label={t.subtotal[lang]} value={`Rp ${formatCurrency(subtotal)}`} />
              <SummaryRow label={t.discount[lang]} value={`– Rp ${formatCurrency(data.discount)}`} />
              <SummaryRow label={`${t.tax[lang]} (${data.taxRate}%)`} value={`Rp ${formatCurrency(taxAmt)}`} />
            </dl>
            <div className="mt-4 border-2 border-print px-3 py-2">
              <p className="label-print text-[11px] text-print">{t.total[lang]}</p>
              <p className="tnum font-cond text-3xl font-extrabold text-carbon">Rp {formatCurrency(total)}</p>
            </div>
            <p className="label-print mt-3 text-[11px] text-print">{t.inWords[lang]}</p>
            <p className="write-line pb-1 font-hand text-[15px] leading-snug text-carbon">{total > 0 ? numberToWords(total) : '—'}</p>

            {error && <p role="alert" className="mt-4 border border-print bg-copy-pink/60 px-3 py-2 text-sm font-medium text-print-deep">{msg(error)}</p>}
            <button onClick={handleGenerate} disabled={loading} className={`${btnPrimary} mt-5 w-full py-3 text-lg`}>{actionLabel}</button>
            <p className="mt-3 text-xs leading-relaxed text-muted">{costNote} {t.downloadNote[lang]}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ── Primitives ─────────────────────────────────────────────────────────────────

function Sheet({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t-2 border-print bg-leaf px-5 py-5 sm:px-7 sm:py-6">
      <h2 className="mb-4 font-cond text-2xl font-extrabold uppercase text-print">{title}</h2>
      {children}
    </section>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>;
}

function Field({ label, children, full, className = '' }: { label: Lbl; children: React.ReactNode; full?: boolean; className?: string }) {
  const lang = useLang();
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''} ${className}`}>
      <span className={fieldLabel}>{label[lang]}</span>
      {children}
    </label>
  );
}

function Input({ value, onChange, placeholder, type = 'text', min, max, step, fontCss }: {
  value: string; onChange: (v: string) => void; placeholder?: string;
  type?: string; min?: string; max?: string; step?: string; fontCss: string;
}) {
  return (
    <input
      type={type} value={value} placeholder={placeholder} min={min} max={max} step={step}
      onChange={e => onChange(e.target.value)}
      className={fieldInput}
      style={{ fontFamily: fontCss }}
    />
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="tnum font-medium text-ink">{value}</dd>
    </div>
  );
}
