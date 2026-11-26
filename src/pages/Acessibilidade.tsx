import { Accessibility, Contrast, Moon, RotateCcw, Sun, Zap } from 'lucide-react'
import ChoiceGroup from '../components/ChoiceGroup'
import PageHeading from '../components/PageHeading'
import SwitchRow from '../components/SwitchRow'
import type { A11ySettings, FontSize } from '../hooks/useAccessibility'

type Props = {
  settings: A11ySettings
  onChange: <K extends keyof A11ySettings>(key: K, value: A11ySettings[K]) => void
  onReset: () => void
}

export default function Acessibilidade({ settings, onChange, onReset }: Props) {
  return (
    <div>
      <PageHeading icon={Accessibility}
        eyebrow="Preferências"
        title="Acessibilidade"
        description="Ajuste o portal do seu jeito. Fica salvo neste navegador."
        action={<button type="button" className="btn btn-secondary self-start" onClick={onReset}><RotateCcw className="h-4 w-4" aria-hidden="true" /> Restaurar padrão</button>}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="card p-5 sm:p-6">
            <ChoiceGroup
              legend="Tema"
              name="tema"
              value={settings.theme}
              onChange={v => onChange('theme', v)}
              options={[
                { value: 'light', label: 'Claro', description: 'Fundo claro', icon: <Sun className="h-5 w-5" /> },
                { value: 'dark', label: 'Escuro', description: 'Menos brilho', icon: <Moon className="h-5 w-5" /> },
              ]}
            />
          </section>

          <section className="card p-5 sm:p-6">
            <ChoiceGroup<FontSize>
              legend="Tamanho do texto"
              name="fonte"
              value={settings.fontSize}
              onChange={v => onChange('fontSize', v)}
              options={[
                { value: 'md', label: 'Normal', description: '100%', icon: <span className="font-extrabold" style={{ fontSize: '0.875rem' }}>Aa</span> },
                { value: 'lg', label: 'Grande', description: '112%', icon: <span className="font-extrabold" style={{ fontSize: '1.125rem' }}>Aa</span> },
                { value: 'xl', label: 'Muito grande', description: '125%', icon: <span className="font-extrabold" style={{ fontSize: '1.375rem' }}>Aa</span> },
              ]}
            />
          </section>

          <section className="card divide-y px-5 sm:px-6" style={{ borderColor: 'var(--color-border)' }} aria-label="Outras opções">
            <SwitchRow icon={Contrast} label="Alto contraste" description="Cores mais fortes e bordas visíveis." checked={settings.highContrast} onChange={v => onChange('highContrast', v)} />
            <SwitchRow icon={Zap} label="Reduzir animações" description="Remove movimentos e transições." checked={settings.reduceMotion} onChange={v => onChange('reduceMotion', v)} />
          </section>
        </div>

        <aside className="card h-fit p-5 sm:p-6" aria-labelledby="dicas-title">
          <h2 id="dicas-title" className="text-lg font-extrabold">Dicas de teclado</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="font-bold"><kbd>Tab</kbd> / <kbd>Shift + Tab</kbd></dt><dd className="t-muted">Avança ou volta entre links e botões.</dd></div>
            <div><dt className="font-bold">Primeiro <kbd>Tab</kbd></dt><dd className="t-muted">Mostra o link "Pular para o conteúdo".</dd></div>
            <div><dt className="font-bold"><kbd>Esc</kbd></dt><dd className="t-muted">Fecha menus e notificações.</dd></div>
            <div><dt className="font-bold"><kbd>Espaço</kbd></dt><dd className="t-muted">Marca opções e liga os interruptores.</dd></div>
            <div><dt className="font-bold"><kbd>Ctrl</kbd> + <kbd>+</kbd></dt><dd className="t-muted">Zoom do navegador. O layout se adapta até 200%.</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  )
}
