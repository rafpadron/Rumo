import { Accessibility, BarChart3, BookOpen, ClipboardCheck, Home, MapPin, UserRound } from 'lucide-react'
import type { NavItem, PageId } from '../types'

export const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Início', title: 'Início', icon: Home, mobile: true },
  { id: 'notas', label: 'Notas', title: 'Minhas notas', icon: BarChart3, mobile: true },
  { id: 'disciplinas', label: 'Disciplinas', title: 'Minhas disciplinas', icon: BookOpen, mobile: true },
  { id: 'matricula', label: 'Matrícula', title: 'Matrícula', icon: ClipboardCheck, mobile: true },
  { id: 'perfil', label: 'Meu perfil', title: 'Meu perfil', icon: UserRound, mobile: true },
  { id: 'salas', label: 'Localizar sala', title: 'Localizar sala de aula', icon: MapPin, mobile: false },
  { id: 'acessibilidade', label: 'Acessibilidade', title: 'Acessibilidade', icon: Accessibility, mobile: false },
]

export const pageIds = navItems.map(item => item.id)

export const pageTitles = Object.fromEntries(navItems.map(item => [item.id, item.title])) as Record<PageId, string>
