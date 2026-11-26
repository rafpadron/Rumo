import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

type Props = {
  icon: LucideIcon
  eyebrow?: string
  title: string
  description: string
  action?: ReactNode
}

// O h1 recebe o foco quando a página muda (ver App.tsx), por isso o id e o tabIndex
export default function PageHeading({ icon: Icon, eyebrow, title, description, action }: Props) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-4">
        <span className="icon-tile h-12 w-12 sm:h-14 sm:w-14"><Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" /></span>
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 id="page-title" tabIndex={-1} className="page-title mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
          <p className="t-muted mt-2 max-w-2xl text-base leading-7">{description}</p>
        </div>
      </div>
      {action}
    </div>
  )
}
