import { AlertCircle, BarChart3, BookOpen, CalendarDays, CircleHelp, ClipboardCheck, Clock3, MapPin, ArrowRight, Sparkles, TrendingUp, UserRound } from 'lucide-react'
import EventItem from '../components/EventItem'
import GradeRow from '../components/GradeRow'
import { HeroIllustration } from '../components/Illustrations'
import MetricCard from '../components/MetricCard'
import QuickAction from '../components/QuickAction'
import { currentSemester, events, grades, pendings, previousSemesterGrades, subjects } from '../data/academic'
import { average, formatGrade, formatSigned } from '../utils/format'

export default function Dashboard({ onToast }: { onToast: (message: string) => void }) {
  const mean = average(grades.map(g => g.grade))
  const diff = mean - average(previousSemesterGrades.map(g => g.grade))
  const credits = subjects.reduce((sum, s) => sum + s.credits, 0)
  const attendance = Math.round(average(subjects.map(s => s.attendance)))

  return (
    <div className="space-y-6">
      <section className="hero" aria-labelledby="page-title">
        <div className="relative flex items-center justify-between gap-6">
        <div className="max-w-xl animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-current px-3 py-1.5 text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Semestre {currentSemester}
          </p>
          <h1 id="page-title" tabIndex={-1} className="page-title text-2xl font-extrabold tracking-tight sm:text-3xl">Olá, João!</h1>
          <p className="mt-2 text-base leading-7">Acompanhe suas notas, aulas e prazos.</p>
          <a href="#/notas" className="btn btn-inverse mt-6">Ver meu desempenho <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
        </div>
        <HeroIllustration className="hidden h-44 w-auto shrink-0 md:block" />
        </div>
      </section>

      {/* Problema do diagnóstico: pendências com pouca prioridade visual -> agora ficam no topo, com prazo explícito */}
      <section className="card p-5 sm:p-6" aria-labelledby="pendencias-title">
        <div className="mb-4 flex items-center gap-3">
          <span className="icon-tile tone-warning"><AlertCircle className="h-5 w-5" aria-hidden="true" /></span>
          <div>
            <h2 id="pendencias-title" className="text-lg font-extrabold">Pendências e prazos</h2>
            <p className="t-muted text-sm">{pendings.length} itens em aberto</p>
          </div>
        </div>
        <ul className="space-y-3">
          {pendings.map(p => (
            <li key={p.id} className={`pending ${p.priority === 'alta' ? 'pending-high' : ''}`}>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-extrabold">{p.title}</h3>
                  {p.priority === 'alta'
                    ? <span className="badge badge-danger"><AlertCircle className="h-3.5 w-3.5" aria-hidden="true" /> Prazo próximo</span>
                    : <span className="badge badge-warning"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" /> Em aberto</span>}
                </div>
                <p className="t-muted mt-1 text-sm">{p.detail}</p>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-bold">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  Prazo: <time dateTime={p.deadline}>{p.deadlineLabel}</time>
                </p>
              </div>
              <a href={p.href} className="btn btn-primary">{p.action} <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Resumo do semestre" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Média geral" value={formatGrade(mean)} detail={`${formatSigned(diff)} em relação ao semestre anterior`} icon={TrendingUp} semester={currentSemester} href="#/notas" linkLabel="Ver notas" />
        <MetricCard label="Disciplinas" value={String(subjects.length)} detail={`${credits} créditos matriculados`} icon={BookOpen} tone="success" semester={currentSemester} href="#/disciplinas" linkLabel="Ver disciplinas" />
        <MetricCard label="Frequência" value={`${attendance}%`} detail="Média de todas as disciplinas" icon={Clock3} semester={currentSemester} href="#/disciplinas" linkLabel="Ver por disciplina" />
        <MetricCard label="Pendências" value={String(pendings.length)} detail="1 atividade • 1 matrícula" icon={AlertCircle} tone="warning" semester={currentSemester} />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_.8fr]">
        <section className="card p-5 sm:p-6" aria-labelledby="acoes-title">
          <h2 id="acoes-title" className="text-lg font-extrabold">Ações rápidas</h2>
          
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <QuickAction icon={BarChart3} title="Consultar notas" description="Veja seu desempenho" href="#/notas" />
            <QuickAction icon={BookOpen} title="Ver disciplinas" description="Horários e professores" href="#/disciplinas" />
            <QuickAction icon={ClipboardCheck} title="Fazer matrícula" description="Escolha suas disciplinas" href="#/matricula" badge="Aberta" />
            <QuickAction icon={MapPin} title="Encontrar minha sala" description="Veja onde será a aula" href="#/salas" />
            <QuickAction icon={UserRound} title="Atualizar perfil" description="Mantenha seus dados em dia" href="#/perfil" />
          </div>
        </section>

        <section className="card p-5 sm:p-6" aria-labelledby="eventos-title">
          <h2 id="eventos-title" className="text-lg font-extrabold">Próximos eventos</h2>
          
          <ul className="mt-3">
            {events.map(ev => <EventItem key={ev.id} event={ev} />)}
          </ul>
        </section>
      </div>

      <section className="card" aria-labelledby="resumo-notas-title">
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 id="resumo-notas-title" className="text-lg font-extrabold">Resumo das notas</h2>
            
          </div>
          <a href="#/notas" className="link text-sm">Ver todas as notas</a>
        </div>
        <ul>
          {grades.slice(0, 4).map(g => (
            <GradeRow key={g.code} grade={g} />
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6" style={{ background: 'var(--color-primary-soft)', border: '1px solid var(--color-border)' }} aria-labelledby="ajuda-title">
        <div className="flex gap-3">
          <CircleHelp className="t-primary mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
          <div>
            <h2 id="ajuda-title" className="text-base font-extrabold">Precisa de ajuda?</h2>
            <p className="t-muted mt-1 text-sm">Fale com a central de atendimento.</p>
          </div>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => onToast('Central de ajuda: em breve você poderá abrir um chamado.')}>Central de ajuda</button>
      </section>
    </div>
  )
}
