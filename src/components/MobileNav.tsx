import { navItems } from '../data/nav'
import type { PageId } from '../types'

export default function MobileNav({ current }: { current: PageId }) {
  return (
    <nav aria-label="Menu rápido" className="mobile-nav no-print fixed inset-x-0 bottom-0 z-40 px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 lg:hidden">
      <ul className="mx-auto flex max-w-lg items-center justify-around">
        {navItems.filter(item => item.mobile).map(({ id, label, icon: Icon }) => (
          <li key={id}>
            <a href={`#/${id}`} className="mobile-nav-link" aria-current={current === id ? 'page' : undefined}>
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
