import { useId, useState } from 'react'
import { CalendarClock, CalendarDays, MapPin, Navigation, UserRound } from 'lucide-react'
import ProgressBar from './ProgressBar'
import SubjectIcon from './SubjectIcon'
import type { Subject } from '../types'

export default function SubjectCard({ subject: s, delay = 0 }: { subject: Subject; delay?: number }) {
  const [showNext, setShowNext] = useState(false)
  const panelId = useId()

  return (
    <article style={{ animationDelay: `${delay}ms` }} className="card animate-fade-up p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <SubjectIcon code={s.code} />
        <div>
          <h3 className="text-lg font-extrabold">{s.name}</h3>
          <p className="t-muted text-sm font-semibold">{s.code} • {s.credits} créditos</p>
        </div>
      </div>

      <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
        <div className="flex items-center gap-2"><dt className="sr-only">Professor</dt><UserRound className="t-muted h-4 w-4" aria-hidden="true" /><dd>{s.professor}</dd></div>
        <div className="flex items-center gap-2"><dt className="sr-only">Horário</dt><CalendarDays className="t-muted h-4 w-4" aria-hidden="true" /><dd>{s.schedule}</dd></div>
        <div className="flex items-center gap-2"><dt className="sr-only">Sala</dt><MapPin className="t-muted h-4 w-4" aria-hidden="true" /><dd>{s.room}</dd></div>
      </dl>

      <div className="mt-5 space-y-4">
        <div>
          <div className="mb-2 flex justify-between text-sm font-bold"><span className="t-muted">Progresso do semestre</span><span>{s.progress}%</span></div>
          <ProgressBar value={s.progress} label={`Progresso em ${s.name}`} />
        </div>
        <div>
          <div className="mb-2 flex justify-between text-sm font-bold"><span className="t-muted">Frequência</span><span>{s.attendance}%</span></div>
          <ProgressBar value={s.attendance} label={`Frequência em ${s.name}`} />
        </div>
      </div>

      {/* duas ações com ícone: ir para o mapa e ver o tema da próxima aula */}
      <div className="mt-5 grid grid-cols-2 gap-3 border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
        <a href={`#/salas/${s.code}`} className="btn btn-secondary h-auto flex-col gap-1 py-2 text-xs" aria-label={`Como chegar à ${s.room}, disciplina ${s.name}`}>
          <Navigation className="h-6 w-6" aria-hidden="true" />
          Como chegar
        </a>
        <button
          type="button"
          className="btn btn-secondary h-auto flex-col gap-1 py-2 text-xs"
          onClick={() => setShowNext(v => !v)}
          aria-expanded={showNext}
          aria-controls={panelId}
          aria-label={`Próxima aula de ${s.name}`}
        >
          <CalendarClock className="h-6 w-6" aria-hidden="true" />
          Próxima aula
        </button>
      </div>

      {showNext && (
        <p id={panelId} className="animate-float-in mt-3 flex items-start gap-2 rounded-xl p-3 text-sm font-semibold" style={{ background: 'var(--color-primary-soft)', color: 'var(--color-primary-text)' }}>
          <CalendarClock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {s.nextTopic}
        </p>
      )}
    </article>
  )
}
