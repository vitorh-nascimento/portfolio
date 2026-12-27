// Cria marca/logos/ a partir de src/data/logos.ts: símbolo, símbolo de uma cor e logo com nome e VHN,
// em SVG, e a prancha em PNG. O nome vira desenho, para o arquivo não depender da fonte.
// Uso: npm run logos
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { create } from 'fontkitten';
import { desenho, logos, vhn } from '../src/data/logos.ts';
import { abrirNavegador } from './navegador.mjs';

const pasta = 'marca/logos';
const claro = '#f6f3ed';
const escuro = '#161411';
const fonte = create(await readFile('node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2'));

function escrever(texto, corpo) {
  const escala = corpo / fonte.unitsPerEm;
  let x = 0;
  const letras = fonte.glyphsForString(texto).map((letra) => {
    const parte = `<path transform="translate(${x} 0)" d="${letra.path.toSVG()}"/>`;
    x += letra.advanceWidth;
    return parte;
  });
  return { largura: x * escala, svg: (px, y) => `<g transform="translate(${px} ${y}) scale(${escala} ${-escala})">${letras.join('')}</g>` };
}

const svg = (largura, titulo, conteudo) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(largura)} 96" role="img" aria-label="${titulo}">${conteudo}</svg>`;

/** Símbolo à esquerda; à direita, o nome e, embaixo dele, a assinatura VHN. */
function completa(logo, cor, tinta) {
  const nome = escrever(logo.nome, 56);
  const assinatura = `<path transform="translate(116 73) scale(.19)" d="${vhn.d}"/>`;
  return svg(114 + nome.largura, `${logo.nome}, VHN`, `${desenho(logo, tinta)}<g fill="${cor}">${nome.svg(114, 52)}${assinatura}</g>`);
}

await mkdir(pasta, { recursive: true });
const linhas = [];
for (const [id, logo] of Object.entries(logos)) {
  const arquivo = logo.nome.normalize('NFD').replace(/[^\w ]/g, '').toLowerCase().replaceAll(' ', '-');
  const versoes = {
    simbolo: svg(96, logo.nome, desenho(logo)),
    'simbolo-uma-cor': svg(96, logo.nome, desenho(logo, { fundo: escuro, forma: claro })),
    'para-fundo-claro': completa(logo, escuro),
    'para-fundo-escuro': completa(logo, claro),
  };
  for (const [versao, conteudo] of Object.entries(versoes)) await writeFile(`${pasta}/${arquivo}-${versao}.svg`, conteudo);
  linhas.push({ id, ...versoes });
}

const coluna = (classe, itens) => `<div class="${classe}">${itens.join('')}</div>`;
const navegador = await abrirNavegador();
try {
  const pagina = await navegador.newPage({ viewport: { width: 1500, height: 700 }, deviceScaleFactor: 1.5 });
  await pagina.setContent(`<style>
    body{margin:0;display:grid;grid-template-columns:repeat(4,auto);width:max-content}
    div{display:grid;gap:36px;padding:48px;align-content:start;justify-items:start}
    .claro{background:#f5f3ee}.escuro{background:#0b0a09}.sage{background:#c2dbc8}
    .g svg{height:96px}.m{grid-template-columns:auto auto auto;align-items:center}.m svg{height:96px}.m svg:nth-child(3n+2){height:48px}.m svg:nth-child(3n){height:24px}
  </style>
  ${coluna('claro g', linhas.map((l) => l['para-fundo-claro']))}
  ${coluna('escuro g', linhas.map((l) => l['para-fundo-escuro']))}
  ${coluna('sage m', linhas.flatMap((l) => [l.simbolo, l.simbolo, l.simbolo]))}
  ${coluna('claro g', linhas.map((l) => l['simbolo-uma-cor']))}`);
  await pagina.locator('body').screenshot({ path: `${pasta}/prancha.png` });
} finally {
  await navegador.close();
}
console.log(`${linhas.length} logos em ${pasta}/`);
