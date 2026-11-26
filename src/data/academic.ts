import type { AgendaEvent, AvailableSubject, Grade, NotificationItem, Pending, Subject } from '../types'

// Notas por semestre (dados de exemplo)
export const gradesBySemester: Record<string, Grade[]> = {
  '2026.2': [
    { name: 'Desenvolvimento Web', code: 'WEB301', grade: 9.4, status: 'Aprovado', professor: 'Marina Costa' },
    { name: 'Banco de Dados', code: 'BD204', grade: 8.7, status: 'Aprovado', professor: 'Rafael Mendes' },
    { name: 'Engenharia de Software', code: 'ENG210', grade: 8.2, status: 'Aprovado', professor: 'Carla Nunes' },
    { name: 'UX e Design de Interfaces', code: 'UX110', grade: 9.1, status: 'Aprovado', professor: 'Lucas Alves' },
    { name: 'Estruturas de Dados', code: 'ED202', grade: 7.6, status: 'Em andamento', professor: 'João Prado' },
    { name: 'Arquitetura de Computadores', code: 'AC101', grade: 8.0, status: 'Em andamento', professor: 'Ana Lima' },
  ],
  '2026.1': [
    { name: 'Programação Orientada a Objetos', code: 'POO201', grade: 8.9, status: 'Aprovado', professor: 'Marcos Lima' },
    { name: 'Redes de Computadores', code: 'RED105', grade: 7.6, status: 'Aprovado', professor: 'Sandra Vieira' },
    { name: 'Matemática Discreta', code: 'MAT102', grade: 8.0, status: 'Aprovado', professor: 'Paulo Neves' },
    { name: 'Algoritmos', code: 'ALG101', grade: 9.0, status: 'Aprovado', professor: 'Helena Braga' },
  ],
  '2025.2': [
    { name: 'Introdução à Computação', code: 'INT100', grade: 8.8, status: 'Aprovado', professor: 'Renato Alves' },
    { name: 'Lógica de Programação', code: 'LOG100', grade: 9.2, status: 'Aprovado', professor: 'Cíntia Rocha' },
    { name: 'Inglês Técnico', code: 'ING101', grade: 8.4, status: 'Aprovado', professor: 'Beth Carter' },
    { name: 'Cálculo I', code: 'CAL101', grade: 7.2, status: 'Aprovado', professor: 'Otávio Duarte' },
  ],
}

export const semesters = Object.keys(gradesBySemester)
export const currentSemester = '2026.2'
export const grades = gradesBySemester[currentSemester]
export const previousSemesterGrades = gradesBySemester['2026.1']

export const subjects: Subject[] = [
  { name: 'Desenvolvimento Web', code: 'WEB301', professor: 'Marina Costa', schedule: 'Seg • 19:00 – 21:00', room: 'Lab 03', credits: 4, progress: 82, attendance: 96, nextTopic: 'Consumo de APIs REST com fetch' },
  { name: 'Banco de Dados', code: 'BD204', professor: 'Rafael Mendes', schedule: 'Ter • 19:00 – 21:00', room: 'Sala 12', credits: 4, progress: 76, attendance: 92, nextTopic: 'Joins e subconsultas' },
  { name: 'Engenharia de Software', code: 'ENG210', professor: 'Carla Nunes', schedule: 'Qua • 19:00 – 21:00', room: 'Sala 08', credits: 4, progress: 70, attendance: 95, nextTopic: 'Metodologias ágeis e Scrum' },
  { name: 'UX e Design de Interfaces', code: 'UX110', professor: 'Lucas Alves', schedule: 'Qui • 19:00 – 21:00', room: 'Lab 01', credits: 3, progress: 91, attendance: 98, nextTopic: 'Testes de usabilidade' },
  { name: 'Estruturas de Dados', code: 'ED202', professor: 'João Prado', schedule: 'Sex • 19:00 – 21:00', room: 'Lab 02', credits: 4, progress: 61, attendance: 90, nextTopic: 'Árvores binárias' },
  { name: 'Arquitetura de Computadores', code: 'AC101', professor: 'Ana Lima', schedule: 'Sáb • 08:00 – 10:00', room: 'Sala 05', credits: 5, progress: 66, attendance: 93, nextTopic: 'Memória cache' },
]

export const availableSubjects: AvailableSubject[] = [
  { name: 'Computação em Nuvem', code: 'CLD310', professor: 'Fernanda Reis', schedule: 'Seg • 21:00 – 23:00', credits: 4, vacancies: 12 },
  { name: 'Segurança da Informação', code: 'SEC320', professor: 'Bruno Dias', schedule: 'Ter • 21:00 – 23:00', credits: 4, vacancies: 7 },
  { name: 'Mobile Development', code: 'MOB305', professor: 'Diego Ramos', schedule: 'Qua • 21:00 – 23:00', credits: 4, vacancies: 15 },
  { name: 'Inteligência Artificial', code: 'IA401', professor: 'Patrícia Melo', schedule: 'Qui • 21:00 – 23:00', credits: 5, vacancies: 4 },
]

// Créditos que o aluno já tem e o limite do semestre
export const currentCredits = subjects.reduce((sum, s) => sum + s.credits, 0)
export const maxCredits = 32

// Pendências com prazo bem visível (problema do diagnóstico: o aluno não via o prazo)
export const pendings: Pending[] = [
  {
    id: 'projeto-web',
    title: 'Entrega do projeto Web',
    detail: 'Desenvolvimento Web (WEB301)',
    deadline: '2026-09-02',
    deadlineLabel: '2 de setembro de 2026',
    priority: 'alta',
    href: '#/disciplinas',
    action: 'Ver disciplina',
  },
  {
    id: 'matricula',
    title: 'Matrícula do período 2026.2',
    detail: 'Escolha suas disciplinas na secretaria acadêmica online.',
    deadline: '2026-09-05',
    deadlineLabel: '5 de setembro de 2026',
    priority: 'media',
    href: '#/matricula',
    action: 'Iniciar matrícula',
  },
]

export const events: AgendaEvent[] = [
  { id: 'e1', iso: '2026-09-02', short: '02 SET', title: 'Entrega do projeto Web', meta: 'Desenvolvimento Web' },
  { id: 'e2', iso: '2026-09-05', short: '05 SET', title: 'Fim do período de matrícula', meta: 'Secretaria acadêmica', urgent: true },
  { id: 'e3', iso: '2026-09-12', short: '12 SET', title: 'Avaliação parcial', meta: 'Estruturas de Dados' },
]

export const initialNotifications: NotificationItem[] = [
  { id: 'n1', title: 'Matrícula aberta', text: 'Período 2026.2 disponível até 05/09.', time: 'Hoje', read: false },
  { id: 'n2', title: 'Nota atualizada', text: 'Estruturas de Dados recebeu uma nova nota.', time: 'Ontem', read: false },
  { id: 'n3', title: 'Aviso da secretaria', text: 'O horário de atendimento foi atualizado.', time: 'Há 3 dias', read: true },
]
