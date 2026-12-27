import type { Texto } from '../lib/i18n';

export const formacao: { nome: Texto; onde: string }[] = [
  { nome: { pt: 'MBA em Data Science e Analytics', en: 'MBA in Data Science and Analytics' }, onde: 'USP/Esalq' },
  { nome: { pt: 'Análise e Desenvolvimento de Sistemas', en: 'Systems Analysis and Development' }, onde: 'Fatec Taquaritinga' },
];

/** Sem datas nem nome de empresa até o autor decidir. */
export const trajetoria: { cargo: Texto; atual?: true }[] = [
  { cargo: { pt: 'Engenheiro de dados e mentor técnico', en: 'Data engineer and technical mentor' }, atual: true },
  { cargo: { pt: 'Analista de BI', en: 'BI analyst' } },
  { cargo: { pt: 'Estágio em desenvolvimento', en: 'Development internship' } },
];

export const tecnologias: { nome: Texto; lista: string }[] = [
  { nome: { pt: 'Dados', en: 'Data' }, lista: 'Databricks, PySpark, SQL, Power BI' },
  { nome: { pt: 'Desenvolvimento', en: 'Development' }, lista: 'Python, FastAPI, React, TypeScript, Firebase' },
];

/** O relatório do TOEFL nunca entra no site: ele tem dados pessoais. */
export const toefl = {
  total: 500,
  maximo: 677,
  prova: { pt: 'Prova de 1º de agosto de 2026. O resultado vale por dois anos.', en: 'Test taken on August 1, 2026. The result is valid for two years.' },
  partes: [
    { nome: { pt: 'Compreensão oral', en: 'Listening' }, nivel: 'B2', texto: { pt: '55 pontos, em uma escala de 31 a 68. Entendo o sentido implícito em diálogos curtos e a ideia principal de aulas e conversas mais longas.', en: '55 points, on a scale from 31 to 68. I understand implied meaning in short dialogues and the main idea of lectures and longer conversations.' } },
    { nome: { pt: 'Leitura', en: 'Reading' }, nivel: 'B1', texto: { pt: '54 pontos, em uma escala de 31 a 67. Entendo textos acadêmicos simples e bem organizados, com vocabulário frequente.', en: '54 points, on a scale from 31 to 67. I understand simple, well-organized academic texts with common vocabulary.' } },
    { nome: { pt: 'Estrutura e gramática', en: 'Structure and grammar' }, nivel: 'A2', texto: { pt: '41 pontos, em uma escala de 31 a 68. Uso tempos verbais e conectivos comuns. É o ponto que mais preciso melhorar.', en: '41 points, on a scale from 31 to 68. I use common verb tenses and connectors. This is what I most need to improve.' } },
  ],
  explicacao: [
    { pt: 'É uma prova da ETS, a organização que também faz o TOEFL iBT. Ela mede o inglês usado no ambiente acadêmico, em três partes: compreensão oral, gramática e leitura. A escala começa em 310 e vai até 677.', en: 'It is a test from ETS, the organization that also makes the TOEFL iBT. It measures the English used in academic settings, in three parts: listening, grammar and reading. The scale runs from 310 to 677.' },
    { pt: 'As letras seguem o quadro europeu de idiomas, que vai de A1, iniciante, até C2, domínio completo.', en: 'The letters follow the European language framework, which goes from A1, beginner, to C2, full command.' },
    { pt: 'As partes que fiz não avaliam fala nem produção de texto. Por isso, este resultado não comprova essas duas habilidades.', en: 'The parts I took do not test speaking or writing. So this result does not prove those two skills.' },
  ],
};

export const ccaa = {
  titulo: { pt: 'Curso no CCAA', en: 'Course at CCAA' },
  paragrafos: [
    { pt: 'O CCAA é uma rede brasileira de escolas de idiomas. Concluí o curso de inglês em julho de 2026, com 522 horas e média 85,38.', en: 'CCAA is a Brazilian chain of language schools. I finished the English course in July 2026, with 522 hours and an average grade of 85.38.' },
    { pt: 'O certificado mostra que terminei o curso. Quem mede o meu nível é o TOEFL ITP, feito no mês seguinte.', en: 'The certificate shows that I finished the course. My level is measured by the TOEFL ITP, taken the following month.' },
  ],
  img: 'cert-ccaa',
  alt: { pt: 'Certificado do CCAA em nome de Vitor Hugo do Nascimento: curso de inglês de 522 horas, concluído em julho de 2026 com média 85,38', en: 'CCAA certificate in the name of Vitor Hugo do Nascimento: 522-hour English course, finished in July 2026 with an average of 85.38' },
};
