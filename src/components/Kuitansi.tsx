// Shared pieces of the kuitansi book world.

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-cond text-xl font-extrabold uppercase tracking-[0.02em] text-print ${className}`}>
      Invoice<span className="text-carbon">·</span>PDF
    </span>
  );
}

// Guilloche rosette, the security-print corner of a meterai, drawn as overlapping rotated ellipses.
export function Rosette({ className = '' }: { className?: string }) {
  const rings = Array.from({ length: 18 }, (_, i) => i * 10);
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="0.45">
        {rings.map((r) => (
          <ellipse key={r} rx="44" ry="17" transform={`rotate(${r})`} />
        ))}
        {rings.map((r) => (
          <ellipse key={`i${r}`} rx="24" ry="9" transform={`rotate(${r + 5})`} />
        ))}
        <circle r="46" />
        <circle r="48" strokeDasharray="1 1.6" />
      </g>
    </svg>
  );
}

export const btnPrimary =
  'inline-flex items-center justify-center gap-2 bg-print px-5 py-2.5 font-cond text-base font-bold uppercase tracking-[0.06em] text-leaf transition-colors hover:bg-print-deep disabled:cursor-wait disabled:opacity-60';
export const btnQuiet =
  'inline-flex items-center justify-center gap-2 border border-print px-4 py-2 font-cond text-sm font-bold uppercase tracking-[0.06em] text-print transition-colors hover:bg-copy-pink/50 disabled:opacity-60';
export const fieldLabel = 'label-print mb-1 block text-[12px] text-print';
export const fieldInput =
  'w-full border border-rule-strong bg-white px-3 py-2 text-[15px] text-carbon placeholder:text-muted placeholder:italic focus:border-carbon focus:outline-none';
