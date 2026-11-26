import type { ReactNode } from 'react'

type Option<T extends string> = {
  value: T
  label: string
  description?: string
  icon?: ReactNode // ícone ou prévia visual da opção
}

type Props<T extends string> = {
  legend: string
  name: string
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
}

// Grupo de radios dentro de <fieldset>. As setas do teclado já funcionam de graça.
export default function ChoiceGroup<T extends string>({ legend, name, value, options, onChange }: Props<T>) {
  return (
    <fieldset>
      <legend className="mb-3 text-base font-extrabold">{legend}</legend>
      <div className="grid gap-3 sm:grid-cols-3">
        {options.map(option => (
          <label key={option.value} className="choice">
            <input type="radio" name={name} value={option.value} checked={value === option.value} onChange={() => onChange(option.value)} />
            {option.icon && <span className="icon-tile" aria-hidden="true">{option.icon}</span>}
            <span>
              <span className="block font-bold">{option.label}</span>
              {option.description && <span className="t-muted block text-sm">{option.description}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
