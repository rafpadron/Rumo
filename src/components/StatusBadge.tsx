import { CheckCircle2, Clock3 } from 'lucide-react'
import type { GradeStatus } from '../types'

// Situação com ícone + texto (não depende só da cor)
export default function StatusBadge({ status }: { status: GradeStatus }) {
  const done = status === 'Aprovado'
  const Icon = done ? CheckCircle2 : Clock3
  return (
    <span className={`badge ${done ? 'badge-success' : 'badge-warning'}`}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {status}
    </span>
  )
}
