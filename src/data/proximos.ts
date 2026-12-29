import { igual, type Texto } from '../lib/i18n';

/** Projeto que ainda não começou. Quando ficar pronto, vira um arquivo em `projetos/` e sai daqui. */
export interface Proximo {
  id: string;
  nome: Texto;
  pergunta: Texto;
  plano: Texto;
  tecnologias: Texto;
}

/** A ordem desta lista é a ordem no site. */
export const proximos: Proximo[] = [
  {
    id: 'bicicletas',
    nome: { pt: 'Onde vai faltar bicicleta', en: 'Where bikes will run out' },
    pergunta: { pt: 'Dá para avisar que uma estação de bicicleta compartilhada vai ficar vazia?', en: 'Can we warn riders that a bike-share station is about to run empty?' },
    plano: { pt: 'Coletar a situação das estações de São Paulo a cada cinco minutos e mostrar onde e quando faltam bicicletas.', en: 'Collect the status of São Paulo stations every five minutes and show where and when bikes run out.' },
    tecnologias: igual('Pub/Sub, Dataflow, BigQuery'),
  },
  {
    id: 'dengue',
    nome: { pt: 'Dengue: o clima avisa antes?', en: 'Dengue: does the weather warn us first?' },
    pergunta: { pt: 'Chuva e temperatura ajudam a prever os casos das próximas quatro semanas?', en: 'Do rain and temperature help predict cases over the next four weeks?' },
    plano: { pt: 'Unir casos e clima de dez cidades paulistas, incluindo Matão, e comparar o modelo com uma regra simples.', en: 'Combine case and weather data for ten cities in São Paulo state, including Matão, and compare the model with a simple rule.' },
    tecnologias: igual('Databricks, MLflow, Python'),
  },
  {
    id: 'sql-em-portugues',
    nome: { pt: 'Qual IA entende SQL em português', en: 'Which AI understands SQL in Portuguese' },
    pergunta: { pt: 'Quanto os modelos erram quando a pergunta é feita em português?', en: 'How often do models get it wrong when the question is asked in Portuguese?' },
    plano: { pt: 'Fazer as mesmas 100 perguntas em português e inglês, executar o SQL e comparar os resultados.', en: 'Ask the same 100 questions in Portuguese and English, run the SQL and compare the results.' },
    tecnologias: igual('Claude API, Databricks, SQL'),
  },
];
