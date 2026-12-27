import type { Caso, Item } from './tipos';

const repositorio = 'https://github.com/vitorh-nascimento/palestra_factectq_databricks';

export const palestra: Caso = {
  nome: { pt: 'Do cookie ao dashboard', en: 'From cookie to dashboard' },
  resumo: { pt: 'Uma investigação de dados ao vivo para estudantes da Fatec Taquaritinga, em 11 de novembro de 2026.', en: 'A live data investigation for students at Fatec Taquaritinga, on November 11, 2026.' },
  links: [
    { rotulo: { pt: 'Ver material no GitHub', en: 'See the material on GitHub' }, url: repositorio },
    { rotulo: { pt: 'Abrir slides em PDF', en: 'Open the slides (PDF, in Portuguese)' }, url: `${repositorio}/blob/HEAD/docs/slides_palestra_fatec_taquaritinga.pdf` },
  ],
  capa: {
    tipo: 'foto',
    img: 'talk',
    alt: { pt: 'Vitor aponta para o telão, onde o Genie responde qual é o sabor mais vendido', en: 'Vitor pointing at the screen, where Genie answers which flavor sells the most' },
  },
  contexto: {
    titulo: { pt: 'A ideia', en: 'The idea' },
    paragrafos: [
      { pt: 'Fui aluno da Fatec Taquaritinga. Voltei para contar o caminho do estágio em desenvolvimento até a engenharia de dados e mostrar como é o trabalho por dentro.', en: 'I studied at Fatec Taquaritinga. I went back to tell the story from a development internship to data engineering and to show what the job is like from the inside.' },
      { pt: 'A palestra virou uma investigação. A rede de cookies é um exemplo, mas os enganos são os do dia a dia: número que parece queda, padrão bom demais e tabela que não responde sozinha.', en: 'The talk became an investigation. The cookie chain is an example, but the traps are everyday ones: a number that looks like a drop, a pattern that is too good and a table that cannot answer on its own.' },
    ],
  },
  passos: {
    titulo: { pt: 'Os casos', en: 'The cases' },
    cor: 'coral',
    itens: [
      { nome: { pt: 'O inventário', en: 'The inventory' }, texto: { pt: 'Quais tabelas existem e o que cada uma guarda.', en: 'Which tables exist and what each one holds.' } },
      { nome: { pt: 'O relógio suspeito', en: 'The suspicious clock' }, texto: { pt: 'Vendas iguais às 3h e ao meio-dia. Sinal de dado sintético.', en: 'The same sales at 3 a.m. and at noon. A sign of synthetic data.' } },
      { nome: { pt: 'A falsa queda', en: 'The false drop' }, texto: { pt: 'No dia 17, a carga parou às 11h48. Faltava dado, não cliente.', en: 'On the 17th, the load stopped at 11:48 a.m. Data was missing, not customers.' } },
      { nome: { pt: 'A loja campeã', en: 'The top store' }, texto: { pt: 'Vendas de um lado, lojas do outro. O JOIN junta as duas.', en: 'Sales on one side, stores on the other. The JOIN brings them together.' } },
    ],
  },
  extra: { tipo: 'foto', img: 'talk2', alt: { pt: 'Vitor explica no palco uma tabela de resultados projetada no telão', en: 'Vitor on stage explaining a table of results on the big screen' } },
  decisoes: {
    titulo: { pt: 'Depois do SQL', en: 'After the SQL' },
    itens: [
      { nome: { pt: 'Um dashboard para todos verem', en: 'A dashboard everyone can see' }, texto: { pt: 'As consultas dos casos viram gráficos em uma página só.', en: 'The queries from the cases become charts on a single page.' } },
      { nome: { pt: 'Perguntas em português no Genie', en: 'Questions in Portuguese with Genie' }, texto: { pt: '“Qual franquia vendeu mais?” O roteiro pede para comparar o SQL gerado com o do último caso.', en: '“Which franchise sold the most?” The guide asks students to compare the generated SQL with the one from the last case.' } },
      { nome: { pt: 'Sentimento com uma função SQL', en: 'Sentiment with a SQL function' }, texto: { pt: 'Como bônus, a ai_analyze_sentiment classifica avaliações de clientes.', en: 'As a bonus, ai_analyze_sentiment classifies customer reviews.' } },
      { nome: { pt: 'Repetir em casa', en: 'Try it at home' }, texto: { pt: 'Tudo roda no Databricks Free Edition. O roteiro está no GitHub.', en: 'Everything runs on Databricks Free Edition. The guide is on GitHub.' } },
    ],
  },
};

export const certificadoDaPalestra = {
  titulo: { pt: 'Certificado da Fatec', en: 'Certificate from Fatec' },
  texto: { pt: 'A Fatec Taquaritinga certificou a palestra, de uma hora, em 11 de novembro de 2026. O título completo é “Do cookie ao dashboard: uma introdução à área de dados com Databricks”.', en: 'Fatec Taquaritinga certified the one-hour talk on November 11, 2026. The full title translates as “From cookie to dashboard: an introduction to data with Databricks”.' },
  img: 'cert-fatec',
  alt: { pt: 'Certificado da Fatec Taquaritinga: Vitor Hugo Nascimento ministrou a palestra Do cookie ao dashboard em 11 de novembro de 2026, com carga horária de uma hora', en: 'Certificate from Fatec Taquaritinga: Vitor Hugo Nascimento gave the talk Do cookie ao dashboard on November 11, 2026, lasting one hour' },
};

/** Resumo da palestra na página inicial. */
export const chamadaDaPalestra = {
  resumo: { pt: 'Palestra na Fatec Taquaritinga, em novembro de 2026. Voltei à faculdade onde me formei para mostrar o trabalho com dados na prática.', en: 'A talk at Fatec Taquaritinga in November 2026. I went back to the college I graduated from to show what working with data looks like.' },
  foto: { img: 'talk', alt: { pt: 'Vitor no palco da Fatec Taquaritinga aponta para o telão com uma resposta do Genie', en: 'Vitor on stage at Fatec Taquaritinga pointing at the screen with an answer from Genie' } },
  paragrafos: [
    { pt: 'A palestra é uma investigação. Os dados são de uma rede de cookies, um conjunto de exemplo do Databricks, e algumas pistas não batem.', en: 'The talk is an investigation. The data comes from a cookie chain, a Databricks sample dataset, and some of the clues do not add up.' },
    { pt: 'Cada caso se resolve com SQL, no Databricks gratuito. No fim, os mesmos dados viram um dashboard e respondem perguntas em português no Genie.', en: 'Each case is solved with SQL on the free edition of Databricks. At the end, the same data becomes a dashboard and answers questions in Portuguese through Genie.' },
  ],
  certificado: { pt: 'A Fatec emitiu o certificado da palestra.', en: 'Fatec issued a certificate for the talk.' },
  verCertificado: { pt: 'Ver certificado', en: 'See the certificate' },
  acao: { pt: 'Ler os casos', en: 'Read the cases' },
  perguntas: [
    { nome: { pt: 'Por que vende igual às 3h e ao meio-dia?', en: 'Why are sales the same at 3 a.m. and at noon?' }, texto: { pt: 'O dado era sintético. Desconfiar também é análise.', en: 'The data was synthetic. Being suspicious is part of analysis too.' } },
    { nome: { pt: 'Por que as vendas caíram no dia 17?', en: 'Why did sales drop on the 17th?' }, texto: { pt: 'A carga parou às 11h48. Não era queda, era dado faltando.', en: 'The load stopped at 11:48 a.m. It was missing data, not a drop.' } },
    { nome: { pt: 'Qual loja vendeu mais?', en: 'Which store sold the most?' }, texto: { pt: 'Só o JOIN entre vendas e franquias responde.', en: 'Only a JOIN between sales and franchises can tell.' } },
  ] satisfies Item[],
};

export const oficina = {
  nome: { pt: 'Oficina de Dados', en: 'Data Workshop' },
  url: 'https://github.com/vitorh-nascimento/Oficina_de_Dados',
  resumo: {
    pt: 'Material com bases didáticas para aprender em quatro dias, da estatística ao primeiro modelo de machine learning.',
    en: 'Material with teaching datasets for a four-day course, from statistics to a first machine learning model.',
  },
  acao: { pt: 'Abrir a oficina no GitHub', en: 'Open the workshop on GitHub' },
  dias: [{ pt: 'Dia 1: básicos de dados', en: 'Day 1: data basics' }, { pt: 'Dia 2: engenharia de dados', en: 'Day 2: data engineering' }, { pt: 'Dia 3: análise de dados', en: 'Day 3: data analysis' }, { pt: 'Dia 4: ciência de dados', en: 'Day 4: data science' }],
  curriculo: { pt: 'Material de quatro dias, da estatística ao primeiro modelo.', en: 'Four days of material, from statistics to a first model.' },
};
