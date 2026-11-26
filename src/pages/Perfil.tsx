import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { AlertCircle, MapPin, Mail, Pencil, Phone, Settings, User } from 'lucide-react'
import Field from '../components/Field'
import PageHeading from '../components/PageHeading'

type FormState = { name: string; email: string; phone: string; city: string }
type Errors = Partial<Record<keyof FormState, string>>

const initialData: FormState = {
  name: 'João Silva',
  email: 'joao.silva@email.com',
  phone: '(11) 99999-8888',
  city: 'São Paulo',
}

const fieldIds: Record<keyof FormState, string> = {
  name: 'perfil-nome',
  email: 'perfil-email',
  phone: 'perfil-telefone',
  city: 'perfil-cidade',
}

// Mensagens de erro dizem o que está errado E como corrigir
function validate(form: FormState): Errors {
  const errors: Errors = {}
  if (form.name.trim().length < 3) errors.name = 'Informe seu nome completo (mínimo de 3 letras).'
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Digite um e-mail válido, por exemplo: nome@email.com.'
  const digits = form.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 11) errors.phone = 'Digite o telefone com DDD, por exemplo: (11) 99999-8888.'
  if (!form.city.trim()) errors.city = 'Informe a cidade onde você mora.'
  return errors
}

export default function Perfil({ onToast }: { onToast: (message: string) => void }) {
  const [saved, setSaved] = useState<FormState>(initialData) // últimos dados salvos
  const [form, setForm] = useState<FormState>(initialData)
  const [submitted, setSubmitted] = useState(false)
  const summaryRef = useRef<HTMLDivElement>(null)

  // só mostra erros depois da primeira tentativa de salvar
  const errors: Errors = submitted ? validate(form) : {}
  const errorList = Object.entries(errors) as [keyof FormState, string][]

  const update = (key: keyof FormState, value: string) => setForm(f => ({ ...f, [key]: value }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const found = validate(form)
    if (Object.keys(found).length > 0) {
      // espera renderizar o resumo e leva o foco até ele
      window.setTimeout(() => summaryRef.current?.focus(), 0)
      return
    }
    setSaved(form)
    setSubmitted(false)
    onToast('Perfil atualizado com sucesso!')
  }

  const restore = () => {
    setForm(saved)
    setSubmitted(false)
  }

  return (
    <div>
      <PageHeading icon={User} eyebrow="Conta acadêmica" title="Meu perfil" description="Mantenha seus dados de contato em dia." />

      <div className="grid gap-6 xl:grid-cols-[300px_1fr]">
        <section className="card h-fit p-6 text-center" aria-label="Resumo do aluno">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full text-2xl font-extrabold" style={{ background: 'var(--color-primary)', color: 'var(--color-on-primary)' }} aria-hidden="true">JS</div>
          <h2 className="mt-4 text-lg font-extrabold">{saved.name}</h2>
          <p className="t-muted mt-1 text-sm">RA 20261234</p>
          <div className="mt-5 rounded-xl p-3 text-left text-sm" style={{ background: 'var(--color-surface-2)' }}>
            <p className="font-bold">Curso</p>
            <p className="t-muted mt-1">Sistemas de Informação</p>
          </div>
          <button type="button" onClick={() => onToast('Seletor de foto aberto.')} className="btn btn-secondary mt-4 w-full"><Pencil className="h-4 w-4" aria-hidden="true" /> Alterar foto</button>
        </section>

        <form onSubmit={handleSubmit} noValidate className="card p-5 sm:p-7" aria-labelledby="dados-title">
          <div className="flex items-center gap-3 border-b pb-5" style={{ borderColor: 'var(--color-border)' }}>
            <span className="icon-tile"><User className="h-5 w-5" aria-hidden="true" /></span>
            <div>
              <h2 id="dados-title" className="text-lg font-extrabold">Dados pessoais</h2>
              <p className="t-muted text-sm">Todos os campos são obrigatórios.</p>
            </div>
          </div>

          {errorList.length > 0 && (
            <div ref={summaryRef} tabIndex={-1} role="alert" className="mt-5 rounded-xl border-2 p-4" style={{ borderColor: 'var(--color-danger-text)', background: 'var(--color-danger-bg)' }}>
              <p className="t-danger flex items-center gap-2 font-extrabold">
                <AlertCircle className="h-5 w-5" aria-hidden="true" /> Corrija {errorList.length === 1 ? '1 campo' : `${errorList.length} campos`} para salvar:
              </p>
              <ul className="mt-2 list-disc pl-6 text-sm">
                {errorList.map(([key, message]) => (
                  <li key={key}>
                    {/* botão (e não link com #) para não conflitar com o roteamento por hash */}
                    <button type="button" className="link" style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', textAlign: 'left' }} onClick={() => document.getElementById(fieldIds[key])?.focus()}>
                      {message}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field id={fieldIds.name} label="Nome completo" icon={User} value={form.name} onChange={v => update('name', v)} autoComplete="name" error={errors.name} />
            <Field id={fieldIds.email} label="E-mail" icon={Mail} type="email" value={form.email} onChange={v => update('email', v)} autoComplete="email" error={errors.email} />
            <Field id={fieldIds.phone} label="Telefone" icon={Phone} type="tel" inputMode="tel" value={form.phone} onChange={v => update('phone', v)} autoComplete="tel" hint="Com DDD. Exemplo: (11) 99999-8888" error={errors.phone} />
            <Field id={fieldIds.city} label="Cidade" icon={MapPin} value={form.city} onChange={v => update('city', v)} autoComplete="address-level2" error={errors.city} />
          </div>

          <div className="mt-8 flex flex-col justify-end gap-3 border-t pt-5 sm:flex-row" style={{ borderColor: 'var(--color-border)' }}>
            <button type="button" onClick={restore} className="btn btn-ghost">Restaurar dados salvos</button>
            <button type="submit" className="btn btn-primary">Salvar alterações</button>
          </div>
        </form>
      </div>

      <section className="card mt-6 p-5 sm:p-6" aria-labelledby="seguranca-title">
        <div className="flex items-center gap-3">
          <span className="icon-tile"><Settings className="h-5 w-5" aria-hidden="true" /></span>
          <div>
            <h2 id="seguranca-title" className="text-lg font-extrabold">Segurança</h2>
            <p className="t-muted text-sm">Gerencie as configurações de acesso.</p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={() => onToast('Fluxo de troca de senha iniciado.')} className="quick-action text-left" style={{ display: 'block', cursor: 'pointer', font: 'inherit', color: 'inherit' }}>
            <span className="block text-base font-bold">Alterar senha</span>
            <span className="t-muted mt-1 block text-sm">Atualize sua senha de acesso.</span>
          </button>
          <button type="button" onClick={() => onToast('Você tem 1 dispositivo conectado agora.')} className="quick-action text-left" style={{ display: 'block', cursor: 'pointer', font: 'inherit', color: 'inherit' }}>
            <span className="block text-base font-bold">Sessões ativas</span>
            <span className="t-muted mt-1 block text-sm">1 dispositivo conectado agora.</span>
          </button>
        </div>
      </section>
    </div>
  )
}
