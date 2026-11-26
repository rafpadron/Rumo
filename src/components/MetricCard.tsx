import type { LucideIcon } from 'lucide-react'

type Props = {
  label: string
  value: string
  detail: string
  icon: LucideIcon
  tone?: 'primary' | 'success' | 'warning' | 'danger'
  semester?: string
  href?: string
  linkLabel?: string
}

// Card de métrica reutilizável (classe .metric-card no CSS)
export default function MetricCard({ label, value, detail, icon: Icon, tone = 'primary', semester, href, linkLabel }: Props) {
  return (
    <div className="metric-card animate-fade-up">
      <div className="flex items-center justify-between">
        <span className={`icon-tile tone-${tone}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
        {semester && <span className="t-muted text-xs font-bold">{semester}</span>}
      </div>
      <p className="t-muted mt-4 text-sm font-semibold">{label}</p>
      <p className="mt-1 text-3xl font-extrabold tracking-tight">{value}</p>
      <p className="t-muted mt-1 text-sm">{detail}</p>
      {href && <a href={href} className="link mt-3 inline-block text-sm">{linkLabel}</a>}
    </div>
  )
}
