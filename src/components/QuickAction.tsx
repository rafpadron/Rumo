import { ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Props = {
  icon: LucideIcon
  title: string
  description: string
  href: string
  badge?: string
}

export default function QuickAction({ icon: Icon, title, description, href, badge }: Props) {
  return (
    <a href={href} className="quick-action">
      <span className="icon-tile"><Icon className="h-5 w-5" aria-hidden="true" /></span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2 text-base font-bold">
          {title}
          {badge && <span className="badge badge-success">{badge}</span>}
        </span>
        <span className="t-muted mt-1 block text-sm">{description}</span>
      </span>
      <ArrowRight className="t-muted h-5 w-5 shrink-0" aria-hidden="true" />
    </a>
  )
}
