'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLang } from './Lang';

const links = [
  { href: '/invoices', label: { en: 'Invoices', id: 'Invoice' } },
  { href: '/settings', label: { en: 'Settings', id: 'Pengaturan' } },
];

export function AppNav({ admin }: { admin: boolean }) {
  const lang = useLang();
  const path = usePathname();
  const items = admin ? [...links, { href: '/admin', label: { en: 'Admin', id: 'Admin' } }] : links;
  return (
    <nav className="flex gap-5">
      {items.map((l) => {
        const active = path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? 'page' : undefined}
            className={`label-print border-b-2 pb-0.5 text-[14px] ${active ? 'border-print text-print' : 'border-transparent text-ink hover:text-print'}`}
          >
            {l.label[lang]}
          </Link>
        );
      })}
    </nav>
  );
}
