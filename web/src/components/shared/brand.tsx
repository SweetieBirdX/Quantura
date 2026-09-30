export function Brand({ compact = false }: { compact?: boolean }) {
  return <span className="brand">
    <svg viewBox="0 0 40 40" width="37" height="37" aria-hidden="true">
      <path d="M27 8H14L7 20l7 12h13l-7-12 7-12Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="m25 28 7 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
    {!compact && <span className="brand-name">QUANTURA<span>DEMO</span></span>}
  </span>
}
