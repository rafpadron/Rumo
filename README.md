# 🧭 Rumo — Portal Acadêmico Acessível

Portal acadêmico responsivo em **React + TypeScript**, refatorado com foco em **acessibilidade (WCAG)**, organização de código e novas funcionalidades.

Projeto Integrador do curso de **Análise e Desenvolvimento de Sistemas — Unianchieta** (Case Study, Atividade 3, novembro de 2026). O ponto de partida foi um portal chamado *EduConnect*, com todo o código num único `App.tsx`. Ele foi reestruturado, corrigido e renomeado para **Rumo**. O logo é uma bússola.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)

---

## ✨ Funcionalidades

| Página | O que faz |
|---|---|
| **Início** | Resumo do semestre com média, créditos e frequência **calculados a partir dos dados**, além de pendências com prazo em destaque |
| **Notas** | Boletim em `<table>` semântica, com filtro por situação, ordenação e impressão |
| **Disciplinas** | Busca por nome, código ou professor; progresso e frequência; botões "Como chegar" e "Próxima aula" |
| **Matrícula** | Seleção com **limite de créditos**, depois revisão e confirmação em 2 passos |
| **Perfil** | Formulário com validação, resumo de erros e foco levado ao campo com problema |
| **Localizar sala** *(nova)* | Mostra o bloco, o andar, o caminho passo a passo e um mapa simples do campus para cada disciplina |
| **Acessibilidade** *(nova)* | Tema claro/escuro, alto contraste, tamanho do texto e redução de animações. As preferências ficam salvas no navegador |

O portal também tem notificações que são realmente marcadas como lidas, toasts e navegação adaptada: sidebar no desktop e barra inferior no celular.

## ♿ Acessibilidade

- Link **"Pular para o conteúdo"** para usuários de teclado.
- **Foco visível** em todos os elementos interativos, com cor própria no menu escuro.
- Menus e painéis operáveis por teclado; **`Esc` fecha**.
- Ao trocar de página, o **foco vai para o título** e o `<title>` da aba é atualizado.
- Todos os campos têm `label` e mensagens de erro associadas.
- Status indicados por **ícone + texto**, não só por cor.
- Avisos anunciados por leitores de tela (*live regions*).
- **Três temas** (claro, escuro e alto contraste) baseados em *design tokens* CSS.
- Contraste do texto secundário elevado de **2,56:1 para 7,58:1**.
- Os valores iniciais respeitam as preferências do sistema: `prefers-color-scheme`, `prefers-contrast` e `prefers-reduced-motion`.
- O menu mobile fechado sai da ordem de tabulação.

## 🔄 Antes e depois

| Parte | Antes (EduConnect) | Depois (Rumo) |
|---|---|---|
| Código | 1 arquivo com 441 linhas | 42 arquivos em pastas; `App.tsx` com 88 linhas |
| Notas | Lista de `div` | Tabela com filtro, ordenação e impressão |
| Matrícula | Só marcar disciplinas | Limite de créditos, revisão e confirmação |
| Perfil | Sem validação | Erro explicado e como corrigir |
| Notificações | "Marcar como lidas" só fechava o painel | Marca como lidas de verdade |
| Cores | Valores fixos espalhados | Variáveis CSS e 3 temas |
| Dados | Média 8,7 escrita à mão (o correto era 8,5) | Média e créditos calculados |

## 🗂️ Estrutura

```
src/
├── App.tsx          # composição e roteamento por hash (88 linhas)
├── index.css        # design tokens, temas e utilitários
├── types.ts
├── pages/           # Dashboard, Notas, Disciplinas, Matricula, Perfil, Salas, Acessibilidade
├── components/      # Sidebar, Header, MobileNav, Toast, Field, GradeRow, CampusMap...
├── hooks/           # usePage, useAccessibility, useToast, useDismiss
├── data/            # dados mockados: acadêmico, campus, navegação, marca
└── utils/           # formatação
```

## 🚀 Como rodar

Requisitos: **Node.js 18+**.

```bash
git clone https://github.com/rafpadron/Rumo.git
cd Rumo
npm install
npm run dev        # servidor de desenvolvimento
npm run build      # checagem de tipos + build de produção em dist/
npm run preview    # serve o build localmente
```

## 🧩 Desafios resolvidos

- **Dados inconsistentes:** a média e os créditos estavam escritos à mão. Agora são derivados das disciplinas.
- **Menu mobile fechado ainda recebia foco:** o menu passou a ficar invisível (fora da ordem de tabulação) quando está fechado.
- **Links de erro conflitavam com o roteamento por `#`:** botões substituíram os links e movem o foco até o campo.
- **Contorno de foco invisível no fundo escuro:** foi criado um token de foco específico para a sidebar.
- **Painel de notificações saía da tela no celular:** no celular, o painel agora ocupa a largura total.

## 📌 Próximos passos

- Testes de usabilidade com pessoas reais, incluindo usuários de leitores de tela.
- Integração com uma API/backend; hoje os dados são mockados.
- Testes automatizados de acessibilidade, como `axe-core` e Lighthouse CI.

## 📄 Licença

Projeto acadêmico para fins educacionais.
