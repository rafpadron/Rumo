import { useCallback, useEffect, useRef, useState } from 'react'

export function useToast() {
  const [message, setMessage] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)

  const closeToast = useCallback(() => {
    window.clearTimeout(timer.current)
    setMessage(null)
  }, [])

  const showToast = useCallback((text: string) => {
    window.clearTimeout(timer.current) // evita que um aviso antigo apague o novo
    setMessage(text)
    timer.current = window.setTimeout(() => setMessage(null), 6000)
  }, [])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return { message, showToast, closeToast }
}
