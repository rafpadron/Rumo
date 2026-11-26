import { useState } from 'react'
import { BookOpen, Search } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import PageHeading from '../components/PageHeading'
import SubjectCard from '../components/SubjectCard'
import { subjects } from '../data/academic'

export default function Disciplinas() {
  const [search, setSearch] = useState('')

  const list = subjects.filter(s =>
    `${s.name} ${s.code} ${s.professor}`.toLowerCase().includes(search.trim().toLowerCase()),
  )

  return (
    <div>
      <PageHeading icon={BookOpen}
        eyebrow="Grade curricular"
        title="Minhas disciplinas"
        description="Horários, professores e andamento."
        action={
          <div className="sm:w-72">
            <label htmlFor="busca" className="mb-1 block text-sm font-bold">Buscar disciplina</label>
            <div className="relative">
              <Search className="t-muted pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden="true" />
              <input id="busca" type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Nome, código ou professor" className="input has-icon" autoComplete="off" />
            </div>
          </div>
        }
      />

      <p role="status" className="t-muted mb-4 text-sm">{list.length} {list.length === 1 ? 'disciplina encontrada' : 'disciplinas encontradas'}</p>

      {list.length === 0 ? (
        <EmptyState title="Nenhuma disciplina encontrada" text={`Não achamos nada para "${search}". Confira se digitou o nome, o código ou o professor corretamente.`} />
      ) : (
        <ul className="grid gap-4 lg:grid-cols-2">
          {list.map((s, i) => <li key={s.code}><SubjectCard subject={s} delay={i * 60} /></li>)}
        </ul>
      )}
    </div>
  )
}
