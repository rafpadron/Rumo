import { useEffect, useRef } from 'react'
import { LogOut, ShieldCheck, X } from 'lucide-react'
import { brand } from '../data/brand'
import { navItems } from '../data/nav'
import type { PageId } from '../types'

type Props = {
  current: PageId
  open: boolean
  onClose: () => void // fechar (Esc, X ou clique fora)
  onNavigate: () => void // clicou num link do menu
  onLogout: () => void
}

export default function Sidebar({ current, open, onClose, onNavigate, onLogout }: Props) {
  const Logo = brand.logo
  const closeButton = useRef<HTMLButtonElement>(null)

  // Quando o menu abre no celular, o foco vai para o botão de fechar
  useEffect(() => {
    if (open) closeButton.current?.focus()
  }, [open])

  // Esc fecha o menu
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <>
      {/* fundo escuro: só para clique de mouse/toque, o teclado usa Esc ou o botão X */}
      {open && <div className="no-print fixed inset-0 z-40 bg-slate-950/60 lg:hidden" onClick={onClose} aria-hidden="true" />}

      {/* "invisible" quando fechado no celular: assim o teclado não "cai" em links escondidos */}
      <div
        id="sidebar"
        className={`sidebar no-print fixed inset-y-0 left-0 z-50 flex w-72 flex-col overflow-y-auto px-5 py-6 transition-[transform,visibility] duration-300 lg:visible lg:translate-x-0 ${open ? 'visible translate-x-0' : 'invisible -translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-2">
          <a href="#/dashboard" onClick={onNavigate} className="flex items-center gap-3 rounded-lg" style={{ color: 'inherit', textDecoration: 'none' }}>
            <span className="grid h-11 w-11 place-items-center rounded-2xl" style={{ background: 'var(--color-primary)', color: 'var(--color-on-primary)' }}>
              <Logo className="h-6 w-6" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-lg font-extrabold tracking-tight">{brand.name}</span>
              <span className="sidebar-muted block text-xs">{brand.tagline}</span>
            </span>
          </a>
          <button ref={closeButton} type="button" onClick={onClose} aria-label="Fechar menu" className="icon-btn lg:hidden" style={{ color: 'inherit' }}>
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Menu principal" className="mt-9">
          <p className="sidebar-muted px-2 text-xs font-bold uppercase tracking-[.18em]">Menu principal</p>
          <ul className="mt-3 space-y-1.5">
            {navItems.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <a href={`#/${id}`} onClick={onNavigate} className="nav-link" aria-current={current === id ? 'page' : undefined}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {label}
                  {id === 'matricula' && <span className="badge badge-warning ml-auto">Aberta</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto pt-8">
          <div className="mb-4 rounded-2xl border border-white/20 p-4">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full font-bold" style={{ background: 'var(--color-primary)', color: 'var(--color-on-primary)' }} aria-hidden="true">JS</div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">João Silva</p>
                <p className="sidebar-muted truncate text-xs">RA 20261234</p>
              </div>
            </div>
            <p className="sidebar-muted mt-4 flex items-center gap-2 text-xs">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Conta protegida
            </p>
          </div>
          <button type="button" onClick={onLogout} className="nav-link w-full border-0 bg-transparent text-left">
            <LogOut className="h-5 w-5" aria-hidden="true" /> Sair do sistema
          </button>
        </div>
      </div>
    </>
  )
}
