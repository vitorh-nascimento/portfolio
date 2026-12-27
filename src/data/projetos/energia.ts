import { igual } from '../../lib/i18n';
import type { Projeto } from '../tipos';

const merge = `MERGE INTO gold_layer.dim_country AS trg
USING silver_layer.country AS src
ON trg.CountryName = src.CountryName
WHEN MATCHED AND trg.CountryRowHash <> src.CountryRowHash
  THEN UPDATE SET
    trg.CountryIsoCode = src.CountryIsoCode,
    trg.CountryRowHash = src.CountryRowHash
WHEN NOT MATCHED
  THEN INSERT (CountryName, CountryIsoCode, CountryRowHash)
  VALUES (src.CountryName, src.CountryIsoCode, src.CountryRowHash);`;

export const energia: Projeto = {
  id: 'energia',
  area: 'dados',
  publicado: true,
  nome: { pt: 'Energia no mundo', en: 'World energy data' },
  slug: { pt: 'energia-no-mundo', en: 'world-energy-data' },
  tecnologias: igual('Databricks, PySpark, SQL, Databricks Jobs'),
  cartao: {
    cor: 'coral',
    textos: [{ pt: 'Pipeline em camadas com os dados públicos do Our World in Data.', en: 'A layered pipeline built on public data from Our World in Data.' }],
    visual: {
      tipo: 'lista',
      itens: [
        { nome: igual('Bronze'), texto: { pt: 'O arquivo original, com data de carga', en: 'The original file, with its load date' } },
        { nome: igual('Silver'), texto: { pt: 'Dados filtrados e países com código ISO', en: 'Filtered data and countries with ISO codes' } },
        { nome: igual('Gold'), texto: { pt: 'Dimensão de países pronta, camada em andamento', en: 'Country dimension done, layer in progress' } },
      ],
    },
    acao: { pt: 'Seguir o caminho do dado', en: 'Follow the data' },
  },
  resumo: { pt: 'Um pipeline em camadas com dados públicos de energia do Our World in Data. A camada Gold está em andamento.', en: 'A layered pipeline with public energy data from Our World in Data. The Gold layer is in progress.' },
  links: [{ rotulo: { pt: 'Ver código no GitHub', en: 'See the code on GitHub' }, url: 'https://github.com/vitorh-nascimento/Energy-Our-World-in-Data' }],
  capa: { tipo: 'codigo', cor: 'coral', codigo: merge, rotulo: { pt: 'Trecho do código da camada Gold', en: 'Code excerpt from the Gold layer' } },
  contexto: {
    titulo: { pt: 'O ponto de partida', en: 'The starting point' },
    paragrafos: [
      { pt: 'O Our World in Data publica um arquivo único com indicadores de energia de muitos países. É ótimo para consultar, mas mistura países, regiões e muitas colunas na mesma tabela.', en: 'Our World in Data publishes a single file with energy indicators for many countries. It is great for lookups, but it mixes countries, regions and many columns in one table.' },
      { pt: 'O projeto organiza esse arquivo em etapas, para que cada análise parta de uma base limpa e se saiba de onde veio cada número.', en: 'The project organizes that file in stages, so every analysis starts from clean data and you can tell where each number came from.' },
    ],
  },
  passos: {
    titulo: { pt: 'O caminho do dado', en: 'The path of the data' },
    cor: 'coral',
    itens: [
      { nome: igual('Bronze'), texto: { pt: 'Baixa o CSV público, guarda o original em um volume e grava a tabela com data de carga.', en: 'Downloads the public CSV, keeps the original in a volume and writes the table with its load date.' } },
      { nome: igual('Silver'), texto: { pt: 'Filtra e limpa. Separa os países que têm código ISO em uma tabela própria.', en: 'Filters and cleans. Moves countries with an ISO code into their own table.' } },
      { nome: igual('Gold'), texto: { pt: 'A dimensão de países já existe. As próximas tabelas estão em andamento.', en: 'The country dimension is ready. The next tables are in progress.' } },
    ],
  },
  decisoes: {
    titulo: { pt: 'Decisões do projeto', en: 'Project decisions' },
    itens: [
      { nome: { pt: 'Guardar o original', en: 'Keep the original' }, texto: { pt: 'Se uma regra mudar, dá para refazer tudo sem baixar o arquivo de novo.', en: 'If a rule changes, everything can be rebuilt without downloading the file again.' } },
      { nome: { pt: 'Atualizar só o que mudou', en: 'Update only what changed' }, texto: { pt: 'Cada país tem um hash. O MERGE compara esse valor e altera apenas as linhas diferentes.', en: 'Each country has a hash. The MERGE compares that value and changes only the rows that differ.' } },
      { nome: { pt: 'Etapas encadeadas', en: 'Chained steps' }, texto: { pt: 'O Databricks Jobs roda Bronze, Silver e Gold em ordem.', en: 'Databricks Jobs runs Bronze, Silver and Gold in order.' } },
    ],
  },
  curriculo: { pt: 'Pipeline Bronze, Silver e Gold com dados públicos. Gold em andamento.', en: 'Bronze, Silver and Gold pipeline with public data. Gold in progress.' },
};
