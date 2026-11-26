import { useEffect, useState } from 'react'
import { pageIds } from '../data/nav'
import type { PageId } from '../types'

type Route = { page: PageId; param?: string }

// Lê a página a partir do hash da URL (ex: #/notas ou #/salas/WEB301).
// Assim o botão "voltar" do navegador funciona e os itens do menu são links de verdade.
function parseHash(): Route | null {
  const [first, param] = window.location.hash.replace(/^#\/?/, '').split('/')
  return pageIds.includes(first as PageId) ? { page: first as PageId, param } : null
}

export function usePage(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash() ?? { page: 'dashboard' })

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash()
      if (next) setRoute(next)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}
