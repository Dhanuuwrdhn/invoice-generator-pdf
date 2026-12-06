import { cookies } from 'next/headers';

export type Lang = 'en' | 'id';
export type Copy = Record<Lang, string>;

// UI language lives in a cookie so server components render it too. Default: Indonesian.
export async function getLang(): Promise<Lang> {
  return (await cookies()).get('lang')?.value === 'en' ? 'en' : 'id';
}
