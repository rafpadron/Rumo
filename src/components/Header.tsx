import { forwardRef, useState } from 'react'
import { Bell, CalendarDays, Menu, Moon, Sun } from 'lucide-react'
import NotificationPanel from './NotificationPanel'
import { initialNotifications, semesters } from '../data/academic'
import { brand } from '../data/brand'
import { useDismiss } from '../hooks/useDismiss'

type Props = {
  semester: string
  onSemesterChange: (value: string) => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  onMenu: () => void
  menuOpen: boolean
}

// forwardRef para o App conseguir devolver o foco ao botão do menu quando ele fecha
const Header = forwardRef<HTMLButtonElement, Props>(function Header(
  { semester, onSemesterChange, theme, onToggleTheme, onMenu, menuOpen },
  menuButtonRef,
) {
  const [notifications, setNotifications] = useState(initialNotifications)
  const [notifOpen, setNotifOpen] = useState(false)

  const notifRef = useDismiss<HTMLDivElement>(notifOpen, () => setNotifOpen(false))

  const unread = notifications.filter(n => !n.read).length

  return (
    <header className="app-header no-print sticky top-0 z-30">
      <div className="flex h-20 items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={onMenu}
            className="icon-btn lg:hidden"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            aria-controls="sidebar"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
          <p className="t-muted text-sm font-bold">
            <span className="lg:hidden">{brand.name}</span>
            <span className="hidden lg:inline">Área do aluno</span>
          </p>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <div className="flex items-center gap-2">
            <CalendarDays className="t-primary hidden h-4 w-4 sm:block" aria-hidden="true" />
            <label htmlFor="semester" className="sr-only">Semestre</label>
            <select id="semester" value={semester} onChange={e => onSemesterChange(e.target.value)} className="input" style={{ width: 'auto', paddingRight: '0.5rem' }}>
              {semesters.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}>
            {theme === 'dark' ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
          </button>

          {/* notificações */}
          <div ref={notifRef} className="sm:relative">
            <button
              type="button"
              data-trigger
              className="icon-btn"
              onClick={() => { setNotifOpen(o => !o) }}
              aria-expanded={notifOpen}
              aria-controls="notif-panel"
              aria-label={unread > 0 ? `Notificações, ${unread} não lidas` : 'Notificações, nenhuma nova'}
            >
              <Bell className="h-5 w-5" aria-hidden="true" />
              {unread > 0 && (
                <span aria-hidden="true" className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full px-1 text-xs font-extrabold" style={{ background: 'var(--color-danger-text)', color: 'var(--color-surface)' }}>
                  {unread}
                </span>
              )}
            </button>
            {notifOpen && (
              <NotificationPanel id="notif-panel" items={notifications} onMarkAllRead={() => setNotifications(list => list.map(n => ({ ...n, read: true })))} />
            )}
          </div>
        </div>
      </div>
    </header>
  )
})

export default Header
