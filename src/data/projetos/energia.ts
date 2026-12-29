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
  achados: {
    titulo: { pt: 'O que os dados mostram', en: 'What the data shows' },
    grafico: {
      titulo: { pt: 'Parte renovável em 2024: na eletricidade e na energia total, que inclui transporte e calor', en: 'Renewable share in 2024: in electricity and in total energy, which includes transport and heat' },
      cor: 'sand',
      series: [{ pt: 'Eletricidade', en: 'Electricity' }, { pt: 'Energia total', en: 'Total energy' }],
      linhas: [
        { nome: { pt: 'Brasil', en: 'Brazil' }, valores: [87, 36] },
        { nome: { pt: 'Alemanha', en: 'Germany' }, valores: [59, 15] },
        { nome: { pt: 'China', en: 'China' }, valores: [34, 8] },
        { nome: { pt: 'Estados Unidos', en: 'United States' }, valores: [24, 7] },
        { nome: { pt: 'Mundo', en: 'World' }, valores: [32, 8] },
      ],
    },
    itens: [
      { nome: { pt: 'Eletricidade limpa não é energia limpa', en: 'Clean electricity is not clean energy' }, texto: { pt: 'No Brasil, 87% da eletricidade de 2024 veio de fontes renováveis. Na energia total, a parte cai para 36%: só o petróleo responde por 47%.', en: 'In Brazil, 87% of electricity in 2024 came from renewable sources. In total energy the share drops to 36%: oil alone accounts for 47%.' } },
      { nome: { pt: 'Na Alemanha, a renovável cresceu e a nuclear acabou', en: 'In Germany, renewables grew and nuclear ended' }, texto: { pt: 'De 2000 a 2024, a renovável foi de 1% para 15% da energia total, e a nuclear, de 13% para zero. Por isso a parte fóssil quase não mudou: de 86% para 85%. Em TWh, a energia fóssil caiu 30%, porque o país passou a usar menos energia.', en: 'From 2000 to 2024, renewables went from 1% to 15% of total energy, and nuclear from 13% to zero. That is why the fossil share barely moved: from 86% to 85%. In TWh, fossil energy fell 30%, because the country now uses less energy.' } },
      { nome: { pt: 'A parte fóssil caiu, mas a quantidade subiu', en: 'The fossil share fell, but the amount rose' }, texto: { pt: 'No mundo, a parte fóssil da eletricidade foi de 65% em 2000 para 59% em 2024. Como a geração total dobrou, a eletricidade fóssil cresceu 85%, de 9.876 para 18.236 TWh.', en: 'Worldwide, the fossil share of electricity went from 65% in 2000 to 59% in 2024. Because total generation doubled, fossil electricity grew 85%, from 9,876 to 18,236 TWh.' } },
      { nome: { pt: 'A solar saiu de quase nada', en: 'Solar started from almost nothing' }, texto: { pt: 'Foram 32 TWh em 2010 e 2.136 TWh em 2024, ou 7% da eletricidade do mundo. A China gerou 39% desse total.', en: 'It went from 32 TWh in 2010 to 2,136 TWh in 2024, or 7% of the world’s electricity. China generated 39% of that.' } },
      { nome: { pt: 'Cada kWh emite menos, o total emite mais', en: 'Each kWh emits less, the total emits more' }, texto: { pt: 'De 2000 a 2024, a emissão média caiu de 527 para 472 g de CO2e por kWh. As emissões da eletricidade subiram 80%, contando o ciclo de vida de cada fonte.', en: 'From 2000 to 2024, average emissions fell from 527 to 472 g of CO2e per kWh. Emissions from electricity rose 80%, counting the life cycle of each source.' } },
    ],
  },
  passos: {
    titulo: { pt: 'O caminho do dado', en: 'The path of the data' },
    cor: 'coral',
    itens: [
      { nome: igual('Bronze'), texto: { pt: 'Baixa o CSV público, com 130 colunas, e grava tudo como texto, com data, lote, origem e hash do arquivo.', en: 'Downloads the public CSV, with 130 columns, and stores everything as text, with the load date, batch, source and file hash.' } },
      { nome: igual('Silver'), texto: { pt: 'Define o tipo de cada coluna e fica só com os países que têm código ISO.', en: 'Sets the type of each column and keeps only countries with an ISO code.' } },
      { nome: igual('Gold'), texto: { pt: 'Separa a dimensão, com 220 países, da tabela de fatos, com 17.480 linhas.', en: 'Splits the data into a dimension with 220 countries and a fact table with 17,480 rows.' } },
      { nome: { pt: 'Checagem', en: 'Checks' }, texto: { pt: 'Testa 17 regras. Duas delas comparam a soma dos países com a linha “World”, com 1% de folga: uma para a eletricidade, outra para a energia total.', en: 'Tests 17 rules. Two compare the sum of all countries with the “World” row, within 1%: one for electricity, one for total energy.' } },
      { nome: igual('Metric view'), texto: { pt: 'Define as 32 medidas em um lugar só. O dashboard e o Genie Space leem dela, então o mesmo percentual tem sempre a mesma conta.', en: 'Defines all 32 measures in one place. The dashboard and the Genie Space both read from it, so a percentage is always calculated the same way.' } },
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
      { nome: { pt: 'Separar a bioenergia', en: 'Split out bioenergy' }, texto: { pt: 'A fonte tem uma coluna que soma bioenergia e geotérmica. Lida como biomassa, ela dava 5,6 TWh para a Islândia em 2024, quando o país não teve nenhum. Agora são duas medidas.', en: 'The source has a column that adds up bioenergy and geothermal. Read as biomass, it gave Iceland 5.6 TWh in 2024, when the country had none. Now there are two measures.' } },
      { nome: { pt: 'Medir as respostas do Genie', en: 'Measure Genie’s answers' }, texto: { pt: 'São 41 perguntas com o SQL esperado, cada uma também com outras palavras. Com ajustes nas instruções, os valores certos foram de 78 para 82, em 82. Como os ajustes usaram essas mesmas perguntas, testei outras 24, cada uma duas vezes: 44 de 48 certas. Escrevi mais quatro instruções e testei com 24 perguntas novas: 47 de 48. Nas duas, aceitei diferença de 0,1 no arredondamento.', en: 'There are 41 questions with their expected SQL, each one also asked in different words. With adjusted instructions, the right values went from 78 to 82, out of 82. Because I had used these same questions to make the adjustments, I tested another 24, each one twice: 44 out of 48 were right. I wrote four more instructions and tested with 24 new questions: 47 out of 48. In both rounds I accepted a rounding difference of 0.1.' } },
      { nome: { pt: 'Testar sem o Databricks', en: 'Test without Databricks' }, texto: { pt: 'As regras de qualidade também rodam no DuckDB, a cada pull request. Para cada regra, o teste provoca um erro e confirma que ela acusa.', en: 'The quality rules also run on DuckDB, on every pull request. For each rule, a test causes an error and confirms that the rule catches it.' } },
      { nome: { pt: 'Limites', en: 'Limits' }, texto: { pt: '2025 está incompleto, por isso ranking e total mundial usam 2024. O Genie ainda erra perguntas sobre “este ano”: na do Brasil, uma vez usou 2024 sem avisar e na outra somou todos os anos. A energia total por fonte só existe para 79 países, que somam 97% do total. As regras rodam depois da gravação: elas avisam do erro, mas não desfazem a carga.', en: 'Data for 2025 is incomplete, so rankings and world totals use 2024. Genie still gets questions about “this year” wrong: asked about Brazil, it used 2024 without saying so once, and added up every year the other time. Total energy by source exists for only 79 countries, which make up 97% of the total. The rules run after the data is written: they flag a problem, but they do not undo the load.' } },
    ],
  },
  curriculo: { pt: 'Pipeline Bronze, Silver e Gold no Databricks, com 17 regras de qualidade, dashboard e Genie Space.', en: 'Bronze, Silver and Gold pipeline on Databricks, with 17 quality rules, a dashboard and a Genie Space.' },
};
