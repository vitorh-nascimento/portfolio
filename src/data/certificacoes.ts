import { igual, type Texto } from '../lib/i18n';

export interface Certificacao {
  id: string;
  nome: string;
  emissor: 'Databricks' | 'Microsoft';
  /** Datas em AAAA-MM-DD. `validade: null` quer dizer que não expira. */
  emissao: string;
  validade: string | null;
  descricao: Texto;
  competencias: Texto[];
  credencial: string;
}

export const certificacoes: Certificacao[] = [
  {
    id: 'data-engineer-professional',
    nome: 'Databricks Data Engineer Professional',
    emissor: 'Databricks',
    emissao: '2025-12-29',
    validade: '2027-12-29',
    descricao: { pt: 'A prova avançada de engenharia de dados do Databricks. Avalia se a pessoa constrói, otimiza e mantém pipelines em produção, com segurança e custo sob controle.', en: 'The advanced Databricks data engineering exam. It tests whether a person can build, optimize and maintain production pipelines, with security and cost under control.' },
    competencias: [{ pt: 'Python e SQL para processamento de dados', en: 'Python and SQL for data processing' }, { pt: 'Ingestão, streaming e captura de mudanças (CDC)', en: 'Ingestion, streaming and change data capture (CDC)' }, { pt: 'Qualidade, monitoramento e alertas', en: 'Quality, monitoring and alerts' }, { pt: 'Custo e desempenho', en: 'Cost and performance' }, { pt: 'Segurança e governança com Unity Catalog', en: 'Security and governance with Unity Catalog' }, { pt: 'Testes, CI/CD e deploy', en: 'Testing, CI/CD and deployment' }],
    credencial: 'https://credentials.databricks.com/3125cbab-7ca1-4fd0-9dba-180b9892a681',
  },
  {
    id: 'data-engineer-associate',
    nome: 'Databricks Data Engineer Associate',
    emissor: 'Databricks',
    emissao: '2025-09-29',
    validade: '2027-09-29',
    descricao: { pt: 'Cobre o trabalho essencial de engenharia de dados na plataforma, da chegada do dado ao job agendado.', en: 'Covers the core data engineering work on the platform, from data arriving to the scheduled job.' },
    competencias: [{ pt: 'ETL com PySpark e SQL', en: 'ETL with PySpark and SQL' }, { pt: 'Ingestão com Lakeflow Connect', en: 'Ingestion with Lakeflow Connect' }, { pt: 'Orquestração com Lakeflow Jobs', en: 'Orchestration with Lakeflow Jobs' }, { pt: 'CI/CD com Git', en: 'CI/CD with Git' }, { pt: 'Governança com Unity Catalog', en: 'Governance with Unity Catalog' }],
    credencial: 'https://credentials.databricks.com/307d92a0-50ab-43a6-9fb4-c8bb8ccfce65',
  },
  {
    id: 'data-analyst-associate',
    nome: 'Databricks Data Analyst Associate',
    emissor: 'Databricks',
    emissao: '2026-01-19',
    validade: '2028-01-19',
    descricao: { pt: 'Avalia a análise de dados dentro do Databricks: consultar, modelar, mostrar e compartilhar.', en: 'Tests data analysis inside Databricks: querying, modeling, visualizing and sharing.' },
    competencias: [igual('Databricks SQL'), { pt: 'Dashboards e visualização', en: 'Dashboards and visualization' }, igual('Genie Spaces'), { pt: 'Modelagem e segurança dos dados', en: 'Data modeling and security' }],
    credencial: 'https://credentials.databricks.com/91c82fc6-53cc-4b45-8439-09d6abae74cc',
  },
  {
    id: 'power-bi',
    nome: 'Microsoft Power BI Data Analyst Associate',
    emissor: 'Microsoft',
    emissao: '2023-09-07',
    validade: '2027-09-07',
    descricao: { pt: 'Transformar dados em relatórios que o negócio consegue usar, do tratamento à publicação.', en: 'Turning data into reports the business can use, from preparation to publishing.' },
    competencias: [{ pt: 'Preparar os dados', en: 'Prepare the data' }, { pt: 'Modelar os dados', en: 'Model the data' }, { pt: 'Visualizar e analisar', en: 'Visualize and analyze' }, { pt: 'Gerenciar e proteger o Power BI', en: 'Manage and secure Power BI' }],
    credencial: 'https://learn.microsoft.com/api/credentials/share/pt-br/vitornascimento-5685/70CE0565DECD91E8?sharingId=9F5E774F7DF1A17E',
  },
  {
    id: 'azure-data-fundamentals',
    nome: 'Microsoft Azure Data Fundamentals',
    emissor: 'Microsoft',
    emissao: '2021-06-22',
    validade: null,
    descricao: { pt: 'Os conceitos de base sobre dados na nuvem da Microsoft.', en: 'The basic concepts of data in the Microsoft cloud.' },
    competencias: [{ pt: 'Conceitos de dados', en: 'Data concepts' }, { pt: 'Bancos relacionais e não relacionais no Azure', en: 'Relational and non-relational databases on Azure' }, { pt: 'Cargas de análise no Azure', en: 'Analytics workloads on Azure' }],
    credencial: 'https://learn.microsoft.com/pt-br/users/vitornascimento-5685/credentials/fb34f99769cbb4c5',
  },
  {
    id: 'databricks-fundamentals',
    nome: 'Databricks Fundamentals',
    emissor: 'Databricks',
    emissao: '2025-07-03',
    validade: null,
    descricao: { pt: 'Uma acreditação, mais curta que uma certificação. Confirma o entendimento dos conceitos da plataforma.', en: 'An accreditation, shorter than a certification. It confirms an understanding of the platform\'s concepts.' },
    competencias: [{ pt: 'Plataforma Databricks', en: 'Databricks platform' }, { pt: 'Conceitos de Lakehouse', en: 'Lakehouse concepts' }],
    credencial: 'https://credentials.databricks.com/70c44a93-2b00-4488-aff8-ef0f0ad8e05a',
  },
];

export const renovacao: { emissor: string; cor: 'sand' | 'sky'; paragrafos: Texto[] }[] = [
  {
    emissor: 'Databricks',
    cor: 'sand',
    paragrafos: [{ pt: 'As certificações valem dois anos. Para renovar, é preciso fazer de novo a prova completa, na versão atual.', en: 'The certifications last two years. To renew, you take the full current exam again.' }, { pt: 'A próxima vence em setembro de 2027.', en: 'The next one expires in September 2027.' }],
  },
  {
    emissor: 'Microsoft',
    cor: 'sky',
    paragrafos: [{ pt: 'A de Power BI renova a cada ano, com uma avaliação on-line gratuita. Ela abre seis meses antes do vencimento.', en: 'The Power BI one renews every year with a free online assessment. It opens six months before the expiry date.' }, { pt: 'A de fundamentos não expira.', en: 'The fundamentals one does not expire.' }],
  },
];
