import { EmptyIllustration } from './Illustrations'

export default function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="card flex flex-col items-center p-8 text-center">
      <EmptyIllustration className="h-28 w-auto" />
      <p className="mt-3 text-lg font-extrabold">{title}</p>
      <p className="t-muted mt-1 max-w-sm text-sm">{text}</p>
    </div>
  )
}
