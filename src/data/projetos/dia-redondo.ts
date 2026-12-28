import { igual } from '../../lib/i18n';
import type { Projeto } from '../tipos';

export const diaRedondo: Projeto = {
  id: 'dia-redondo',
  area: 'apps',
  publicado: true,
  nome: igual('Dia Redondo'),
  slug: igual('dia-redondo'),
  tecnologias: { pt: 'PWA em JavaScript e Firebase', en: 'PWA in JavaScript and Firebase' },
  cartao: {
    cor: 'coral',
    textos: [{ pt: 'Divide o dia em três partes: fazer, cuidar e aproveitar. O descanso entra na agenda junto com as tarefas.', en: 'Splits the day into three parts: do, care and enjoy. Rest goes on the schedule next to your tasks.' }],
    visual: {
      tipo: 'celulares',
      telas: [
        { img: 'dr-hoje', alt: { pt: 'Dia Redondo: tela Hoje com duas das três partes do dia fechadas, em dados de exemplo', en: 'Dia Redondo: Today screen with two of the three parts of the day completed, in sample data' } },
        { img: 'dr-tarefas', alt: { pt: 'Dia Redondo: lista de tarefas com focos do dia', en: 'Dia Redondo: task list with the day\'s focus tasks' } },
      ],
    },
    acao: { pt: 'Ver detalhes', en: 'See details' },
  },
  resumo: { pt: 'Um app de rotina em que o dia fecha com uma coisa feita, um cuidado e um tempo livre.', en: 'A routine app where the day is complete with one thing done, one act of care and some free time.' },
  links: [{ rotulo: { pt: 'Abrir o app', en: 'Open the app' }, url: 'https://dia-redondo.web.app' }],
  capa: {
    tipo: 'celulares',
    cor: 'coral',
    telas: [
      { img: 'dr-hoje', alt: { pt: 'Dia Redondo: tela Hoje com duas das três partes do dia fechadas, em dados de exemplo', en: 'Dia Redondo: Today screen with two of the three parts of the day completed, in sample data' } },
      { img: 'dr-tarefas', alt: { pt: 'Dia Redondo: lista de tarefas com focos do dia', en: 'Dia Redondo: task list with the day\'s focus tasks' } },
      { img: 'dr-semana', alt: { pt: 'Dia Redondo: resumo da semana com dias fechados, hábitos e tarefas, em dados de exemplo', en: 'Dia Redondo: week summary with completed days, habits and tasks, in sample data' } },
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
      { nome: { pt: 'Aproveitar', en: 'Enjoy' }, texto: { pt: 'Marcar um horário para o que faz bem.', en: 'Set a time for something that does you good.' } },
      { nome: { pt: 'Rever', en: 'Look back' }, texto: { pt: 'Ver a semana e ajustar um hábito.', en: 'See the week and adjust a habit.' } },
    ],
  },
  decisoes: {
    titulo: { pt: 'Decisões do projeto', en: 'Project decisions' },
    itens: [
      { nome: { pt: 'Uso pessoal, aberto a quem quiser', en: 'Personal use, open to anyone' }, texto: { pt: 'Fiz para a minha rotina, e qualquer pessoa pode usar de graça. Como roda em serviços gratuitos, a sincronização não foi feita para muita gente ao mesmo tempo.', en: 'I built it for my own routine, and anyone can use it for free. It runs on free services, so sync is not built for many people at once.' } },
      { nome: { pt: 'Sem sequência que zera', en: 'No streak to lose' }, texto: { pt: 'XP e níveis só somam. Falhar um dia não tira o que já foi feito.', en: 'XP and levels only go up. Missing a day does not take away what you did.' } },
      { nome: { pt: 'Dado de saúde só com aceite', en: 'Health data only with consent' }, texto: { pt: 'Sono, água e humor ficam desligados até a pessoa concordar.', en: 'Sleep, water and mood stay off until the person agrees.' } },
      { nome: { pt: 'Conta opcional', en: 'Optional account' }, texto: { pt: 'Os dados ficam no navegador, e o app funciona sem internet. Quem quiser sincronizar entra com o Google, e os dados de saúde e humor sobem criptografados com uma senha da própria pessoa.', en: 'Data stays in the browser, and the app works offline. To sync, sign in with Google. Health and mood data is uploaded encrypted with a password only you know.' } },
      { nome: { pt: 'Sem inteligência artificial', en: 'No artificial intelligence' }, texto: { pt: 'Os conselhos são contas simples, feitas no próprio aparelho.', en: 'The advice comes from simple math, done on the device itself.' } },
    ],
  },
  curriculo: { pt: 'PWA de rotina com tarefas, hábitos e descanso.', en: 'Routine PWA with tasks, habits and rest.' },
};
