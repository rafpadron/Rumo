import { useMemo, useState } from 'react'
import { BarChart3, CheckCircle2, Printer, TrendingUp } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import MetricCard from '../components/MetricCard'
import PageHeading from '../components/PageHeading'
import ProgressBar from '../components/ProgressBar'
import SubjectIcon from '../components/SubjectIcon'
import StatusBadge from '../components/StatusBadge'
import { gradesBySemester } from '../data/academic'
import type { GradeStatus } from '../types'
import { average, formatGrade } from '../utils/format'

type Filter = 'Todas' | GradeStatus
type Sort = 'nome' | 'nota'

export default function Notas({ semester }: { semester: string }) {
  const [filter, setFilter] = useState<Filter>('Todas')
  const [sort, setSort] = useState<Sort>('nome')

  const all = gradesBySemester[semester] ?? []

  const shown = useMemo(() => {
    const list = all.filter(g => filter === 'Todas' || g.status === filter)
    return [...list].sort((a, b) => (sort === 'nota' ? b.grade - a.grade : a.name.localeCompare(b.name)))
  }, [all, filter, sort])

  const concluded = all.filter(g => g.status === 'Aprovado').length

  return (
    <div>
      <PageHeading icon={BarChart3}
        eyebrow={`Boletim • ${semester}`}
        title="Acompanhe seu desempenho"
        description="Notas e situação de cada disciplina."
        action={<button type="button" className="btn btn-secondary no-print self-start" onClick={() => window.print()}><Printer className="h-4 w-4" aria-hidden="true" /> Imprimir boletim</button>}
      />

      <section aria-label="Resumo do boletim" className="mb-6 grid gap-4 sm:grid-cols-3">
        <MetricCard label="Média do semestre" value={formatGrade(average(all.map(g => g.grade)))} detail={`Semestre ${semester}`} icon={TrendingUp} />
        <MetricCard label="Maior nota" value={all.length ? formatGrade(Math.max(...all.map(g => g.grade))) : '—'} detail="Melhor desempenho" icon={BarChart3} tone="success" />
        <MetricCard label="Disciplinas concluídas" value={`${concluded} / ${all.length}`} detail="Aprovadas até agora" icon={CheckCircle2} tone="success" />
      </section>

      <div className="no-print mb-4 flex flex-wrap items-end gap-4">
        <div>
          <label htmlFor="filtro-situacao" className="mb-1 block text-sm font-bold">Situação</label>
          <select id="filtro-situacao" className="input" value={filter} onChange={e => setFilter(e.target.value as Filter)}>
            <option value="Todas">Todas</option>
            <option value="Aprovado">Aprovado</option>
            <option value="Em andamento">Em andamento</option>
          </select>
        </div>
        <div>
          <label htmlFor="ordenar" className="mb-1 block text-sm font-bold">Ordenar por</label>
          <select id="ordenar" className="input" value={sort} onChange={e => setSort(e.target.value as Sort)}>
            <option value="nome">Nome da disciplina</option>
            <option value="nota">Maior nota</option>
          </select>
        </div>
        {/* anuncia para leitores de tela quando o filtro muda a lista */}
        <p role="status" className="t-muted pb-3 text-sm">{shown.length} de {all.length} disciplinas exibidas</p>
      </div>

      {shown.length === 0 ? (
        <EmptyState title="Nenhuma disciplina encontrada" text="Tente mudar o filtro de situação para ver mais resultados." />
      ) : (
        <section className="card overflow-hidden">
          {/* a região rolável é focável para quem usa só o teclado conseguir rolar a tabela no celular */}
          <div className="table-wrap" role="region" aria-label={`Tabela de notas do semestre ${semester}`} tabIndex={0}>
            <table className="data-table">
              <caption className="sr-only">Notas do semestre {semester}</caption>
              <thead>
                <tr>
                  <th scope="col">Disciplina</th>
                  <th scope="col">Situação</th>
                  <th scope="col">Professor</th>
                  <th scope="col" className="text-right">Nota</th>
                </tr>
              </thead>
              <tbody>
                {shown.map(g => (
                  <tr key={g.code}>
                    <th scope="row">
                      <span className="flex items-center gap-3">
                        <SubjectIcon code={g.code} />
                        <span>
                          <span className="block font-bold">{g.name}</span>
                          <span className="t-muted block text-sm font-normal">{g.code}</span>
                        </span>
                      </span>
                    </th>
                    <td><StatusBadge status={g.status} /></td>
                    <td>{g.professor}</td>
                    <td className="text-right">
                      <span className="text-2xl font-extrabold">{formatGrade(g.grade)}</span>
                      <div className="ml-auto mt-1 w-24"><ProgressBar value={g.grade} max={10} label={`Nota em ${g.name}`} /></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  )
}
