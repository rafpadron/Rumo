import { useRef, useState } from 'react'
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, Trash2 } from 'lucide-react'
import PageHeading from '../components/PageHeading'
import { SuccessIllustration } from '../components/Illustrations'
import ProgressBar from '../components/ProgressBar'
import SubjectIcon from '../components/SubjectIcon'
import { availableSubjects, currentCredits, maxCredits } from '../data/academic'

type Step = 'escolher' | 'revisar' | 'concluida'

export default function Matricula({ onToast }: { onToast: (message: string) => void }) {
  const [selected, setSelected] = useState<string[]>([])
  const [step, setStep] = useState<Step>('escolher')
  const [error, setError] = useState('')
  const headingFocus = useRef<HTMLHeadingElement>(null)

  const selectedSubjects = availableSubjects.filter(s => selected.includes(s.code))
  const totalCredits = selectedSubjects.reduce((sum, s) => sum + s.credits, currentCredits)

  const toggle = (code: string) => {
    setError('')
    setSelected(list => (list.includes(code) ? list.filter(c => c !== code) : [...list, code]))
  }

  const goReview = () => {
    if (selected.length === 0) {
      setError('Selecione pelo menos uma disciplina para continuar.')
      return
    }
    setStep('revisar')
    // leva o foco para o título da nova etapa
    window.setTimeout(() => headingFocus.current?.focus(), 0)
  }

  const confirm = () => {
    setStep('concluida')
    onToast(`Matrícula confirmada em ${selected.length} disciplina(s).`)
    window.setTimeout(() => headingFocus.current?.focus(), 0)
  }

  const restart = () => {
    setSelected([])
    setStep('escolher')
  }

  const summary = (
    <aside aria-label="Resumo da matrícula" className="card h-fit p-5 xl:sticky xl:top-24">
      <div className="flex items-center gap-3">
        <span className="icon-tile"><ClipboardCheck className="h-5 w-5" aria-hidden="true" /></span>
        <div>
          <h2 className="text-lg font-extrabold">Resumo</h2>
          <p className="t-muted text-sm">Sua seleção atual</p>
        </div>
      </div>

      <dl className="my-5 space-y-3 border-y py-5 text-sm" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex justify-between"><dt className="t-muted">Créditos atuais</dt><dd className="font-bold">{currentCredits}</dd></div>
        <div className="flex justify-between"><dt className="t-muted">Novas disciplinas</dt><dd className="font-bold">{selected.length}</dd></div>
        <div className="flex justify-between"><dt className="t-muted">Total de créditos</dt><dd className="font-bold">{totalCredits} de {maxCredits}</dd></div>
      </dl>
      <ProgressBar value={totalCredits} max={maxCredits} label="Créditos usados do limite do semestre" />
      <p className="t-muted mt-2 text-xs">Limite do semestre: {maxCredits} créditos.</p>

      {selectedSubjects.length > 0 && step === 'escolher' && (
        <ul className="mt-4 space-y-2">
          {selectedSubjects.map(s => (
            <li key={s.code} className="flex items-center justify-between rounded-lg px-3 py-2 text-sm" style={{ background: 'var(--color-surface-2)' }}>
              <span className="truncate font-semibold">{s.name}</span>
              <button type="button" className="icon-btn" style={{ minWidth: '2.25rem', minHeight: '2.25rem' }} onClick={() => toggle(s.code)} aria-label={`Remover ${s.name}`}>
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )

  if (step === 'concluida') {
    return (
      <div>
        <PageHeading icon={ClipboardCheck} eyebrow="Período 2026.2" title="Matrícula concluída" description="Tudo certo! Veja suas novas disciplinas." />
        <section className="card p-6" aria-labelledby="sucesso">
          <SuccessIllustration className="mx-auto mb-4 h-32 w-auto" />
          <h2 id="sucesso" ref={headingFocus} tabIndex={-1} className="page-title flex items-center gap-2 text-xl font-extrabold">
            <CheckCircle2 className="h-6 w-6" style={{ color: 'var(--color-success-text)' }} aria-hidden="true" /> Matrícula confirmada
          </h2>
          <ul className="mt-4 space-y-2">
            {selectedSubjects.map(s => <li key={s.code} className="text-base"><strong>{s.name}</strong> <span className="t-muted">({s.code}) • {s.schedule}</span></li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#/disciplinas" className="btn btn-primary">Ver minhas disciplinas</a>
            <button type="button" className="btn btn-secondary" onClick={restart}>Fazer nova seleção</button>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div>
      <PageHeading icon={ClipboardCheck}
        eyebrow="Período 2026.2"
        title="Monte sua grade"
        description={step === 'escolher' ? 'Escolha as disciplinas e revise antes de confirmar.' : 'Confira sua escolha antes de confirmar.'}
        action={<span className="badge badge-success self-start"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Matrículas abertas até 5 de setembro</span>}
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <section>
          {step === 'escolher' ? (
            <fieldset>
              <legend className="mb-3 text-base font-extrabold">Passo 1 de 2: escolha as disciplinas</legend>
              <ul className="space-y-3">
                {availableSubjects.map(s => {
                  const checked = selected.includes(s.code)
                  // não deixa passar do limite de créditos (e explica o motivo na tela)
                  const blocked = !checked && totalCredits + s.credits > maxCredits
                  const inputId = `disc-${s.code}`
                  return (
                    <li key={s.code}>
                      <label htmlFor={inputId} className="choice">
                        <input id={inputId} type="checkbox" checked={checked} disabled={blocked} onChange={() => toggle(s.code)} aria-describedby={`${inputId}-info`} />
                        <SubjectIcon code={s.code} />
                        <span id={`${inputId}-info`} className="min-w-0 flex-1">
                          <span className="block text-base font-bold">{s.name}</span>
                          <span className="t-muted block text-sm">{s.code} • {s.professor} • {s.schedule} • {s.credits} créditos</span>
                          {blocked && <span className="t-danger mt-1 block text-sm font-bold">Indisponível: ultrapassa o limite de {maxCredits} créditos.</span>}
                        </span>
                        <span className={`badge ${s.vacancies <= 5 ? 'badge-warning' : 'badge-info'}`}>
                          {s.vacancies <= 5 ? `Últimas ${s.vacancies} vagas` : `${s.vacancies} vagas`}
                        </span>
                      </label>
                    </li>
                  )
                })}
              </ul>

              {error && (
                <p role="alert" className="field-error mt-4 text-base">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /> {error}
                </p>
              )}

              <button type="button" onClick={goReview} className="btn btn-primary mt-6">Continuar para revisão <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
            </fieldset>
          ) : (
            <div className="card p-5 sm:p-6">
              <h2 ref={headingFocus} tabIndex={-1} className="page-title text-lg font-extrabold">Passo 2 de 2: revisar e confirmar</h2>
              <ul className="mt-4 space-y-3">
                {selectedSubjects.map(s => (
                  <li key={s.code} className="rounded-xl border p-4" style={{ borderColor: 'var(--color-border)' }}>
                    <p className="font-bold">{s.name}</p>
                    <p className="t-muted text-sm">{s.code} • {s.professor} • {s.schedule} • {s.credits} créditos</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-semibold">Total após a matrícula: {totalCredits} créditos.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" className="btn btn-secondary" onClick={() => setStep('escolher')}><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar e editar</button>
                <button type="button" className="btn btn-primary" onClick={confirm}><CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Confirmar matrícula</button>
              </div>
            </div>
          )}
        </section>
        {summary}
      </div>
    </div>
  )
}
