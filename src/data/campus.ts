import { CornerUpLeft, CornerUpRight, DoorClosed, DoorOpen, MoveRight, MoveUp } from 'lucide-react'
import type { Building, Floor, Room, RoomStep } from '../types'

export const buildings: Building[] = ['Bloco A', 'Bloco B']
// de cima para baixo no mapa
export const floors: Floor[] = ['2º andar', '1º andar', 'Térreo']

// atalhos para montar o passo a passo (cada passo tem um ícone)
const entrar: RoomStep = { icon: DoorOpen, text: 'Entre pela portaria principal.' }
const esquerda: RoomStep = { icon: CornerUpLeft, text: 'Vire à esquerda e siga até o Bloco A.' }
const direita: RoomStep = { icon: CornerUpRight, text: 'Vire à direita e siga até o Bloco B.' }
const subir = (andar: string): RoomStep => ({ icon: MoveUp, text: `Suba pela escada ou pelo elevador até o ${andar}.` })
const porta = (text: string): RoomStep => ({ icon: DoorClosed, text })

// A chave é o mesmo texto do campo "room" das disciplinas
export const rooms: Record<string, Room> = {
  'Sala 05': {
    name: 'Sala 05', building: 'Bloco A', floor: 'Térreo',
    steps: [entrar, esquerda, porta('A Sala 05 é a primeira porta à direita.')],
    access: 'Caminho plano, sem escadas.',
  },
  'Sala 08': {
    name: 'Sala 08', building: 'Bloco A', floor: 'Térreo',
    steps: [entrar, esquerda, { icon: MoveRight, text: 'Passe pela Sala 05.' }, porta('A Sala 08 é a segunda porta à direita.')],
    access: 'Caminho plano, sem escadas.',
  },
  'Sala 12': {
    name: 'Sala 12', building: 'Bloco A', floor: '1º andar',
    steps: [entrar, esquerda, subir('1º andar'), porta('A Sala 12 fica no fim do corredor, à esquerda.')],
    access: 'Elevador no Bloco A.',
  },
  'Lab 01': {
    name: 'Lab 01', building: 'Bloco B', floor: 'Térreo',
    steps: [entrar, direita, porta('O Lab 01 é a primeira porta à esquerda.')],
    access: 'Caminho plano, sem escadas.',
  },
  'Lab 02': {
    name: 'Lab 02', building: 'Bloco B', floor: '1º andar',
    steps: [entrar, direita, subir('1º andar'), porta('O Lab 02 é a primeira porta à direita.')],
    access: 'Elevador no Bloco B.',
  },
  'Lab 03': {
    name: 'Lab 03', building: 'Bloco B', floor: '2º andar',
    steps: [entrar, direita, subir('2º andar'), porta('O Lab 03 fica no fim do corredor, à direita.')],
    access: 'Elevador no Bloco B.',
  },
}
