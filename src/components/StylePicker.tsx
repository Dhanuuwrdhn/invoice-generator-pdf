'use client';

import { COLOR_PRESETS, FONT_CSS, FONTS } from '@/lib/invoices/style';
import type { FontChoice } from '@/types/invoice';
import { fieldLabel } from './Kuitansi';
import { useLang } from './Lang';

const t = {
  font: { en: 'PDF font', id: 'Font PDF' },
  color: { en: 'PDF colour', id: 'Warna PDF' },
  custom: { en: 'Custom colour', id: 'Warna sendiri' },
};

// The user's own letterhead: font and colour lead on their PDF, not ours.
export function StylePicker({
  font,
  color,
  onFont,
  onColor,
}: {
  font: FontChoice;
  color: string;
  onFont: (f: FontChoice) => void;
  onColor: (c: string) => void;
}) {
  const lang = useLang();
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <fieldset>
        <legend className={fieldLabel}>{t.font[lang]}</legend>
        <div className="mt-1 grid grid-cols-3 gap-2">
          {FONTS.map((f) => {
            const active = font === f.value;
            return (
              <button
                type="button"
                key={f.value}
                aria-pressed={active}
                onClick={() => onFont(f.value)}
                className={`border px-3 py-2 text-left transition-colors ${active ? 'border-carbon bg-white text-carbon' : 'border-rule-strong text-ink hover:border-carbon'}`}
              >
                <span className="block text-xl leading-tight" style={{ fontFamily: FONT_CSS[f.value] }}>Aa</span>
                <span className="block text-[13px] font-medium">{f.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>
      <fieldset>
        <legend className={fieldLabel}>{t.color[lang]}</legend>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          {COLOR_PRESETS.map((c) => {
            const active = color.toUpperCase() === c.value.toUpperCase();
            return (
              <button
                type="button"
                key={c.value}
                title={c.label}
                aria-label={c.label}
                aria-pressed={active}
                onClick={() => onColor(c.value)}
                className={`h-9 w-9 border-2 transition-transform ${active ? 'scale-110 border-ink' : 'border-transparent hover:scale-105'}`}
                style={{ backgroundColor: c.value }}
              />
            );
          })}
          <label className="relative flex h-9 cursor-pointer items-center gap-2 border border-dashed border-rule-strong px-2 text-[13px] text-muted hover:border-carbon">
            <span className="h-5 w-5" style={{ backgroundColor: color }} />
            {t.custom[lang]}
            <input
              type="color"
              value={color}
              onChange={(e) => onColor(e.target.value.toUpperCase())}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </label>
          <span className="tnum text-xs text-muted">{color.toUpperCase()}</span>
        </div>
      </fieldset>
    </div>
  );
}
