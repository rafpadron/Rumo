import { Binary, BookOpen, Brain, Calculator, Cloud, Code2, Cpu, Database, Globe, Languages, Monitor, Network, Palette, Puzzle, ShieldCheck, Smartphone, Wifi, Workflow } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// Cada disciplina ganha um ícone para reconhecer rápido, sem precisar ler o nome
const icons: Record<string, LucideIcon> = {
  WEB301: Globe, BD204: Database, ENG210: Workflow, UX110: Palette, ED202: Network, AC101: Cpu,
  CLD310: Cloud, SEC320: ShieldCheck, MOB305: Smartphone, IA401: Brain,
  POO201: Code2, RED105: Wifi, MAT102: Calculator, ALG101: Binary,
  INT100: Monitor, LOG100: Puzzle, ING101: Languages, CAL101: Calculator,
}

export const subjectIcon = (code: string): LucideIcon => icons[code] ?? BookOpen
