import { useCallback, useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import MobileNav from './components/MobileNav'
import Sidebar from './components/Sidebar'
import SkipLink from './components/SkipLink'
import Toast from './components/Toast'
import { brand } from './data/brand'
import { currentSemester } from './data/academic'
import { pageTitles } from './data/nav'
import { useAccessibility } from './hooks/useAccessibility'
import { usePage } from './hooks/usePage'
import { useToast } from './hooks/useToast'
import Acessibilidade from './pages/Acessibilidade'
import Dashboard from './pages/Dashboard'
import Disciplinas from './pages/Disciplinas'
import Matricula from './pages/Matricula'
import Notas from './pages/Notas'
import Perfil from './pages/Perfil'
import Salas from './pages/Salas'

function App() {
  const { page, param } = usePage()
  const { settings, update, reset } = useAccessibility()
  const { message, showToast, closeToast } = useToast()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [semester, setSemester] = useState(currentSemester)

  const menuButton = useRef<HTMLButtonElement>(null)
  const previousPage = useRef(page)

  // Ao trocar de página: atualiza o título da aba, volta ao topo e leva o foco para o h1.
  // Assim quem usa leitor de tela ou teclado sabe que a página mudou.
  useEffect(() => {
    document.title = `${pageTitles[page]} • ${brand.name}`
    if (previousPage.current === page) return // não rouba o foco no primeiro carregamento
    previousPage.current = page
    window.scrollTo(0, 0)
    document.getElementById('page-title')?.focus()
  }, [page])

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false)
    menuButton.current?.focus() // devolve o foco para o botão que abriu o menu
  }, [])

  const logout = () => showToast('Sessão encerrada com sucesso.')

  return (
    <div className="min-h-screen">
      <SkipLink />

      <Sidebar
        current={page}
        open={sidebarOpen}
        onClose={closeSidebar}
        onNavigate={() => setSidebarOpen(false)}
        onLogout={logout}
      />

      <div className="lg:pl-72 print:pl-0">
        <Header
          ref={menuButton}
          semester={semester}
          onSemesterChange={setSemester}
          theme={settings.theme}
          onToggleTheme={() => update('theme', settings.theme === 'dark' ? 'light' : 'dark')}
          onMenu={() => setSidebarOpen(true)}
          menuOpen={sidebarOpen}
        />

        <main id="main-content" tabIndex={-1} className="mx-auto max-w-[1500px] px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-10">
          {page === 'dashboard' && <Dashboard onToast={showToast} />}
          {page === 'notas' && <Notas semester={semester} />}
          {page === 'disciplinas' && <Disciplinas />}
          {page === 'matricula' && <Matricula onToast={showToast} />}
          {page === 'perfil' && <Perfil onToast={showToast} />}
          {page === 'salas' && <Salas selectedCode={param} />}
          {page === 'acessibilidade' && <Acessibilidade settings={settings} onChange={update} onReset={reset} />}
        </main>
      </div>

      <MobileNav current={page} />
      <Toast message={message} onClose={closeToast} />
    </div>
  )
}

export default App
