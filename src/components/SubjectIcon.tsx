import { subjectIcon } from '../data/subjectIcons'

export default function SubjectIcon({ code, className = '' }: { code: string; className?: string }) {
  const Icon = subjectIcon(code)
  return (
    <span className={`icon-tile ${className}`}>
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  )
}
