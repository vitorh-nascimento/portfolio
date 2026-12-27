import { igual } from '../../lib/i18n';
import type { Projeto } from '../tipos';

// Fora do site por enquanto. Para publicar: inclua as imagens tr-*@1.webp e tr-*@2.webp em
// src/assets/img, preencha `links` e troque `publicado` para true.
export const tridia: Projeto = {
  id: 'tridia',
  area: 'apps',
  publicado: false,
  nome: igual('Dia Redondo'),
  slug: igual('dia-redondo'),
  tecnologias: { pt: 'PWA em JavaScript e Firebase', en: 'PWA in JavaScript and Firebase' },
  cartao: {
    cor: 'coral',
    textos: [{ pt: 'Divide o dia em três partes: fazer, cuidar e aproveitar. O descanso entra na agenda junto com as tarefas.', en: 'Splits the day into three parts: do, care and enjoy. Rest goes on the schedule next to your tasks.' }],
    visual: {
      tipo: 'celulares',
      telas: [
        { img: 'tr-hoje', alt: { pt: 'Dia Redondo: tela Hoje com duas das três partes do dia fechadas, em dados de exemplo', en: 'Dia Redondo: Today screen with two of the three parts of the day completed, in sample data' } },
        { img: 'tr-tarefas', alt: { pt: 'Dia Redondo: lista de tarefas com focos do dia', en: 'Dia Redondo: task list with the day\'s focus tasks' } },
      ],
    },
    acao: { pt: 'Ver detalhes', en: 'See details' },
  },
  resumo: { pt: 'Um app de rotina em que o dia fecha com uma coisa feita, um cuidado e um tempo livre.', en: 'A routine app where the day is complete with one thing done, one act of care and some free time.' },
  links: [],
  capa: {
    tipo: 'celulares',
    cor: 'coral',
    telas: [
      { img: 'tr-hoje', alt: { pt: 'Dia Redondo: tela Hoje com duas das três partes do dia fechadas, em dados de exemplo', en: 'Dia Redondo: Today screen with two of the three parts of the day completed, in sample data' } },
      { img: 'tr-tarefas', alt: { pt: 'Dia Redondo: lista de tarefas com focos do dia', en: 'Dia Redondo: task list with the day\'s focus tasks' } },
      { img: 'tr-mente', alt: { pt: 'Dia Redondo: registro opcional de humor e atividades de lazer', en: 'Dia Redondo: optional mood log and leisure activities' } },
    ],
  },
  contexto: {
    titulo: { pt: 'O problema', en: 'The problem' },
    paragrafos: [
      { pt: 'Tarefas ficam em um app, hábitos em outro, e o descanso não aparece em nenhum. Muitos apps de hábito também zeram a sequência quando a pessoa falha um dia.', en: 'Tasks live in one app, habits in another, and rest does not appear in either. Many habit apps also reset your streak when you miss a day.' },
      { pt: 'No Dia Redondo, basta uma coisa feita em cada parte para fechar o dia. A constância conta os dias fechados entre os últimos 30, então um dia em branco não apaga os outros.', en: 'In Dia Redondo, one thing in each part is enough to complete the day. Consistency counts the days completed in the last 30, so a blank day does not erase the others.' },
    ],
  },
  passos: {
    titulo: { pt: 'As partes do dia', en: 'The parts of the day' },
    cor: 'coral',
    itens: [
      { nome: { pt: 'Fazer', en: 'Do' }, texto: { pt: 'Escolher até três focos. A quarta tarefa fica para outro dia.', en: 'Pick up to three focus tasks. The fourth waits for another day.' } },
      { nome: { pt: 'Cuidar', en: 'Care' }, texto: { pt: 'Marcar hábitos de corpo e mente em um toque.', en: 'Mark body and mind habits with one tap.' } },
      { nome: { pt: 'Aproveitar', en: 'Enjoy' }, texto: { pt: 'Reservar uma hora para o que faz bem.', en: 'Set aside an hour for something that does you good.' } },
      { nome: { pt: 'Rever', en: 'Look back' }, texto: { pt: 'Ver a semana e ajustar um hábito.', en: 'See the week and adjust a habit.' } },
    ],
  },
  decisoes: {
    titulo: { pt: 'Decisões do projeto', en: 'Project decisions' },
    itens: [
      { nome: { pt: 'Sem sequência que zera', en: 'No streak to lose' }, texto: { pt: 'XP e níveis só somam. Falhar um dia não tira o que já foi feito.', en: 'XP and levels only go up. Missing a day does not take away what you did.' } },
      { nome: { pt: 'Dado de saúde só com aceite', en: 'Health data only with consent' }, texto: { pt: 'Sono, água e humor ficam desligados até a pessoa concordar.', en: 'Sleep, water and mood stay off until the person agrees.' } },
      { nome: { pt: 'O aparelho é a cópia de trabalho', en: 'The device holds the working copy' }, texto: { pt: 'O app funciona sem internet e une os registros item a item na sincronização.', en: 'The app works without internet and merges entries one by one when it syncs.' } },
      { nome: { pt: 'Sem inteligência artificial', en: 'No artificial intelligence' }, texto: { pt: 'Os conselhos são contas simples, feitas no próprio aparelho.', en: 'The advice comes from simple math, done on the device itself.' } },
    ],
  },
  curriculo: { pt: 'PWA de rotina com tarefas, hábitos e descanso.', en: 'Routine PWA with tasks, habits and rest.' },
};
