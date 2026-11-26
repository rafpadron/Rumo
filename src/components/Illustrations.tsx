// Ilustrações feitas em SVG, usando as cores do tema (por isso funcionam no claro, escuro e alto contraste).
// São decorativas: aria-hidden, o significado já está no texto ao lado.
type Props = { className?: string }

const on = { fill: 'var(--color-on-primary)' }

export function HeroIllustration({ className }: Props) {
  return (
    <svg viewBox="0 0 300 200" className={className} aria-hidden="true" focusable="false">
      <circle cx="40" cy="44" r="6" style={{ ...on, opacity: 0.5 }} />
      <circle cx="274" cy="92" r="4" style={{ ...on, opacity: 0.5 }} />
      <circle cx="30" cy="110" r="3" style={{ ...on, opacity: 0.5 }} />
      {/* notebook */}
      <rect x="60" y="45" width="180" height="110" rx="12" style={on} />
      <rect x="72" y="57" width="156" height="86" rx="6" style={{ fill: 'var(--color-primary)' }} />
      <rect x="84" y="70" width="64" height="9" rx="4.5" style={on} />
      <rect x="84" y="88" width="82" height="7" rx="3.5" style={{ ...on, opacity: 0.6 }} />
      <rect x="84" y="102" width="68" height="7" rx="3.5" style={{ ...on, opacity: 0.6 }} />
      <rect x="84" y="116" width="46" height="7" rx="3.5" style={{ ...on, opacity: 0.6 }} />
      {/* gráfico de rosca */}
      <circle cx="198" cy="102" r="20" style={{ fill: 'none', stroke: 'var(--color-on-primary)', strokeWidth: 9, opacity: 0.3 }} />
      <circle cx="198" cy="102" r="20" transform="rotate(-90 198 102)" strokeDasharray="100 126" strokeLinecap="round" style={{ fill: 'none', stroke: 'var(--color-on-primary)', strokeWidth: 9 }} />
      {/* base */}
      <path d="M40 160 h220 a10 10 0 0 1 -10 12 h-200 a10 10 0 0 1 -10 -12z" style={on} />
      {/* capelo */}
      <g transform="translate(214 0)">
        <path d="M32 6 L62 20 L32 34 L2 20Z" style={on} />
        <path d="M14 28 v13 c0 7 36 7 36 0 v-13 l-18 8z" style={{ ...on, opacity: 0.75 }} />
      </g>
    </svg>
  )
}

export function SuccessIllustration({ className }: Props) {
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true" focusable="false">
      <circle cx="80" cy="60" r="40" style={{ fill: 'var(--color-success-bg)', stroke: 'var(--color-success-text)', strokeWidth: 4 }} />
      <path d="M62 60 l13 13 l25 -27" style={{ fill: 'none', stroke: 'var(--color-success-text)', strokeWidth: 8, strokeLinecap: 'round', strokeLinejoin: 'round' }} />
      <circle cx="22" cy="28" r="5" style={{ fill: 'var(--color-primary)' }} />
      <rect x="132" y="22" width="10" height="10" rx="2" transform="rotate(20 137 27)" style={{ fill: 'var(--color-warning-text)' }} />
      <circle cx="138" cy="92" r="4" style={{ fill: 'var(--color-primary)' }} />
      <rect x="20" y="88" width="9" height="9" rx="2" transform="rotate(-20 24 92)" style={{ fill: 'var(--color-warning-text)' }} />
    </svg>
  )
}

export function EmptyIllustration({ className }: Props) {
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true" focusable="false">
      <rect x="40" y="14" width="76" height="92" rx="10" style={{ fill: 'var(--color-surface-2)', stroke: 'var(--color-border-strong)', strokeWidth: 3 }} />
      <rect x="54" y="30" width="48" height="7" rx="3.5" style={{ fill: 'var(--color-border-strong)' }} />
      <rect x="54" y="46" width="36" height="7" rx="3.5" style={{ fill: 'var(--color-border)' }} />
      <rect x="54" y="62" width="42" height="7" rx="3.5" style={{ fill: 'var(--color-border)' }} />
      <circle cx="104" cy="76" r="22" style={{ fill: 'var(--color-surface)', stroke: 'var(--color-primary)', strokeWidth: 6 }} />
      <line x1="120" y1="92" x2="138" y2="110" style={{ stroke: 'var(--color-primary)', strokeWidth: 8, strokeLinecap: 'round' }} />
    </svg>
  )
}
