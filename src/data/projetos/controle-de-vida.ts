import { igual } from '../../lib/i18n';
import type { Projeto } from '../tipos';

export const controleDeVida: Projeto = {
  id: 'controle-de-vida',
  area: 'dados',
  publicado: true,
  // Nome provisório: o autor ainda vai decidir como o projeto se chama no site.
  nome: igual('Vida Anotada'),
  slug: igual('vida-anotada'),
  tecnologias: { pt: 'Python, FastAPI, SQLite, React, Ollama e Gemini', en: 'Python, FastAPI, SQLite, React, Ollama and Gemini' },
  cartao: {
    cor: 'sage',
    textos: [
      { pt: 'Sistema que construí para uso próprio. Compras que chegam por e-mail, Telegram ou arquivo entram em uma fila, recebem categoria e esperam meu ok.', en: 'A system I built for my own use. Purchases that arrive by email, Telegram or file go into a queue, get a category and wait for my OK.' },
      { pt: 'Também responde perguntas sobre os meus dados. Roda no meu computador e não está aberto ao público.', en: 'It also answers questions about my data. It runs on my computer and is not open to the public.' },
    ],
    visual: {
      tipo: 'tela',
      img: 'cv-inbox',
      alt: { pt: 'Fila de entrada do Vida Anotada com compras fictícias, a origem de cada uma e os botões para aprovar', en: 'Vida Anotada intake queue with made-up purchases, the source of each one and approval buttons' },
    },
    acao: { pt: 'Ver como funciona', en: 'See how it works' },
  },
  resumo: { pt: 'O sistema que uso para cuidar de finanças, mercado, estudos e rotina. Foi feito só para mim e roda no meu computador.', en: 'The system I use to look after money, groceries, study and routine. I built it just for me and it runs on my computer.' },
  links: [],
  capa: {
    tipo: 'tela',
    cor: 'sage',
    img: 'cv-fila',
    alt: { pt: 'Fila de entrada com quatro compras fictícias: três com categoria sugerida por uma regra e uma sem regra, com confiança menor', en: 'Intake queue with four made-up purchases: three with a category suggested by a rule and one without a rule, with lower confidence' },
  },
  notaDaCapa: { pt: 'As telas usam dados inventados.', en: 'The screens use made-up data.' },
  contexto: {
    titulo: { pt: 'O problema', en: 'The problem' },
    paragrafos: [
      { pt: 'Um gasto pode chegar por e-mail, por mensagem ou em um arquivo do banco. Digitar tudo à mão cansa, e deixar tudo automático enche o histórico de erros.', en: 'An expense can arrive by email, by message or in a bank file. Typing everything by hand is tiring, and automating everything fills the history with errors.' },
      { pt: 'O sistema fica no meio do caminho. Ele lê, classifica e sugere. Quem confirma sou eu.', en: 'This system sits in the middle. It reads, sorts and suggests. I am the one who confirms.' },
    ],
  },
  passos: {
    titulo: { pt: 'Da compra ao histórico', en: 'From purchase to history' },
    cor: 'sage',
    itens: [
      { nome: { pt: 'Receber', en: 'Receive' }, texto: { pt: 'E-mail do Outlook, mensagem no Telegram ou arquivo em uma pasta monitorada.', en: 'An Outlook email, a Telegram message or a file in a watched folder.' } },
      { nome: { pt: 'Classificar', en: 'Sort' }, texto: { pt: 'Regras simples escolhem a categoria. Cada item recebe uma nota de confiança.', en: 'Simple rules pick the category. Each item gets a confidence score.' } },
      { nome: { pt: 'Conferir', en: 'Review' }, texto: { pt: 'Itens repetidos são barrados. O resto espera aprovação em uma fila.', en: 'Duplicates are blocked. Everything else waits for approval in a queue.' } },
      { nome: { pt: 'Registrar', en: 'Record' }, texto: { pt: 'O lançamento entra no SQLite com data e autor de cada mudança.', en: 'The entry goes into SQLite with the date and author of each change.' } },
      { nome: { pt: 'Perguntar', en: 'Ask' }, texto: { pt: 'Um assistente consulta os números e os documentos guardados.', en: 'An assistant looks up the numbers and the stored documents.' } },
    ],
  },
  extra: {
    tipo: 'tela',
    cor: 'sand',
    img: 'cv-extrato',
    alt: { pt: 'Extrato do mês com lançamentos fictícios, saldo previsto e saldo realizado', en: 'Month statement with made-up entries, expected balance and actual balance' },
  },
  decisoes: {
    titulo: { pt: 'Decisões do projeto', en: 'Project decisions' },
    itens: [
      { nome: { pt: 'Regra antes de IA', en: 'Rules before AI' }, texto: { pt: 'Uma loja conhecida não precisa de modelo. A regra dá sempre o mesmo resultado e dá para ver por que ela agiu.', en: 'A known store does not need a model. The rule always gives the same result, and you can see why it acted.' } },
      { nome: { pt: 'O assistente só lê', en: 'The assistant can only read' }, texto: { pt: 'A consulta escrita pela IA roda em uma conexão somente leitura. Comandos que alteram dados são recusados antes.', en: 'Queries written by the AI run on a read-only connection. Commands that change data are refused before that.' } },
      { nome: { pt: 'Busca por palavra e por sentido', en: 'Search by word and by meaning' }, texto: { pt: 'A procura nos documentos junta BM25 e vetores. Uma acha o termo exato, a outra acha o assunto.', en: 'Document search combines BM25 and vectors. One finds the exact term, the other finds the topic.' } },
      { nome: { pt: 'Modelo local primeiro', en: 'Local model first' }, texto: { pt: 'No computador, as perguntas usam o Ollama. O Gemini entra pelo celular, pelo Telegram, em fotos e PDFs, ou quando o modelo local não responde.', en: 'On the computer, questions go to Ollama. Gemini steps in on the phone, on Telegram, for photos and PDFs, or when the local model does not answer.' } },
      { nome: { pt: 'Do pessoal para o público', en: 'From personal to public' }, texto: { pt: 'Uma exportação leva dados daqui para o Mês em Flor, que qualquer pessoa pode usar.', en: 'An export takes data from here to Mês em Flor, which anyone can use.' } },
    ],
  },
  curriculo: { pt: 'Sistema de uso próprio: entrada automática de gastos, regras, fila de aprovação e assistente de IA.', en: 'A system for my own use: automatic expense intake, rules, an approval queue and an AI assistant.' },
};
