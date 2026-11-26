import { useId } from 'react'
import type { LucideIcon } from 'lucide-react'

type Props = {
  icon: LucideIcon
  label: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
}

// Interruptor: é um checkbox com role="switch", então funciona com teclado (Espaço) e leitor de tela
export default function SwitchRow({ icon: Icon, label, description, checked, onChange }: Props) {
  const id = useId()
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex items-center gap-4">
        <span className="icon-tile"><Icon className="h-5 w-5" aria-hidden="true" /></span>
        <div>
          <label htmlFor={id} className="block cursor-pointer text-base font-bold">{label}</label>
          <p id={`${id}-desc`} className="t-muted mt-0.5 text-sm">{description}</p>
        </div>
      </div>
      <input
        id={id}
        type="checkbox"
        role="switch"
        className="switch"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        aria-describedby={`${id}-desc`}
      />
    </div>
  )
}
