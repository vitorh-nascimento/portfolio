import { igual } from '../../lib/i18n';
import type { Projeto } from '../tipos';

export const genieops: Projeto = {
  id: 'genieops',
  area: 'dados',
  publicado: true,
  nome: igual('Databricks GenieOps'),
  slug: igual('databricks-genieops'),
  tecnologias: igual('Python, Databricks, FastAPI, React'),
  cartao: {
    cor: 'sand',
    textos: [{ pt: 'Trata os Genie Spaces como código. Cada mudança em YAML passa por verificação e testes antes de ir de dev para qa e prod, com backup antes de publicar.', en: 'Treats Genie Spaces as code. Every YAML change is checked and tested before it moves from dev to qa and prod, with a backup before publishing.' }],
    visual: {
      tipo: 'tela',
      img: 'genie',
      alt: { pt: 'Painel do GenieOps com o Space de exemplo de vendas: nota 100 de 100 e lista de tabelas usadas', en: 'GenieOps dashboard with the sample sales Space: score 100 out of 100 and the list of tables used' },
    },
    acao: { pt: 'Ver como funciona', en: 'See how it works' },
  },
  resumo: { pt: 'Um jeito de cuidar dos Genie Spaces como se cuida de código: com revisão, teste e volta segura.', en: 'A way to look after Genie Spaces like code: with review, tests and a safe way back.' },
  links: [{ rotulo: { pt: 'Ver código no GitHub', en: 'See the code on GitHub' }, url: 'https://github.com/vitorh-nascimento/databricks-genie-ops' }],
  capa: {
    tipo: 'tela',
    cor: 'sand',
    img: 'genie',
    alt: { pt: 'Painel do GenieOps: nota do Space, resultado dos testes e inventário de tabelas', en: 'GenieOps dashboard: Space score, test results and table inventory' },
  },
  contexto: {
    titulo: { pt: 'O problema', en: 'The problem' },
    paragrafos: [
      { pt: 'O Genie responde perguntas de negócio em linguagem natural. Funciona bem na demonstração. Em produção, com vários times e ambientes, cada ajuste feito na tela vira um risco.', en: 'Genie answers business questions in plain language. It works well in a demo. In production, with several teams and environments, every change made on the screen becomes a risk.' },
      { pt: 'Não há revisão do que mudou. Corrigir uma pergunta pode quebrar outras duas sem ninguém notar. E a atualização substitui a configuração inteira, sem caminho de volta.', en: 'There is no review of what changed. Fixing one question can break two others without anyone noticing. And an update replaces the whole configuration, with no way back.' },
    ],
  },
  passos: {
    titulo: { pt: 'O caminho de uma mudança', en: 'The path of a change' },
    cor: 'sand',
    itens: [
      { nome: { pt: 'Escrever', en: 'Write' }, texto: { pt: 'O Space vira quatro arquivos YAML: dados gerais, fontes, instruções e perguntas de teste.', en: 'The Space becomes four YAML files: general settings, sources, instructions and test questions.' } },
      { nome: { pt: 'Verificar', en: 'Check' }, texto: { pt: 'A checagem aponta erros e dá uma nota de 0 a 100.', en: 'The check points out errors and gives a score from 0 to 100.' } },
      { nome: { pt: 'Testar', en: 'Test' }, texto: { pt: 'As perguntas rodam de novo e mostram o que melhorou ou piorou.', en: 'The questions run again and show what got better or worse.' } },
      { nome: { pt: 'Guardar', en: 'Save' }, texto: { pt: 'Um backup do Space atual é salvo antes de publicar.', en: 'The current Space is backed up before publishing.' } },
      { nome: { pt: 'Promover', en: 'Promote' }, texto: { pt: 'O mesmo YAML segue de dev para qa e prod.', en: 'The same YAML moves from dev to qa and prod.' } },
    ],
  },
  extra: {
    tipo: 'tela',
    cor: 'sage',
    img: 'genie-bmk',
    pularMargem: true,
    alt: { pt: 'Lista de perguntas de teste do Space de exemplo, com o resultado de cada uma', en: 'List of test questions for the sample Space, with the result of each one' },
  },
  decisoes: {
    titulo: { pt: 'Decisões do projeto', en: 'Project decisions' },
    itens: [
      { nome: { pt: 'Comparar resultados, não o texto do SQL', en: 'Compare results, not SQL text' }, texto: { pt: 'Duas consultas diferentes podem estar certas. O teste compara o que elas devolvem, com tolerância para decimais.', en: 'Two different queries can both be right. The test compares what they return, with a tolerance for decimals.' } },
      { nome: { pt: 'Impedir cola nos testes', en: 'No cheating on the tests' }, texto: { pt: 'A verificação bloqueia exemplos parecidos demais com as perguntas de teste. Sem isso, a nota sobe sem o Genie ter melhorado.', en: 'The check blocks examples that look too much like the test questions. Without it, the score goes up while Genie gets no better.' } },
      { nome: { pt: 'Só leitura por padrão', en: 'Read-only by default' }, texto: { pt: 'A análise e os testes não alteram tabelas. Comandos de escrita são bloqueados antes de chegar ao banco.', en: 'Analysis and tests never change tables. Write commands are blocked before they reach the database.' } },
      { nome: { pt: 'Diagnóstico sugere, pessoa decide', en: 'The tool suggests, a person decides' }, texto: { pt: 'A ferramenta mostra a causa provável de cada falha e propõe a correção. Ela não muda o Space sozinha.', en: 'The tool shows the likely cause of each failure and proposes a fix. It does not change the Space by itself.' } },
    ],
  },
  curriculo: { pt: 'Genie Spaces como código, com verificação, testes, backup e promoção entre ambientes.', en: 'Genie Spaces as code, with checks, tests, backup and promotion between environments.' },
};
