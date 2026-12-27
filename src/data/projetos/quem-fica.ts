import { igual } from '../../lib/i18n';
import type { Projeto } from '../tipos';

export const quemFica: Projeto = {
  id: 'quem-fica',
  area: 'apps',
  publicado: true,
  nome: igual('Quem Fica'),
  slug: igual('quem-fica'),
  tecnologias: { pt: 'PWA em JavaScript e Firebase', en: 'PWA in JavaScript and Firebase' },
  cartao: {
    cor: 'sage',
    textos: [{ pt: 'Quem vai, quem joga com quem e quem fica na quadra. Presença, sorteio de times com rodízio, placar, ranking e Pix no mesmo lugar.', en: 'Who is coming, who plays with whom and who stays on the court. Attendance, team draws with rotation, scores, rankings and Pix payments in one place.' }],
    visual: {
      tipo: 'celulares',
      telas: [
        { img: 'qf-chamada-light', alt: { pt: 'Quem Fica: chamada com cinco jogadores presentes em ordem de fila', en: 'Quem Fica: roll call with five players present, in queue order' } },
        { img: 'qf-terminar-partida', alt: { pt: 'Quem Fica: fim de partida, escolha do vencedor', en: 'Quem Fica: end of the match, choosing the winner' } },
      ],
    },
    acao: { pt: 'Ver detalhes', en: 'See details' },
  },
  resumo: { pt: 'O app que organiza o jogo da semana: da lista de presença ao Pix da quadra.', en: 'The app that organizes the weekly game, from the attendance list to the Pix payment for the court.' },
  // Só este endereço, com "-mu". Sem o "-mu" o site é de outras pessoas.
  links: [{ rotulo: { pt: 'Abrir o app', en: 'Open the app' }, url: 'https://quem-fica-app.vercel.app/' }],
  capa: {
    tipo: 'celulares',
    cor: 'sage',
    telas: [
      { img: 'qf-chamada-light', alt: { pt: 'Quem Fica: chamada com cinco jogadores presentes em ordem de fila', en: 'Quem Fica: roll call with five players present, in queue order' } },
      { img: 'qf-placar-dark', alt: { pt: 'Quem Fica: placar da partida, 1 a 0 para o time laranja', en: 'Quem Fica: match score, 1 to 0 for the orange team' } },
      { img: 'qf-pix', alt: { pt: 'Quem Fica: código Pix de R$ 12,50 pronto para copiar', en: 'Quem Fica: Pix code for R$ 12.50, ready to copy' } },
    ],
  },
  contexto: {
    titulo: { pt: 'O problema', en: 'The problem' },
    paragrafos: [
      { pt: 'Todo jogo entre amigos tem a mesma confusão. A lista fica perdida no grupo, sempre alguém reclama do sorteio e ninguém lembra quem já ficou de fora.', en: 'Every game among friends has the same mess. The list gets lost in the group chat, someone always complains about the draw and nobody remembers who already sat out.' },
      { pt: 'O Quem Fica cuida dessa parte. O rodízio leva em conta quem está há mais jogos sem descansar e mostra o motivo de cada troca.', en: 'Quem Fica takes care of that. The rotation looks at who has gone the most games without a rest and shows the reason for each swap.' },
    ],
  },
  passos: {
    titulo: { pt: 'Um jogo, do começo ao fim', en: 'A game, from start to finish' },
    cor: 'sage',
    itens: [
      { nome: { pt: 'Presença', en: 'Attendance' }, texto: { pt: 'Cada um confirma pelo link.', en: 'Each person confirms through the link.' } },
      { nome: { pt: 'Chamada', en: 'Roll call' }, texto: { pt: 'Quem chegou entra na fila.', en: 'Whoever has arrived joins the queue.' } },
      { nome: { pt: 'Times', en: 'Teams' }, texto: { pt: 'O sorteio divide e evita repetir os mesmos grupos.', en: 'The draw splits people and avoids repeating the same groups.' } },
      { nome: { pt: 'Placar', en: 'Score' }, texto: { pt: 'Pontos na tela e resultado salvo.', en: 'Points on screen and the result saved.' } },
      { nome: igual('Ranking'), texto: { pt: 'O histórico fica com o grupo.', en: 'The group keeps its history.' } },
    ],
  },
  decisoes: {
    titulo: { pt: 'Decisões do projeto', en: 'Project decisions' },
    itens: [
      { nome: { pt: 'PWA em vez de loja de aplicativos', en: 'A PWA instead of an app store' }, texto: { pt: 'Um link funciona no iPhone e no Android, sem instalar nada.', en: 'One link works on iPhone and Android, with nothing to install.' } },
      { nome: { pt: 'Funciona sem conta', en: 'Works without an account' }, texto: { pt: 'Dá para usar só no próprio celular. Entrar com Google serve para o grupo ver tudo em tempo real.', en: 'You can use it on just your own phone. Signing in with Google lets the group see everything in real time.' } },
      { nome: { pt: 'Aguenta quadra sem sinal', en: 'Handles courts with no signal' }, texto: { pt: 'O app abre offline e sincroniza quando a internet volta.', en: 'The app opens offline and syncs when the connection is back.' } },
      { nome: { pt: 'Sem framework', en: 'No framework' }, texto: { pt: 'JavaScript puro e sem etapa de build, para manter o app leve.', en: 'Plain JavaScript with no build step, to keep the app light.' } },
    ],
  },
  curriculo: { pt: 'PWA para organizar jogos entre amigos.', en: 'PWA to organize games among friends.' },
};
