type Props = {
  value: number
  max?: number
  label: string // lido por leitores de tela
}

export default function ProgressBar({ value, max = 100, label }: Props) {
  const percent = Math.min(100, Math.round((value / max) * 100))
  return (
    <div className="progress" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
      <span style={{ width: `${percent}%` }} />
    </div>
  )
}
