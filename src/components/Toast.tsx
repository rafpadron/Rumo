import { CheckCircle2, X } from 'lucide-react'

type Props = {
  message: string | null
  onClose: () => void
}

// A região com aria-live fica sempre na tela; só o conteúdo aparece/desaparece.
// Assim o leitor de tela anuncia a mensagem quando ela surge.
export default function Toast({ message, onClose }: Props) {
  return (
    <div className="toast-region no-print" role="status" aria-live="polite" aria-atomic="true">
      {message && (
        <div className="toast animate-float-in">
          <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{message}</span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar aviso">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
