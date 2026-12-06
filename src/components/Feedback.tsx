'use client';

import { useLang } from './Lang';

// Server actions answer in English; this shows their Indonesian version when the UI is in ID.
const ID: Record<string, string> = {
  'Something went wrong. Please try again.': 'Terjadi kesalahan. Silakan coba lagi.',
  'You are out of tokens. Ask an admin to top up your balance.': 'Token Anda habis. Minta admin untuk menambah saldo.',
  'Too many attempts. Please try again later.': 'Terlalu banyak percobaan. Coba lagi nanti.',
  'Choose an image first.': 'Pilih gambar dulu.',
  'Could not send the email. Please try again.': 'Email gagal dikirim. Silakan coba lagi.',
  'Current password is wrong.': 'Password saat ini salah.',
  'Enter a valid email and a password of at least 8 characters.': 'Masukkan email yang valid dan password minimal 8 karakter.',
  'Enter a valid email.': 'Masukkan email yang valid.',
  'Invalid email or password.': 'Email atau password salah.',
  'Invoice not found.': 'Invoice tidak ditemukan.',
  'New password must be at least 8 characters.': 'Password baru minimal 8 karakter.',
  'Password must be at least 8 characters.': 'Password minimal 8 karakter.',
  'Please wait a minute before resending.': 'Tunggu satu menit sebelum mengirim ulang.',
  'Some fields are invalid. Check the color and lengths.': 'Ada isian yang tidak valid. Periksa warna dan panjang teks.',
  'Template name is required.': 'Nama template wajib diisi.',
  'This link is invalid or has expired. Log in to request a new one.': 'Tautan ini tidak valid atau kedaluwarsa. Masuk untuk meminta yang baru.',
  'This link is invalid or has expired. Request a new one.': 'Tautan ini tidak valid atau kedaluwarsa. Minta yang baru.',
  'If that email is registered, a reset link is on its way.': 'Jika email itu terdaftar, tautan reset sedang dikirim.',
  'Logo removed.': 'Logo dihapus.',
  'Logo updated. New invoices will use it.': 'Logo diperbarui. Invoice baru akan memakainya.',
  'Password changed. Other devices have been signed out.': 'Password diganti. Perangkat lain sudah dikeluarkan.',
  'Settings saved.': 'Pengaturan tersimpan.',
  'Verification email sent.': 'Email verifikasi terkirim.',
};

export function useMsg() {
  const lang = useLang();
  return (text: string) => (lang === 'id' ? ID[text] ?? text : text);
}

export function Feedback({ state }: { state: { error?: string; message?: string } }) {
  const msg = useMsg();
  if (state.error) return <p role="alert" className="text-sm font-medium text-print">{msg(state.error)}</p>;
  if (state.message) return <p role="status" className="text-sm font-medium text-carbon">{msg(state.message)}</p>;
  return null;
}
