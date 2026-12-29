import { igual } from '../lib/i18n';

/** Textos da interface e das páginas que não pertencem a um projeto. */
export const ui = {
  pular: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
  principal: { pt: 'Principal', en: 'Main' },
  menu: igual('Menu'),
  mapa: { pt: 'Mapa do site', en: 'Site map' },
  tema: { pt: 'Trocar entre tema claro e escuro', en: 'Switch between light and dark theme' },
  /** Mostrado na página em português, escrito em inglês, e vice-versa. */
  trocarIdioma: { pt: 'EN, view in English', en: 'PT, ver em português' },
  voltarInicio: { pt: 'Voltar ao início', en: 'Back to home' },
  continue: { pt: 'Continue por aqui', en: 'Keep going' },
  local: { pt: 'Matão, São Paulo', en: 'Matão, São Paulo, Brazil' },
} as const;

export const secoes = {
  dados: { titulo: { pt: 'Projetos de dados', en: 'Data projects' }, voltar: { pt: 'Voltar aos projetos', en: 'Back to projects' }, resumo: { pt: 'Projetos com código público e um sistema que fiz para o meu dia a dia.', en: 'Projects with public code and one system I built for my own daily life.' } },
  ciencia: { titulo: { pt: 'Ciência de dados', en: 'Data science' }, voltar: { pt: 'Voltar aos projetos', en: 'Back to projects' }, resumo: { pt: 'Modelos e análises, da pergunta ao resultado.', en: 'Models and analysis, from the question to the result.' } },
  proximos: { titulo: { pt: 'Próximos projetos', en: 'Coming next' }, resumo: { pt: 'O que pretendo construir em seguida, sempre com dados abertos. Nenhum deles começou ainda.', en: 'What I plan to build next, always with open data. None of them has started yet.' } },
  apps: { titulo: { pt: 'Aplicativos', en: 'Apps' }, voltar: { pt: 'Voltar aos aplicativos', en: 'Back to apps' }, resumo: { pt: 'O jogo da semana, a fatura do cartão, a compra do mercado e a rotina do dia, cada um com seu app.', en: 'The weekly game, the credit card bill, the grocery run and the daily routine, each with its own app.' } },
  social: { titulo: { pt: 'Projeto social', en: 'Community project' }, voltar: { pt: 'Voltar ao projeto social', en: 'Back to the community project' }, resumo: { pt: 'Política da cidade em linguagem clara, com clube do livro e encontros abertos.', en: 'Local politics in plain language, with a book club and open meetups.' } },
  ensino: { titulo: { pt: 'Ensino', en: 'Teaching' }, voltar: { pt: 'Voltar para ensino', en: 'Back to teaching' } },
};

export const inicio = {
  titulo: { pt: 'Vitor Hugo Nascimento, engenheiro de dados', en: 'Vitor Hugo Nascimento, data engineer' },
  resumo: { pt: 'Engenheiro de dados e mentor técnico. Construo plataformas Lakehouse em Databricks e, fora do expediente, ferramentas e aplicativos que resolvem problemas do dia a dia.', en: 'Data engineer and technical mentor. I build Lakehouse platforms on Databricks and, outside work, tools and apps that solve everyday problems.' },
  verProjetos: { pt: 'Ver projetos', en: 'See projects' },
  abrirCurriculo: { pt: 'Abrir currículo', en: 'Open resume' },
  escolha: { pt: 'Escolha um aplicativo para ver as telas', en: 'Choose an app to see its screens' },
  /** Aplicativos do palco da capa. */
  vitrine: [
    {
      id: 'quem-fica',
      frase: { pt: 'Organiza o jogo da semana: presença, times, placar e Pix.', en: 'Runs the weekly game: attendance, teams, score and Pix.' },
      telas: [
        { img: 'qf-membro-meu-jogo', alt: { pt: 'Quem Fica: jogo da quinta com botões Vou e Não vou', en: 'Quem Fica: Thursday game with the I\'m in and I\'m out buttons' } },
        { img: 'qf-placar-dark', alt: { pt: 'Quem Fica: placar da partida, 1 a 0 para o time laranja', en: 'Quem Fica: match score, 1 to 0 for the orange team' } },
        { img: 'qf-times-light', alt: { pt: 'Quem Fica: times laranja e azul sorteados', en: 'Quem Fica: orange and blue teams after the draw' } },
      ],
    },
    {
      id: 'helian',
      frase: { pt: 'Mostra em qual fatura cada compra cai e quanto sobra.', en: 'Shows which bill each purchase lands on and what is left.' },
      telas: [
        { img: 'he-lancar', alt: { pt: 'Mês em Flor: tela para lançar um gasto', en: 'Mês em Flor: screen to add an expense' } },
        { img: 'he-cartoes', alt: { pt: 'Mês em Flor: fatura do cartão com data de fechamento e vencimento', en: 'Mês em Flor: card bill with closing and due dates' } },
        { img: 'he-analises', alt: { pt: 'Mês em Flor: receitas e despesas dos últimos seis meses', en: 'Mês em Flor: income and expenses for the last six months' } },
      ],
    },
    {
      id: 'extrato',
      frase: { pt: 'Avisa o que está acabando e soma a compra do mercado.', en: 'Tells you what is running low and adds up the groceries.' },
      telas: [
        { img: 'de-inicio', alt: { pt: 'Falta em Casa: resumo do mês com valor disponível na meta, em dados de exemplo', en: 'Falta em Casa: month summary with the budget still available, in sample data' } },
        { img: 'de-compra', alt: { pt: 'Falta em Casa: lista de compras com preço de cada item', en: 'Falta em Casa: shopping list with the price of each item' } },
        { img: 'de-estoque', alt: { pt: 'Falta em Casa: estoque de casa com avisos de reposição e validade', en: 'Falta em Casa: home stock with restock and expiry alerts' } },
      ],
    },
    {
      id: 'dia-redondo',
      frase: { pt: 'Fecha o dia com uma tarefa, um cuidado e um descanso.', en: 'Completes the day with one task, one act of care and some rest.' },
      telas: [
        { img: 'dr-tarefas', alt: { pt: 'Dia Redondo: lista de tarefas com focos do dia', en: 'Dia Redondo: task list with the day\'s focus tasks' } },
        { img: 'dr-hoje', alt: { pt: 'Dia Redondo: tela Hoje com duas das três partes do dia fechadas, em dados de exemplo', en: 'Dia Redondo: Today screen with two of the three parts of the day completed, in sample data' } },
        { img: 'dr-semana', alt: { pt: 'Dia Redondo: resumo da semana com dias fechados, hábitos e tarefas, em dados de exemplo', en: 'Dia Redondo: week summary with completed days, habits and tasks, in sample data' } },
      ],
    },
  ],
  entenderCertificacoes: { pt: 'Entender cada certificação', en: 'What each certification means' },
  inglesResumo: { pt: 'TOEFL ITP e curso no CCAA', en: 'TOEFL ITP and a course at CCAA' },
};

export const certs = {
  titulo: { pt: 'Certificações', en: 'Certifications' },
  resumo: { pt: 'O que cada uma avalia, quais competências cobre e até quando vale. As datas vêm das credenciais oficiais.', en: 'What each one tests, which skills it covers and how long it lasts. The dates come from the official credentials.' },
  credencial: { pt: 'Ver credencial oficial', en: 'See official credential' },
  cobre: { pt: 'O que a prova cobre', en: 'What the exam covers' },
  emitida: { pt: 'Emitida em', en: 'Issued on' },
  validade: { pt: 'Validade', en: 'Valid' },
  ate: { pt: 'até', en: 'until' },
  naoExpira: { pt: 'não expira', en: 'does not expire' },
  renovam: { pt: 'Como renovam', en: 'How they are renewed' },
};

export const ingles = {
  titulo: { pt: 'Inglês', en: 'English' },
  resumo: { pt: 'Nível intermediário, B1 no total do TOEFL ITP. Entendo melhor o que ouço e leio do que domino a gramática, e o resultado mostra isso.', en: 'Intermediate level, B1 overall on the TOEFL ITP. I understand what I hear and read better than I handle grammar, and the result shows it.' },
  de: { pt: 'de', en: 'out of' },
  pontos: { pt: 'pontos', en: 'points' },
  oQueE: { pt: 'O que é o TOEFL ITP', en: 'What the TOEFL ITP is' },
};

export const curriculo = {
  titulo: { pt: 'Currículo', en: 'Resume' },
  resumo: { pt: 'Engenheiro de dados e mentor técnico em Matão, São Paulo. Trabalho com plataformas Lakehouse em Databricks.', en: 'Data engineer and technical mentor in Matão, São Paulo, Brazil. I work with Lakehouse platforms on Databricks.' },
  baixar: { pt: 'Baixar em PDF', en: 'Download as PDF' },
  /** Arquivos em public/, criados por `npm run arquivos`. */
  pdf: { pt: '/curriculo-vitor-hugo-nascimento.pdf', en: '/resume-vitor-hugo-nascimento.pdf' },
  trajetoria: { pt: 'Trajetória', en: 'Experience' },
  atual: { pt: 'Momento atual', en: 'Current role' },
  projetos: { pt: 'Projetos', en: 'Projects' },
  ensino: { pt: 'Ensino', en: 'Teaching' },
  palestra: { pt: 'Palestra na Fatec Taquaritinga, novembro de 2026.', en: 'Talk at Fatec Taquaritinga, November 2026.' },
  tecnologias: { pt: 'Tecnologias', en: 'Technologies' },
  certificacoes: { pt: 'Certificações', en: 'Certifications' },
  validaAte: { pt: 'Válida até', en: 'Valid until' },
  naoExpira: { pt: 'Não expira', en: 'Does not expire' },
  formacao: { pt: 'Formação', en: 'Education' },
  ingles: { pt: 'Inglês', en: 'English' },
  toefl: { pt: 'TOEFL ITP: 500 pontos, nível B1', en: 'TOEFL ITP: 500 points, level B1' },
  toeflPartes: { pt: 'Agosto de 2026. Oral B2, leitura B1, gramática A2', en: 'August 2026. Listening B2, reading B1, grammar A2' },
  ccaa: { pt: 'Curso completo no CCAA', en: 'Full course at CCAA' },
  ccaaDetalhe: { pt: '522 horas, concluído em julho de 2026', en: '522 hours, finished in July 2026' },
};

export const contato = {
  titulo: { pt: 'Fale comigo', en: 'Get in touch' },
  curto: { pt: 'Contato', en: 'Contact' },
  resumo: { pt: 'Escreva sobre um projeto, uma palestra ou uma dúvida de dados.', en: 'Write to me about a project, a talk or a data question.' },
  email: { pt: 'E-mail', en: 'Email' },
  foto: { pt: 'Vitor Hugo Nascimento com o microfone durante a palestra', en: 'Vitor Hugo Nascimento with the microphone during the talk' },
};

export const mapa = {
  ensino: { pt: 'Ensino e comunidade', en: 'Teaching and community' },
  sobre: { pt: 'Sobre', en: 'About' },
};

export const naoEncontrada = {
  titulo: { pt: 'Página não encontrada', en: 'Page not found' },
  resumo: { pt: 'O endereço pode ter mudado ou estar incompleto.', en: 'The address may have changed or may be incomplete.' },
  acao: { pt: 'Ir para o início', en: 'Go to the home page' },
};
