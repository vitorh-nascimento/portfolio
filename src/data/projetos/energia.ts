import { igual } from '../../lib/i18n';
import type { Imagem, Projeto } from '../tipos';

/** Trecho de Notebooks/3_Gold/3_1_Gold_Dimension_Country.py, copiado sem mudança. */
const merge = `spark.sql(f"""
    MERGE INTO {table} AS trg
    USING our_world_in_data.silver_layer.country AS src
    ON trg.CountryIsoCode = src.CountryIsoCode
    WHEN MATCHED AND trg.CountryRowHash <> src.CountryRowHash
        THEN UPDATE SET
            trg.CountryName = src.CountryName,
            trg.CountryNamePT = src.CountryNamePT,
            trg.CountryRowHash = src.CountryRowHash
    WHEN NOT MATCHED
        THEN INSERT (CountryName, CountryNamePT, CountryIsoCode, CountryRowHash)
            VALUES (src.CountryName, src.CountryNamePT, src.CountryIsoCode, src.CountryRowHash)
""").display()`;

const dashboard: Imagem = {
  img: 'energia',
  alt: {
    pt: 'Dashboard Energia no mundo: em 2024, 30,81 mil TWh de eletricidade gerada, 32% renovável e 472 g de CO2e por kWh, com a evolução por fonte desde 2000',
    en: 'World energy dashboard, in Portuguese: about 30,810 TWh of electricity generated in 2024, 32% renewable and 472 g of CO2e per kWh, with the trend by source since 2000',
  },
};

export const energia: Projeto = {
  id: 'energia',
  area: 'dados',
  publicado: true,
  nome: { pt: 'Energia no mundo', en: 'World energy data' },
  slug: { pt: 'energia-no-mundo', en: 'world-energy-data' },
  tecnologias: igual('Databricks, PySpark, SQL, Databricks Jobs, Asset Bundles, metric view, AI/BI Dashboard, Genie'),
  cartao: {
    cor: 'coral',
    textos: [{ pt: 'Leva os dados públicos do Our World in Data até um dashboard e um Genie Space, sem contar o mesmo dado duas vezes.', en: 'Takes public data from Our World in Data to a dashboard and a Genie Space, without counting anything twice.' }],
    visual: {
      tipo: 'tela',
      ...dashboard,
    },
    acao: { pt: 'Seguir o caminho do dado', en: 'Follow the data' },
  },
  resumo: { pt: 'Um pipeline no Databricks que leva os dados públicos de energia do Our World in Data até um dashboard e um Genie Space.', en: 'A Databricks pipeline that takes public energy data from Our World in Data to a dashboard and a Genie Space.' },
  links: [{ rotulo: { pt: 'Ver código no GitHub', en: 'See the code on GitHub' }, url: 'https://github.com/vitorh-nascimento/Energy-Our-World-in-Data' }],
  capa: {
    tipo: 'tela',
    cor: 'coral',
    ...dashboard,
  },
  contexto: {
    titulo: { pt: 'O problema', en: 'The problem' },
    paragrafos: [
      { pt: 'A base é um arquivo só, com uma linha por lugar e ano. “Lugar” pode ser o Brasil, a Europa ou o mundo inteiro, tudo na mesma coluna. Somar essa coluna conta o mesmo dado várias vezes.', en: 'The dataset is a single file with one row per place and year. A “place” can be Brazil, Europe or the whole world, all in the same column. Add that column up and you count the same data several times.' },
      { pt: 'Veja a eletricidade gerada em 2024. Todas as linhas somadas dão 248.902 TWh. A linha “World” tem 30.930 TWh. Só os países com código ISO somam 30.813 TWh.', en: 'Take electricity generation in 2024. All the rows add up to 248,902 TWh. The “World” row says 30,930 TWh. Countries with an ISO code alone add up to 30,813 TWh.' },
      { pt: 'O projeto separa os países dos agregados, define o tipo de cada coluna e confere o total a cada carga.', en: 'The project separates countries from aggregates, sets a type for each column and checks the total on every load.' },
      { pt: 'Fonte: Our World in Data, CC BY 4.0, com dados de Ember e Energy Institute.', en: 'Source: Our World in Data, CC BY 4.0, with data from Ember and the Energy Institute.' },
    ],
  },
  passos: {
    titulo: { pt: 'O caminho do dado', en: 'The path of the data' },
    cor: 'coral',
    itens: [
      { nome: igual('Bronze'), texto: { pt: 'Baixa o CSV público e grava tudo como texto, com data, lote e origem da carga.', en: 'Downloads the public CSV and stores everything as text, with the load date, batch and source.' } },
      { nome: igual('Silver'), texto: { pt: 'Define o tipo de cada coluna e fica só com os países que têm código ISO.', en: 'Sets the type of each column and keeps only countries with an ISO code.' } },
      { nome: igual('Gold'), texto: { pt: 'Separa a dimensão, com 220 países, da tabela de fatos, com 17.480 linhas.', en: 'Splits the data into a dimension with 220 countries and a fact table with 17,480 rows.' } },
      { nome: { pt: 'Checagem', en: 'Checks' }, texto: { pt: 'Testa 12 regras. Uma delas compara a soma dos países com a linha “World”, com 1% de folga.', en: 'Tests 12 rules. One compares the sum of all countries with the “World” row, within 1%.' } },
      { nome: igual('Metric view'), texto: { pt: 'Define as medidas em um lugar só. O dashboard e o Genie Space leem dela.', en: 'Defines the measures in one place. The dashboard and the Genie Space both read from it.' } },
    ],
  },
  extra: { tipo: 'codigo', cor: 'coral', codigo: merge, rotulo: { pt: 'Trecho do código que atualiza a dimensão de países na camada Gold', en: 'Code excerpt that updates the country dimension in the Gold layer' } },
  decisoes: {
    titulo: { pt: 'Decisões e limites', en: 'Decisions and limits' },
    itens: [
      { nome: { pt: 'Conferir as colunas antes de gravar', en: 'Check the columns before writing' }, texto: { pt: 'Em 2026 a fonte trocou os nomes das colunas. Se faltar alguma, o job para e diz qual.', en: 'In 2026 the source renamed its columns. If one is missing, the job stops and says which.' } },
      { nome: { pt: 'Gravar só o que mudou', en: 'Write only what changed' }, texto: { pt: 'Na Gold, cada linha tem um hash. Rodar de novo com o mesmo arquivo não altera nenhuma das 17.480 linhas de fatos.', en: 'In Gold, every row has a hash. Running it again with the same file changes none of the 17,480 fact rows.' } },
      { nome: { pt: 'Usar o código ISO como chave', en: 'Use the ISO code as the key' }, texto: { pt: 'Se a fonte mudar o nome de um país, a linha é atualizada e a chave continua a mesma.', en: 'If the source renames a country, the row is updated and the key stays the same.' } },
      { nome: { pt: 'Percentual é soma dividida por soma', en: 'A percentage is a sum divided by a sum' }, texto: { pt: 'A tabela de fatos não guarda percentuais. A metric view soma primeiro e divide depois, sem fazer média de percentuais.', en: 'The fact table stores no percentages. The metric view adds first and divides after, so it never averages percentages.' } },
      { nome: { pt: 'Testar o Genie com outras palavras', en: 'Test Genie with different wording' }, texto: { pt: 'Foram 20 perguntas, cada uma com o SQL esperado. Os valores vieram certos em 20 de 20 na forma original e em 19 de 20 reescritas.', en: 'There were 20 questions, each with its expected SQL. The values were right in 20 out of 20 as first written, and in 19 out of 20 when reworded.' } },
      { nome: { pt: 'Limites', en: 'Limits' }, texto: { pt: '2025 está incompleto, por isso ranking e total mundial usam 2024. As regras rodam depois da gravação: elas avisam do erro, mas não desfazem a carga.', en: 'Data for 2025 is incomplete, so rankings and world totals use 2024. The rules run after the data is written: they flag a problem, but they do not undo the load.' } },
    ],
  },
  curriculo: { pt: 'Pipeline Bronze, Silver e Gold no Databricks, com 12 regras de qualidade, dashboard e Genie Space.', en: 'Bronze, Silver and Gold pipeline on Databricks, with 12 quality rules, a dashboard and a Genie Space.' },
};
