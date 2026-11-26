import { useEffect, useRef } from 'react'

// Fecha um menu/painel ao apertar Esc ou clicar fora.
// Com Esc o foco volta para o botão que abriu (precisa ter o atributo data-trigger).
export function useDismiss<T extends HTMLElement>(open: boolean, onClose: () => void) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        ref.current?.querySelector<HTMLElement>('[data-trigger]')?.focus()
      }
    }
    const onMouseDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onMouseDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onMouseDown)
    }
  }, [open, onClose])

  return ref
}
