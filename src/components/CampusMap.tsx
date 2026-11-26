import { buildings, floors, rooms } from '../data/campus'

// Mapa esquemático do campus (SVG). É só um apoio visual:
// o texto "Bloco / andar / passo a passo" ao lado traz a mesma informação.
const BLOCK_W = 260
const BLOCK_GAP = 320
const CELL_H = 90
const TOP = 34

export default function CampusMap({ activeRoom }: { activeRoom: string }) {
  const active = rooms[activeRoom]
  const label = active
    ? `Mapa do campus: a ${active.name} fica no ${active.building}, ${active.floor}.`
    : 'Mapa do campus'

  const all = Object.values(rooms)

  return (
    <div className="overflow-x-auto">
      <svg viewBox="0 0 620 334" role="img" aria-label={label} style={{ minWidth: '36rem', width: '100%', height: 'auto' }}>
        {buildings.map((b, bi) => (
          <g key={b}>
            <text x={20 + bi * BLOCK_GAP} y={22} fontSize="15" fontWeight="800" style={{ fill: 'var(--color-text)' }}>{b}</text>
            {floors.map((f, fi) => {
              const cellX = 20 + bi * BLOCK_GAP
              const cellY = TOP + fi * 100
              const inCell = all.filter(r => r.building === b && r.floor === f)
              return (
                <g key={f}>
                  <rect x={cellX} y={cellY} width={BLOCK_W} height={CELL_H} rx="10" style={{ fill: 'var(--color-surface)', stroke: 'var(--color-border)', strokeWidth: 2 }} />
                  <text x={cellX + 10} y={cellY + 18} fontSize="12" style={{ fill: 'var(--color-muted)' }}>{f}</text>
                  {inCell.map((r, i) => {
                    const isActive = r.name === activeRoom
                    const x = cellX + 10 + i * 125
                    const y = cellY + 28
                    return (
                      <g key={r.name}>
                        <rect
                          x={x} y={y} width="115" height="52" rx="8"
                          style={{
                            fill: isActive ? 'var(--color-primary)' : 'var(--color-surface-2)',
                            stroke: isActive ? 'var(--color-text)' : 'var(--color-border-strong)',
                            strokeWidth: isActive ? 4 : 2,
                          }}
                        />
                        <text x={x + 57.5} y={y + (isActive ? 22 : 31)} textAnchor="middle" fontSize="14" fontWeight="700" style={{ fill: isActive ? 'var(--color-on-primary)' : 'var(--color-text)' }}>{r.name}</text>
                        {isActive && <text x={x + 57.5} y={y + 40} textAnchor="middle" fontSize="12" fontWeight="700" style={{ fill: 'var(--color-on-primary)' }}>Sua aula</text>}
                      </g>
                    )
                  })}
                </g>
              )
            })}
          </g>
        ))}
        {/* entrada entre os blocos, no térreo */}
        <rect x="284" y={TOP + 2 * 100 + 25} width="52" height="40" rx="8" style={{ fill: 'var(--color-surface-2)', stroke: 'var(--color-text)', strokeWidth: 2, strokeDasharray: '4 3' }} />
        <text x="310" y={TOP + 2 * 100 + 50} textAnchor="middle" fontSize="11" fontWeight="700" style={{ fill: 'var(--color-text)' }}>Entrada</text>
      </svg>
    </div>
  )
}
