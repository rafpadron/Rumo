import { CheckCheck } from 'lucide-react'
import type { NotificationItem } from '../types'

type Props = {
  id: string
  items: NotificationItem[]
  onMarkAllRead: () => void
}

export default function NotificationPanel({ id, items, onMarkAllRead }: Props) {
  const unread = items.filter(n => !n.read).length

  return (
    <div id={id} className="dropdown animate-float-in fixed inset-x-4 top-[4.5rem] z-50 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-80" role="region" aria-label="Notificações">
      <div className="flex items-center justify-between gap-3 border-b px-4 py-3" style={{ borderColor: 'var(--color-border)' }}>
        <h2 className="text-base font-extrabold">Notificações</h2>
        <button type="button" onClick={onMarkAllRead} disabled={unread === 0} className="btn btn-ghost" style={{ minHeight: '2.25rem', fontSize: '0.8125rem' }}>
          <CheckCheck className="h-4 w-4" aria-hidden="true" /> Marcar como lidas
        </button>
      </div>
      <ul>
        {items.map(n => (
          <li key={n.id} className="border-b px-4 py-3 last:border-b-0" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-2">
              <p className="text-sm font-bold">{n.title}</p>
              {!n.read && <span className="badge badge-info">Nova</span>}
            </div>
            <p className="t-muted mt-0.5 text-sm">{n.text}</p>
            <p className="t-muted mt-1 text-xs">{n.time}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
