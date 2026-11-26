import ProgressBar from './ProgressBar'
import SubjectIcon from './SubjectIcon'
import type { Grade } from '../types'
import { formatGrade } from '../utils/format'

export default function GradeRow({ grade: g }: { grade: Grade }) {
  return (
    <li className="flex items-center gap-4 border-t px-5 py-4 sm:px-6" style={{ borderColor: 'var(--color-border)' }}>
      <SubjectIcon code={g.code} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-bold">{g.name}</p>
        <div className="mt-2 max-w-xs"><ProgressBar value={g.grade} max={10} label={`Nota em ${g.name}`} /></div>
      </div>
      <p className="text-xl font-extrabold"><span className="sr-only">Nota: </span>{formatGrade(g.grade)}</p>
    </li>
  )
}
