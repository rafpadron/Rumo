import type { HTMLAttributes } from 'react'
import { AlertCircle } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Props = {
  id: string
  label: string
  icon: LucideIcon
  value: string
  onChange: (value: string) => void
  type?: string
  error?: string
  hint?: string
  autoComplete?: string
  inputMode?: HTMLAttributes<HTMLInputElement>['inputMode']
}

// Campo com label de verdade, dica, mensagem de erro ligada ao input (aria-describedby) e aria-invalid
export default function Field({ id, label, icon: Icon, value, onChange, type = 'text', error, hint, autoComplete, inputMode }: Props) {
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hint ? hintId : '', error ? errorId : ''].filter(Boolean).join(' ') || undefined

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold">
        {label} <span className="t-muted font-normal">(obrigatório)</span>
      </label>
      <div className="relative">
        <Icon className="t-muted pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" aria-hidden="true" />
        <input
          id={id}
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="input has-icon"
          required
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
      </div>
      {hint && <p id={hintId} className="field-hint">{hint}</p>}
      {error && (
        <p id={errorId} className="field-error">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
