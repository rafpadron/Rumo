import { AlertCircle } from 'lucide-react'
import type { AgendaEvent } from '../types'

export default function EventItem({ event }: { event: AgendaEvent }) {
  return (
    <li className="flex items-center gap-3 p-3">
      <time dateTime={event.iso} className={`date-tile ${event.urgent ? 'urgent' : ''}`}>{event.short}</time>
      <div className="min-w-0">
        <p className="text-base font-bold">{event.title}</p>
        <p className="t-muted text-sm">{event.meta}</p>
        {event.urgent && (
          <p className="t-danger mt-1 flex items-center gap-1 text-sm font-bold">
            <AlertCircle className="h-4 w-4" aria-hidden="true" /> Último dia
          </p>
        )}
      </div>
    </li>
  )
}
