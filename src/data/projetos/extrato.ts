import { igual } from '../../lib/i18n';
import type { Projeto } from '../tipos';

// Já se chamou Helian Despensa e Extrato. O endereço ainda é o do nome Extrato.
export const extrato: Projeto = {
  id: 'extrato',
  area: 'apps',
  publicado: true,
  nome: igual('Falta em Casa'),
  slug: igual('falta-em-casa'),
  tecnologias: { pt: 'PWA em JavaScript e Firebase', en: 'PWA in JavaScript and Firebase' },
  cartao: {
    cor: 'sky',
    textos: [{ pt: 'Controla o mercado de casa: a meta do mês, a lista, o que tem na despensa e quanto cada item subiu.', en: 'Keeps track of household groceries: the monthly budget, the list, what is in the pantry and how much each price went up.' }],
    visual: {
      tipo: 'celulares',
      telas: [
        { img: 'de-inicio', alt: { pt: 'Falta em Casa: resumo do mês com valor disponível na meta, em dados de exemplo', en: 'Falta em Casa: month summary with the budget still available, in sample data' } },
        { img: 'de-estoque', alt: { pt: 'Falta em Casa: estoque de casa com avisos de reposição e validade', en: 'Falta em Casa: home stock with restock and expiry alerts' } },
      ],
    },
    acao: { pt: 'Ver detalhes', en: 'See details' },
  },
  resumo: { pt: 'O mercado do mês em um lugar só: quanto dá para gastar, o que falta em casa e onde sai mais barato.', en: 'The month\'s groceries in one place: how much you can spend, what is missing at home and where it costs less.' },
  links: [{ rotulo: { pt: 'Abrir o app', en: 'Open the app' }, url: 'https://helian-extrato.vercel.app' }],
  capa: {
    tipo: 'celulares',
    cor: 'sky',
    telas: [
      { img: 'de-inicio', alt: { pt: 'Falta em Casa: resumo do mês com valor disponível na meta, em dados de exemplo', en: 'Falta em Casa: month summary with the budget still available, in sample data' } },
      { img: 'de-compra', alt: { pt: 'Falta em Casa: lista de compras com preço de cada item', en: 'Falta em Casa: shopping list with the price of each item' } },
      { img: 'de-estoque', alt: { pt: 'Falta em Casa: estoque de casa com avisos de reposição e validade', en: 'Falta em Casa: home stock with restock and expiry alerts' } },
    ],
  },
  contexto: {
    titulo: { pt: 'O problema', en: 'The problem' },
    paragrafos: [
      { pt: 'A compra do mercado são muitas contas pequenas. A lista está em um papel, o preço antigo na memória e o recibo no lixo. No fim do mês, fica difícil saber quanto foi e o que encareceu.', en: 'Grocery shopping is a lot of small sums. The list is on paper, the old price is in your head and the receipt is in the trash. By the end of the month, it is hard to know how much it cost and what got more expensive.' },
      { pt: 'O app junta essas partes. Fechar uma compra abastece o estoque, guarda os preços e desconta o total da meta. Dá para conhecer com dados de exemplo, sem criar conta.', en: 'The app brings those pieces together. Closing a purchase restocks the pantry, saves the prices and takes the total off the budget. You can try it with sample data, without an account.' },
    ],
  },
  passos: {
    titulo: { pt: 'Da lista ao recibo', en: 'From list to receipt' },
    cor: 'sky',
    itens: [
      { nome: { pt: 'Planejar', en: 'Plan' }, texto: { pt: 'Definir a meta do mês e o que não pode faltar.', en: 'Set the monthly budget and what can never run out.' } },
      { nome: { pt: 'Listar', en: 'List' }, texto: { pt: 'Escrever “2 leite” ou repor o que está acabando.', en: 'Type “2 leite” (two milks) or restock what is running low.' } },
      { nome: { pt: 'Comprar', en: 'Shop' }, texto: { pt: 'Marcar os itens, corrigir o preço e ver a soma do carrinho.', en: 'Check off items, correct the price and see the cart total.' } },
      {
        nome: { pt: 'Fechar', en: 'Close' },
        texto: {
          pt: 'O estoque sobe e a compra fica no histórico.',
          en: 'The stock goes up and the purchase goes into the history.',
        },
      },
      { nome: { pt: 'Comparar', en: 'Compare' }, texto: { pt: 'Ver o que subiu e em qual mercado saiu mais barato.', en: 'See what went up and which store was cheaper.' } },
    ],
  },
  decisoes: {
    titulo: { pt: 'Decisões do projeto', en: 'Project decisions' },
    itens: [
      { nome: { pt: 'Sem conta para começar', en: 'No account to get started' }, texto: { pt: 'Os dados ficam no navegador. Com login Google, sincronizam entre aparelhos.', en: 'Data stays in the browser. With a Google sign-in, it syncs across devices.' } },
      { nome: { pt: 'Sem build e sem dependências', en: 'No build and no dependencies' }, texto: { pt: 'HTML, CSS e JavaScript puros, instalados no celular pelo navegador.', en: 'Plain HTML, CSS and JavaScript, installed on the phone from the browser.' } },
      { nome: { pt: 'A lista se refaz', en: 'The list refills itself' }, texto: { pt: 'Quando um item chega ao mínimo, volta para a lista de compras.', en: 'When an item reaches its minimum, it goes back on the shopping list.' } },
      { nome: { pt: 'Desperdício em reais', en: 'Waste, in money' }, texto: { pt: 'Registrar o que foi para o lixo mostra quanto isso custou.', en: 'Recording what was thrown away shows how much it cost.' } },
    ],
  },
  curriculo: { pt: 'PWA para controlar meta, lista, estoque e preços do mercado.', en: 'PWA to track grocery budget, list, stock and prices.' },
};
