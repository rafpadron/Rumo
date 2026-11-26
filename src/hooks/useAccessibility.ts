import { useCallback, useEffect, useState } from 'react'

export type FontSize = 'md' | 'lg' | 'xl'

export type A11ySettings = {
  theme: 'light' | 'dark'
  highContrast: boolean
  fontSize: FontSize
  reduceMotion: boolean
}

const STORAGE_KEY = 'educonnect-a11y'

const prefers = (query: string) => window.matchMedia?.(query).matches ?? false

// Valores iniciais respeitam as preferências do sistema operacional
function getDefaults(): A11ySettings {
  return {
    theme: prefers('(prefers-color-scheme: dark)') ? 'dark' : 'light',
    highContrast: prefers('(prefers-contrast: more)'),
    fontSize: 'md',
    reduceMotion: prefers('(prefers-reduced-motion: reduce)'),
  }
}

function load(): A11ySettings {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return { ...getDefaults(), ...JSON.parse(saved) }
  } catch {
    // se o localStorage falhar, usamos os padrões
  }
  return getDefaults()
}

export function useAccessibility() {
  const [settings, setSettings] = useState<A11ySettings>(load)

  // Aplica as configurações como data-attributes no <html>; o CSS cuida do resto
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = settings.theme
    root.dataset.contrast = settings.highContrast ? 'high' : 'normal'
    root.dataset.font = settings.fontSize
    root.dataset.motion = settings.reduceMotion ? 'reduce' : 'full'
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // ignora
    }
  }, [settings])

  const update = useCallback(<K extends keyof A11ySettings>(key: K, value: A11ySettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }, [])

  const reset = useCallback(() => setSettings(getDefaults()), [])

  return { settings, update, reset }
}
