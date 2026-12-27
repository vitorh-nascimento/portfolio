import { igual } from '../../lib/i18n';
import type { Projeto } from '../tipos';

export const vamosConversar: Projeto = {
  id: 'vamos-conversar',
  area: 'social',
  publicado: true,
  nome: igual('Vamos Conversar?'),
  slug: igual('vamos-conversar'),
  tecnologias: { pt: 'Next.js, TypeScript e Notion', en: 'Next.js, TypeScript and Notion' },
  cartao: {
    cor: 'sage',
    textos: [
      {
        pt: 'Site de um coletivo de Matão. Reúne resumos da Câmara, leituras e agenda.',
        en: 'Website for a community group in Matão. It brings together city council summaries, readings and events.',
      },
    ],
    visual: { tipo: 'tela', img: 'vc-livro', alt: { pt: 'Vamos Conversar?: página do clube do livro, com conteúdo de exemplo', en: 'Vamos Conversar?: book club page, with sample content' } },
    acao: { pt: 'Ver detalhes', en: 'See details' },
  },
  resumo: { pt: 'Site de um coletivo de Matão que aproxima a política da cidade de quem mora nela.', en: 'Website for a community group in Matão that brings local politics closer to the people who live there.' },
  links: [],
  capa: {
    tipo: 'tela',
    cor: 'sage',
    img: 'vc-livro',
    alt: { pt: 'Vamos Conversar?: página do clube do livro, com conteúdo de exemplo', en: 'Vamos Conversar?: book club page, with sample content' },
  },
  contexto: {
    titulo: { pt: 'O problema', en: 'The problem' },
    paragrafos: [
      { pt: 'O que a Câmara de Vereadores decide chega às pessoas em linguagem difícil, quando chega. E quem quer conversar sobre isso nem sempre encontra um lugar.', en: 'What the city council decides reaches people in difficult language, when it reaches them at all. And those who want to talk about it do not always find a place.' },
      { pt: 'O site junta os resumos das sessões, o livro do mês e a agenda de encontros. O morador também pode sugerir uma pauta ou um livro.', en: 'The site brings together session summaries, the book of the month and the meetup calendar. Residents can also suggest a topic or a book.' },
    ],
  },
  passos: {
    titulo: { pt: 'Do Notion ao site', en: 'From Notion to the site' },
    cor: 'sage',
    itens: [
      { nome: { pt: 'Escrever', en: 'Write' }, texto: { pt: 'O coletivo preenche tabelas no Notion, sem mexer em código.', en: 'The group fills in tables in Notion, without touching code.' } },
      { nome: { pt: 'Buscar', en: 'Fetch' }, texto: { pt: 'O site lê as tabelas de pautas, livros e eventos.', en: 'The site reads the tables of topics, books and events.' } },
      { nome: { pt: 'Atualizar', en: 'Refresh' }, texto: { pt: 'A página se renova a cada hora, ou na hora quando for preciso.', en: 'The page updates every hour, or right away when needed.' } },
      { nome: { pt: 'Ouvir', en: 'Listen' }, texto: { pt: 'A sugestão do morador entra em uma tabela para o coletivo avaliar.', en: 'A resident\'s suggestion goes into a table for the group to review.' } },
    ],
  },
  decisoes: {
    titulo: { pt: 'Decisões do projeto', en: 'Project decisions' },
    itens: [
      { nome: { pt: 'Notion como painel', en: 'Notion as the admin panel' }, texto: { pt: 'Quem escreve já conhece a ferramenta, então não foi preciso criar uma área administrativa.', en: 'The writers already know the tool, so there was no need to build an admin area.' } },
      { nome: { pt: 'Link para a fonte', en: 'A link to the source' }, texto: { pt: 'Cada pauta tem espaço para o endereço oficial da Câmara.', en: 'Each topic has room for the official city council address.' } },
      { nome: { pt: 'Página pronta antes da visita', en: 'The page is ready before the visit' }, texto: { pt: 'O conteúdo é gerado no servidor, o que ajuda em conexões lentas.', en: 'Content is generated on the server, which helps on slow connections.' } },
      { nome: { pt: 'Se o Notion falhar', en: 'If Notion fails' }, texto: { pt: 'O site continua abrindo com um conteúdo de reserva.', en: 'The site still opens with fallback content.' } },
    ],
  },
  curriculo: { pt: 'Site de um coletivo de Matão, com conteúdo editado no Notion.', en: 'Website for a community group in Matão, with content edited in Notion.' },
};
