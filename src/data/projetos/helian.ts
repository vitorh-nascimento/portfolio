import { igual } from '../../lib/i18n';
import type { Projeto } from '../tipos';

// Antes se chamava Helian Finanças. O endereço continua o antigo.
export const helian: Projeto = {
  id: 'helian',
  area: 'apps',
  publicado: true,
  nome: igual('Mês em Flor'),
  slug: igual('mes-em-flor'),
  tecnologias: { pt: 'React, TypeScript, Firebase e Capacitor', en: 'React, TypeScript, Firebase and Capacitor' },
  cartao: {
    cor: 'sand',
    textos: [{ pt: 'Mostra em qual fatura cada compra no cartão vai cair e quanto do mês já está comprometido.', en: 'Shows which bill each card purchase will land on and how much of the month is already committed.' }],
    visual: {
      tipo: 'tela',
      img: 'he-desk',
      alt: { pt: 'Mês em Flor: resumo do mês com a sobra prevista, faturas em aberto e contas a pagar, em dados de demonstração', en: 'Mês em Flor: month summary with expected leftover, open bills and upcoming payments, in demo data' },
    },
    acao: { pt: 'Ver detalhes', en: 'See details' },
  },
  resumo: { pt: 'Saiba hoje em qual fatura cada compra vai cair e quanto do mês já está comprometido.', en: 'Know today which bill each purchase will land on and how much of the month is already committed.' },
  links: [{ rotulo: { pt: 'Abrir o web app', en: 'Open the web app' }, url: 'https://helian-financas.helianapp.workers.dev/' }],
  capa: {
    tipo: 'tela',
    cor: 'sand',
    img: 'he-desk',
    alt: { pt: 'Mês em Flor no computador: sobra prevista, faturas em aberto e contas a pagar em dados de demonstração', en: 'Mês em Flor on a computer: expected leftover, open bills and upcoming payments in demo data' },
  },
  contexto: {
    titulo: { pt: 'O problema', en: 'The problem' },
    paragrafos: [
      { pt: 'No cartão, a compra de hoje pode cair na fatura deste mês ou na do próximo. Com parcelas, a conta se espalha por meses e fica difícil saber o que sobra.', en: 'With a credit card, today\'s purchase may land on this month\'s bill or the next one. With installments, the cost spreads over months and it gets hard to know what is left.' },
      { pt: 'No Mês em Flor, você registra a compra uma vez. O app coloca o valor na fatura certa e distribui as parcelas. Dá para testar com dados de exemplo antes de criar conta.', en: 'In Mês em Flor, you record a purchase once. The app puts the amount on the right bill and spreads the installments. You can try it with sample data before creating an account.' },
    ],
  },
  passos: {
    titulo: { pt: 'Como ele ajuda no mês', en: 'How it helps during the month' },
    cor: 'sand',
    itens: [
      { nome: { pt: 'Lançar', en: 'Add' }, texto: { pt: 'Valor, cartão e parcelas em um registro só.', en: 'Amount, card and installments in a single entry.' } },
      { nome: { pt: 'Prever', en: 'Predict' }, texto: { pt: 'Cada parcela já aparece na fatura em que vai cair.', en: 'Each installment already shows on the bill it will land on.' } },
      { nome: { pt: 'Entender', en: 'Understand' }, texto: { pt: 'Gastos por categoria e quanto da renda está livre.', en: 'Spending by category and how much of your income is free.' } },
      { nome: { pt: 'Levar', en: 'Take it with you' }, texto: { pt: 'Exportar os dados ou apagar a conta quando quiser.', en: 'Export your data or delete your account whenever you want.' } },
    ],
  },
  extra: {
    tipo: 'celulares',
    cor: 'sky',
    telas: [
      { img: 'he-lancar', alt: { pt: 'Mês em Flor: tela para lançar um gasto', en: 'Mês em Flor: screen to add an expense' } },
      { img: 'he-cartoes', alt: { pt: 'Mês em Flor: fatura do cartão com data de fechamento e vencimento', en: 'Mês em Flor: card bill with closing and due dates' } },
      { img: 'he-analises', alt: { pt: 'Mês em Flor: receitas e despesas dos últimos seis meses', en: 'Mês em Flor: income and expenses for the last six months' } },
    ],
  },
  decisoes: {
    titulo: { pt: 'Decisões do projeto', en: 'Project decisions' },
    itens: [
      { nome: { pt: 'Sem pedir senha do banco', en: 'Never asks for your bank password' }, texto: { pt: 'Os lançamentos são manuais ou importados de arquivos CSV e OFX.', en: 'Entries are typed in or imported from CSV and OFX files.' } },
      { nome: { pt: 'Offline primeiro', en: 'Offline first' }, texto: { pt: 'O app funciona sem internet e sincroniza depois.', en: 'The app works without internet and syncs later.' } },
      {
        nome: { pt: 'Um código para web e Android', en: 'One codebase for web and Android' },
        texto: {
          pt: 'A web e o Android partem da mesma base em React, com o Capacitor.',
          en: 'Web and Android start from the same React base, through Capacitor.',
        },
      },
      { nome: { pt: 'O girassol como sinal', en: 'The sunflower as a signal' }, texto: { pt: 'O símbolo do app é um girassol. Ele muda de cor conforme a saúde do mês.', en: 'The app\'s symbol is a sunflower. It changes color with the health of the month.' } },
    ],
  },
  curriculo: { pt: 'Previsão de faturas do cartão e do que sobra no mês.', en: 'Forecasts card bills and what is left in the month.' },
};
