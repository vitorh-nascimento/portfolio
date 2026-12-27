import { igual } from '../../lib/i18n';
import type { Projeto } from '../tipos';

export const meeting: Projeto = {
  id: 'meeting',
  area: 'dados',
  publicado: true,
  nome: igual('Meeting & Video Intelligence'),
  slug: igual('meeting-video-intelligence'),
  tecnologias: { pt: 'Python, FastAPI, React, Databricks opcional', en: 'Python, FastAPI, React, optional Databricks' },
  cartao: {
    cor: 'sky',
    textos: [
      { pt: 'Transforma gravações e transcrições em resumo, decisões e pendências. Responde perguntas e cita o minuto do vídeo.', en: 'Turns recordings and transcripts into a summary, decisions and open items. It answers questions and cites the minute in the video.' },
      { pt: 'Pode rodar inteiro no seu computador.', en: 'It can run entirely on your own computer.' },
    ],
    visual: {
      tipo: 'recorte',
      img: 'meet-chat',
      alt: { pt: 'Pergunta sobre a causa do atraso respondida com trechos da reunião e o tempo de cada um', en: 'Question about the cause of a delay, answered with meeting passages and the time of each one' },
    },
    acao: { pt: 'Conhecer o projeto', en: 'Explore the project' },
  },
  resumo: { pt: 'Da gravação à lista do que ficou decidido, com o minuto exato de cada resposta.', en: 'From the recording to a list of what was decided, with the exact minute behind each answer.' },
  links: [{ rotulo: { pt: 'Ver código no GitHub', en: 'See the code on GitHub' }, url: 'https://github.com/vitorh-nascimento/meeting-video-intelligence' }],
  capa: {
    tipo: 'tela',
    cor: 'sky',
    img: 'meet',
    alt: { pt: 'Reunião de exemplo aberta: resumo à esquerda e perguntas com citações de tempo à direita', en: 'Sample meeting open: summary on the left and questions with time citations on the right' },
  },
  contexto: {
    titulo: { pt: 'O problema', en: 'The problem' },
    paragrafos: [
      { pt: 'Depois de uma hora de reunião, o que foi combinado fica espalhado entre a gravação e a memória de cada um. Rever o vídeo inteiro custa outra hora.', en: 'After an hour-long meeting, what was agreed is scattered between the recording and people\'s memories. Watching the whole video again costs another hour.' },
      { pt: 'Muitas dessas conversas também são sigilosas. Por isso o projeto precisava funcionar sem mandar nada para fora do computador.', en: 'Many of these conversations are also confidential. So the project had to work without sending anything outside the computer.' },
    ],
  },
  passos: {
    titulo: { pt: 'Do vídeo à resposta', en: 'From video to answer' },
    cor: 'sky',
    itens: [
      { nome: { pt: 'Receber', en: 'Receive' }, texto: { pt: 'Vídeo, áudio, link do YouTube ou uma transcrição pronta.', en: 'Video, audio, a YouTube link or a finished transcript.' } },
      { nome: { pt: 'Transcrever', en: 'Transcribe' }, texto: { pt: 'No próprio computador ou com um serviço de nuvem.', en: 'On your own computer or with a cloud service.' } },
      { nome: { pt: 'Extrair', en: 'Extract' }, texto: { pt: 'Resumo, decisões, pendências e tarefas com responsável e prazo.', en: 'Summary, decisions, open items and tasks with an owner and a due date.' } },
      { nome: { pt: 'Perguntar', en: 'Ask' }, texto: { pt: 'A resposta vem com o tempo do trecho que a sustenta.', en: 'Each answer comes with the time of the passage that supports it.' } },
    ],
  },
  extra: {
    tipo: 'tela',
    cor: 'sage',
    img: 'meet-lib',
    alt: { pt: 'Biblioteca com quatro reuniões fictícias e a contagem de decisões e pendências', en: 'Library with four fictional meetings and the count of decisions and open items' },
  },
  decisoes: {
    titulo: { pt: 'Decisões do projeto', en: 'Project decisions' },
    itens: [
      { nome: { pt: 'Nuvem opcional', en: 'Cloud is optional' }, texto: { pt: 'O app funciona sozinho. Quem quiser pode enviar as transcrições ao Databricks, onde um pipeline Bronze, Silver e Gold junta todas as reuniões.', en: 'The app works on its own. If you want, you can send the transcripts to Databricks, where a Bronze, Silver and Gold pipeline brings all the meetings together.' } },
      { nome: { pt: 'Trocar de modelo sem reescrever', en: 'Swap models without a rewrite' }, texto: { pt: 'Transcrição e análise aceitam provedores diferentes, incluindo modelos locais.', en: 'Transcription and analysis accept different providers, including local models.' } },
      { nome: { pt: 'SQLite em vez de um servidor de banco', en: 'SQLite instead of a database server' }, texto: { pt: 'Basta instalar e abrir. O custo é que uma tarefa em andamento para se o servidor for reiniciado.', en: 'Just install it and open it. The cost is that a running task stops if the server restarts.' } },
      { nome: { pt: 'Vídeo longo em partes', en: 'Long videos in parts' }, texto: { pt: 'Gravações grandes são divididas e remontadas com os tempos corretos.', en: 'Large recordings are split and put back together with the right timestamps.' } },
    ],
  },
  curriculo: { pt: 'Resumo, decisões e perguntas com citação do minuto, com opção de rodar tudo localmente.', en: 'Summary, decisions and answers that cite the minute, with the option to run everything locally.' },
};
