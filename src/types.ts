import type { LucideIcon } from 'lucide-react'

export type PageId = 'dashboard' | 'notas' | 'disciplinas' | 'matricula' | 'perfil' | 'salas' | 'acessibilidade'

export type NavItem = {
  id: PageId
  label: string // texto curto do menu
  title: string // título da página (h1 e <title>)
  icon: LucideIcon
  mobile: boolean // aparece na barra de baixo no celular?
}

export type GradeStatus = 'Aprovado' | 'Em andamento'

export type Grade = {
  name: string
  code: string
  grade: number
  status: GradeStatus
  professor: string
}

export type Subject = {
  name: string
  code: string
  professor: string
  schedule: string
  room: string
  credits: number
  progress: number
  attendance: number
  nextTopic: string
}

export type AvailableSubject = {
  name: string
  code: string
  professor: string
  schedule: string
  credits: number
  vacancies: number
}

export type Pending = {
  id: string
  title: string
  detail: string
  deadline: string // formato ISO, usado no <time dateTime>
  deadlineLabel: string
  priority: 'alta' | 'media'
  href: string
  action: string
}

export type AgendaEvent = {
  id: string
  iso: string
  short: string // ex: "02 SET"
  title: string
  meta: string
  urgent?: boolean
}

export type NotificationItem = {
  id: string
  title: string
  text: string
  time: string
  read: boolean
}

export type Building = 'Bloco A' | 'Bloco B'
export type Floor = 'Térreo' | '1º andar' | '2º andar'

export type RoomStep = { icon: LucideIcon; text: string }

export type Room = {
  name: string // mesmo texto usado em subject.room
  building: Building
  floor: Floor
  steps: RoomStep[] // caminho a partir da portaria
  access: string // informação de acessibilidade do trajeto
}
