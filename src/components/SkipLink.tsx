// Primeiro item que recebe foco ao apertar Tab: pula direto para o conteúdo principal
export default function SkipLink() {
  return (
    <a href="#main-content" className="skip-link no-print" onClick={e => {
      // não usamos o hash padrão porque ele é usado pelas páginas (#/notas)
      e.preventDefault()
      document.getElementById('main-content')?.focus()
    }}>
      Pular para o conteúdo
    </a>
  )
}
