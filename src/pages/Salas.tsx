import { useEffect, useRef } from 'react'
import { Accessibility, Building2, CalendarDays, Layers, MapPin } from 'lucide-react'
import CampusMap from '../components/CampusMap'
import PageHeading from '../components/PageHeading'
import SubjectIcon from '../components/SubjectIcon'
import { rooms } from '../data/campus'
import { subjects } from '../data/academic'

// selectedCode vem da URL (#/salas/WEB301); se não existir, usa a primeira disciplina
export default function Salas({ selectedCode }: { selectedCode?: string }) {
  const selected = subjects.find(s => s.code.toLowerCase() === selectedCode?.toLowerCase()) ?? subjects[0]
  const room = rooms[selected.room]

  const headingRef = useRef<HTMLHeadingElement>(null)
  const previousCode = useRef(selected.code)

  // quando a pessoa escolhe outra aula, o foco vai para o resultado (leitor de tela anuncia)
  useEffect(() => {
    if (previousCode.current !== selected.code) {
      previousCode.current = selected.code
      headingRef.current?.focus()
    }
  }, [selected.code])

  return (
    <div>
      <PageHeading icon={MapPin}
        eyebrow="Campus"
        title="Encontre sua sala"
        description="Escolha a disciplina e veja como chegar."
      />

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <nav aria-label="Minhas aulas" className="card h-fit p-3">
          <h2 className="px-2 py-2 text-base font-extrabold">Minhas aulas</h2>
          <ul className="space-y-1">
            {subjects.map(s => {
              const isSelected = s.code === selected.code
              return (
                <li key={s.code}>
                  <a
                    href={`#/salas/${s.code}`}
                    aria-current={isSelected ? 'true' : undefined}
                    className="quick-action"
                    style={isSelected ? { borderColor: 'var(--color-primary)', background: 'var(--color-primary-soft)', borderWidth: 2 } : undefined}
                  >
                    <SubjectIcon code={s.code} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold">{s.name}</span>
                      <span className="t-muted block text-sm">{s.schedule} • {s.room}</span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="space-y-6">
          <section className="card p-5 sm:p-6" aria-labelledby="sala-titulo">
            <div className="flex items-center gap-4">
              <SubjectIcon code={selected.code} className="h-14 w-14" />
              <div>
                <p className="t-muted text-sm font-semibold">{selected.name} • {selected.code}</p>
                <h2 id="sala-titulo" ref={headingRef} tabIndex={-1} className="page-title text-2xl font-extrabold">{room.name}</h2>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="badge badge-info"><Building2 className="h-3.5 w-3.5" aria-hidden="true" /> {room.building}</span>
              <span className="badge badge-info"><Layers className="h-3.5 w-3.5" aria-hidden="true" /> {room.floor}</span>
              <span className="badge badge-neutral" style={{ border: '1px solid var(--color-border-strong)' }}><CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> {selected.schedule}</span>
            </div>

            <h3 className="mt-6 text-base font-extrabold">Como chegar</h3>
            <ol className="mt-3 space-y-3">
              {room.steps.map((step, i) => {
                const StepIcon = step.icon
                return (
                  <li key={step.text} className="flex items-center gap-3">
                    <span className="icon-tile" style={{ width: '2.5rem', height: '2.5rem' }}><StepIcon className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="text-base"><span className="sr-only">Passo {i + 1}: </span>{step.text}</span>
                  </li>
                )
              })}
            </ol>

            <p className="mt-5 flex items-start gap-2 rounded-xl p-3 text-sm font-semibold" style={{ background: 'var(--color-surface-2)' }}>
              <Accessibility className="t-primary mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              {room.access}
            </p>
          </section>

          <section className="card p-5 sm:p-6" aria-labelledby="mapa-titulo">
            <h2 id="mapa-titulo" className="mb-1 text-lg font-extrabold">Mapa do campus</h2>
            <p className="t-muted mb-4 text-sm">Sua sala aparece destacada.</p>
            <CampusMap activeRoom={room.name} />
          </section>
        </div>
      </div>
    </div>
  )
}
