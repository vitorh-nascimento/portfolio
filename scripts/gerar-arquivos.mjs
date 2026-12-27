// Cria os currículos em PDF e as imagens de compartilhamento em public/.
// Uso: npm run arquivos. Rode de novo quando mudar o currículo ou a abertura, e depois refaça o build.
import { readFile, writeFile } from 'node:fs/promises';
import { abrirNavegador, comServidor } from './navegador.mjs';

const base64 = async (caminho, tipo) => `data:${tipo};base64,${await readFile(caminho, 'base64')}`;
const fonte = (nome, peso) =>
  base64(`node_modules/@fontsource/${nome}/files/${nome}-latin-${peso}-normal.woff2`, 'font/woff2');
const tela = (nome) => base64(`src/assets/img/${nome}@2.webp`, 'image/webp');

const cargos = { pt: 'Engenheiro de dados e mentor técnico', en: 'Data engineer and technical mentor' };
const curriculos = {
  '/curriculo/': 'public/curriculo-vitor-hugo-nascimento.pdf',
  '/en/resume/': 'public/resume-vitor-hugo-nascimento.pdf',
};

const [titulo, texto, ...telas] = await Promise.all([
  fonte('barlow-condensed', 600),
  fonte('barlow', 500),
  tela('qf-placar-dark'),
  tela('qf-times-light'),
]);

const cartao = (cargo) => `<!doctype html><style>
  @font-face { font-family: T; src: url(${titulo}) }
  @font-face { font-family: B; src: url(${texto}) }
  * { box-sizing: border-box; margin: 0 }
  body { width: 1200px; height: 630px; overflow: hidden; display: flex; background: #c2dbc8; color: #0b0a09 }
  div { width: 640px; padding: 0 0 64px 72px; align-self: end }
  h1 { font: 600 122px/.9 T; letter-spacing: -.012em }
  p { font: 500 34px/1.3 B; margin-top: 28px; text-wrap: balance }
  img { width: 268px; border: 6px solid #0b0a09; border-radius: 24px; position: absolute; top: 72px; left: 626px }
  img + img { top: 132px; left: 910px }
</style><div><h1>Vitor Hugo Nascimento</h1><p>${cargo}</p></div>${telas.map((t) => `<img src="${t}">`).join('')}`;

const navegador = await abrirNavegador();
try {
  const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [idioma, cargo] of Object.entries(cargos)) {
    await pagina.setContent(cartao(cargo));
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.screenshot({ path: `public/og-${idioma}.png` });
  }

  await pagina.setViewportSize({ width: 180, height: 180 });
  await pagina.setContent(`<style>body{margin:0}svg{display:block}</style>${await readFile('public/favicon.svg', 'utf8')}`);
  // O iPhone já arredonda o ícone, então o fundo vai até a borda.
  await pagina.evaluate(() => document.querySelector('rect').setAttribute('rx', '0'));
  await pagina.screenshot({ path: 'public/apple-touch-icon.png' });

  await comServidor(async (endereco) => {
    for (const [caminho, arquivo] of Object.entries(curriculos)) {
      await pagina.goto(endereco + caminho);
      // Links internos apontariam para o servidor local dentro do PDF.
      await pagina.evaluate(() => {
        for (const link of document.querySelectorAll('a[href^="/"], a[href^="#"]')) link.removeAttribute('href');
        return document.fonts.ready;
      });
      await writeFile(arquivo, await pagina.pdf({ preferCSSPageSize: true, tagged: true }));
    }
  });
} finally {
  await navegador.close();
}
console.log('Arquivos criados em public/.');
