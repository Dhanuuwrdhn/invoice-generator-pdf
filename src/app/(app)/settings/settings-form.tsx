'use client';

import { useActionState, useState } from 'react';
import { Feedback } from '@/components/Feedback';
import { btnPrimary, btnQuiet, fieldInput, fieldLabel } from '@/components/Kuitansi';
import { useLang } from '@/components/Lang';
import { StylePicker } from '@/components/StylePicker';
import { MAX_LOGO_BYTES } from '@/lib/logo-limits';
import type { UserSettings } from '@/lib/settings';
import { changePasswordAction, removeLogoAction, saveSettingsAction, uploadLogoAction } from './actions';

const t = {
  title: { en: 'Settings', id: 'Pengaturan' },
  style: { en: 'Letterhead & defaults', id: 'Kop & data bawaan' },
  styleNote: { en: 'Used for every new invoice. You can still change them per invoice.', id: 'Dipakai di setiap invoice baru. Tetap bisa diubah per invoice.' },
  sender: { en: 'Sender', id: 'Pengirim' },
  bank: { en: 'Bank account', id: 'Rekening' },
  save: { en: 'Save', id: 'Simpan' },
  saving: { en: 'Saving…', id: 'Menyimpan…' },
  logo: { en: 'Logo', id: 'Logo' },
  noLogo: { en: 'No logo yet.', id: 'Belum ada logo.' },
  upload: { en: 'Upload', id: 'Unggah' },
  choose: { en: 'Choose file', id: 'Pilih file' },
  noFile: { en: 'No file chosen', id: 'Belum ada file' },
  uploading: { en: 'Uploading…', id: 'Mengunggah…' },
  logoNote: { en: 'PNG or JPEG, max 500 KB. Existing invoices keep their old logo.', id: 'PNG atau JPEG, maks. 500 KB. Invoice lama tetap memakai logo lamanya.' },
  logoTooBig: { en: 'Logo must be 500 KB or smaller.', id: 'Ukuran logo maksimal 500 KB.' },
  remove: { en: 'Remove logo', id: 'Hapus logo' },
  password: { en: 'Change password', id: 'Ganti password' },
  current: { en: 'Current password', id: 'Password saat ini' },
  newPw: { en: 'New password', id: 'Password baru' },
  change: { en: 'Change password', id: 'Ganti password' },
};

const FIELDS: { name: keyof UserSettings; label: { en: string; id: string }; group: 'sender' | 'bank' }[] = [
  { name: 'senderName', label: { en: 'Name', id: 'Nama' }, group: 'sender' },
  { name: 'senderTitle', label: { en: 'Title / position', id: 'Jabatan' }, group: 'sender' },
  { name: 'senderLocation', label: { en: 'City', id: 'Kota' }, group: 'sender' },
  { name: 'senderPhone', label: { en: 'Phone', id: 'Telepon' }, group: 'sender' },
  { name: 'senderEmail', label: { en: 'Email', id: 'Email' }, group: 'sender' },
  { name: 'bankName', label: { en: 'Bank', id: 'Bank' }, group: 'bank' },
  { name: 'accountNumber', label: { en: 'Account number', id: 'No. rekening' }, group: 'bank' },
  { name: 'accountHolder', label: { en: 'Account holder', id: 'Atas nama' }, group: 'bank' },
];

const sheet = 'border-t-2 border-print bg-leaf px-5 py-6 sm:px-7';
const sheetTitle = 'font-cond text-2xl font-extrabold uppercase text-print';

export function SettingsForm({ settings, logoVersion }: { settings: UserSettings; logoVersion: string | null }) {
  const lang = useLang();
  const [saveState, saveAction, saving] = useActionState(saveSettingsAction, {});
  const [logoState, logoAction, uploading] = useActionState(uploadLogoAction, {});
  const [removeState, removeAction] = useActionState(removeLogoAction, {});
  const [pwState, pwAction, changing] = useActionState(changePasswordAction, {});
  const [logoError, setLogoError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [font, setFont] = useState(settings.fontFamily);
  const [color, setColor] = useState(settings.primaryColor);

  const group = (g: 'sender' | 'bank') => (
    <div className="grid gap-4 sm:grid-cols-2">
      {FIELDS.filter((f) => f.group === g).map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className={fieldLabel}>{f.label[lang]}</label>
          <input id={f.name} name={f.name} defaultValue={String(settings[f.name] ?? '')} className={fieldInput} />
        </div>
      ))}
    </div>
  );

  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-8">
      <h1 className="font-cond text-4xl font-extrabold uppercase leading-none text-print">{t.title[lang]}</h1>

      <form action={saveAction} className={`${sheet} space-y-6`}>
        <div>
          <h2 className={sheetTitle}>{t.style[lang]}</h2>
          <p className="mt-1 text-sm text-muted">{t.styleNote[lang]}</p>
        </div>
        <input type="hidden" name="fontFamily" value={font} />
        <input type="hidden" name="primaryColor" value={color} />
        <StylePicker font={font} color={color} onFont={setFont} onColor={setColor} />
        <h3 className="label-print border-b border-rule pb-1 text-[13px] text-ink">{t.sender[lang]}</h3>
        {group('sender')}
        <h3 className="label-print border-b border-rule pb-1 text-[13px] text-ink">{t.bank[lang]}</h3>
        {group('bank')}
        <div className="flex items-center gap-4">
          <button disabled={saving} className={btnPrimary}>{saving ? t.saving[lang] : t.save[lang]}</button>
          <Feedback state={saveState} />
        </div>
      </form>

      <section className={`${sheet} space-y-4`}>
        <h2 className={sheetTitle}>{t.logo[lang]}</h2>
        <div className="flex h-20 items-center border border-dashed border-rule-strong bg-white px-4">
          {logoVersion ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/settings/logo?v=${logoVersion}`} alt="Logo" className="h-12 object-contain" />
          ) : (
            <p className="text-sm text-muted">{t.noLogo[lang]}</p>
          )}
        </div>
        <form
          action={logoAction}
          // Server actions reject bodies over 1 MB before our code runs, so check size here first.
          onSubmit={(e) => {
            const file = (e.currentTarget.elements.namedItem('logo') as HTMLInputElement).files?.[0];
            if (file && file.size > MAX_LOGO_BYTES) {
              e.preventDefault();
              setLogoError(t.logoTooBig[lang]);
            } else {
              setLogoError(null);
              setFileName(null); // React resets the form after the action
            }
          }}
          className="flex flex-wrap items-center gap-3"
        >
          {/* The native file control shows browser-language text, so a house-style label stands in for it. */}
          <label className={`${btnQuiet} cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-carbon`}>
            {t.choose[lang]}
            <input
              type="file"
              name="logo"
              accept="image/png,image/jpeg"
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
              className="sr-only"
            />
          </label>
          <span className="max-w-[16rem] truncate text-sm text-muted">{fileName ?? t.noFile[lang]}</span>
          <button disabled={uploading || !fileName} className={btnPrimary}>{uploading ? t.uploading[lang] : t.upload[lang]}</button>
        </form>
        <p className="text-xs text-muted">{t.logoNote[lang]}</p>
        {logoError ? <p role="alert" className="text-sm font-medium text-print">{logoError}</p> : <Feedback state={logoState} />}
        {logoVersion && (
          <form action={removeAction} className="space-y-2">
            <button className="text-sm text-muted underline hover:text-print">{t.remove[lang]}</button>
            <Feedback state={removeState} />
          </form>
        )}
      </section>

      <form action={pwAction} className={`${sheet} space-y-4`}>
        <h2 className={sheetTitle}>{t.password[lang]}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="currentPassword" className={fieldLabel}>{t.current[lang]}</label>
            <input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" required className={fieldInput} />
          </div>
          <div>
            <label htmlFor="newPassword" className={fieldLabel}>{t.newPw[lang]}</label>
            <input id="newPassword" name="newPassword" type="password" autoComplete="new-password" minLength={8} required className={fieldInput} />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button disabled={changing} className={btnQuiet}>{changing ? t.saving[lang] : t.change[lang]}</button>
          <Feedback state={pwState} />
        </div>
      </form>
    </main>
  );
}
