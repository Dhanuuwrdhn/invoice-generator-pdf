'use client';

import Link from 'next/link';
import { useActionState, useState } from 'react';
import { Feedback } from '@/components/Feedback';
import { btnPrimary, fieldInput, fieldLabel } from '@/components/Kuitansi';
import { useLang } from '@/components/Lang';
import {
  forgotAction,
  loginAction,
  registerAction,
  resendVerificationAction,
  resetAction,
  verifyAction,
} from './actions';

const t = {
  password: { en: 'Password', id: 'Password' },
  newPassword: { en: 'New password', id: 'Password baru' },
  signIn: { en: 'Sign in', id: 'Masuk' },
  signingIn: { en: 'Signing in…', id: 'Masuk…' },
  createAccount: { en: 'Create account', id: 'Daftar' },
  creating: { en: 'Creating…', id: 'Mendaftar…' },
  forgot: { en: 'Forgot password?', id: 'Lupa password?' },
  already: { en: 'Already registered?', id: 'Sudah punya akun?' },
  verify: { en: 'Verify email', id: 'Verifikasi email' },
  verifying: { en: 'Verifying…', id: 'Memverifikasi…' },
  resend: { en: 'Resend email', id: 'Kirim ulang email' },
  sending: { en: 'Sending…', id: 'Mengirim…' },
  sendReset: { en: 'Send reset link', id: 'Kirim tautan reset' },
  setPassword: { en: 'Set password', id: 'Simpan password' },
  saving: { en: 'Saving…', id: 'Menyimpan…' },
  minChars: { en: 'At least 8 characters.', id: 'Minimal 8 karakter.' },
};

const button = `${btnPrimary} w-full py-3`;

// Controlled, so React's reset after a failed action does not wipe what the user typed.
function EmailField() {
  const [email, setEmail] = useState('');
  return (
    <div>
      <label htmlFor="email" className={fieldLabel}>Email</label>
      <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={fieldInput} />
    </div>
  );
}

function PasswordField({ autoComplete, text, hint }: { autoComplete: string; text: string; hint?: string }) {
  return (
    <div>
      <label htmlFor="password" className={fieldLabel}>{text}</label>
      <input id="password" name="password" type="password" autoComplete={autoComplete} minLength={8} required className={fieldInput} />
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function LoginForm() {
  const lang = useLang();
  const [state, action, pending] = useActionState(loginAction, {});
  return (
    <form action={action} className="space-y-5">
      <EmailField />
      <PasswordField autoComplete="current-password" text={t.password[lang]} />
      <Feedback state={state} />
      <button disabled={pending} className={button}>{pending ? t.signingIn[lang] : t.signIn[lang]}</button>
      <div className="flex justify-between text-sm">
        <Link href="/register" className="font-medium text-carbon underline">{t.createAccount[lang]}</Link>
        <Link href="/forgot" className="text-muted hover:text-print">{t.forgot[lang]}</Link>
      </div>
    </form>
  );
}

export function RegisterForm() {
  const lang = useLang();
  const [state, action, pending] = useActionState(registerAction, {});
  return (
    <form action={action} className="space-y-5">
      <EmailField />
      <PasswordField autoComplete="new-password" text={t.password[lang]} hint={t.minChars[lang]} />
      <Feedback state={state} />
      <button disabled={pending} className={button}>{pending ? t.creating[lang] : t.createAccount[lang]}</button>
      <p className="text-sm text-muted">
        {t.already[lang]} <Link href="/login" className="font-medium text-carbon underline">{t.signIn[lang]}</Link>
      </p>
    </form>
  );
}

export function VerifyForm({ token }: { token: string }) {
  const lang = useLang();
  const [state, action, pending] = useActionState(verifyAction, {});
  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="token" value={token} />
      <Feedback state={state} />
      <button disabled={pending} className={button}>{pending ? t.verifying[lang] : t.verify[lang]}</button>
    </form>
  );
}

export function ResendVerificationButton() {
  const lang = useLang();
  const [state, action, pending] = useActionState(resendVerificationAction, {});
  return (
    <form action={action} className="space-y-3">
      <Feedback state={state} />
      <button disabled={pending} className={button}>{pending ? t.sending[lang] : t.resend[lang]}</button>
    </form>
  );
}

export function ForgotForm() {
  const lang = useLang();
  const [state, action, pending] = useActionState(forgotAction, {});
  return (
    <form action={action} className="space-y-5">
      <EmailField />
      <Feedback state={state} />
      <button disabled={pending} className={button}>{pending ? t.sending[lang] : t.sendReset[lang]}</button>
    </form>
  );
}

export function ResetForm({ token }: { token: string }) {
  const lang = useLang();
  const [state, action, pending] = useActionState(resetAction, {});
  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="token" value={token} />
      <PasswordField autoComplete="new-password" text={t.newPassword[lang]} hint={t.minChars[lang]} />
      <Feedback state={state} />
      <button disabled={pending} className={button}>{pending ? t.saving[lang] : t.setPassword[lang]}</button>
    </form>
  );
}
