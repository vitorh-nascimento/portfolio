// Confere todas as páginas de dist/: rolagem lateral, acessibilidade (axe, WCAG AA), nitidez das imagens,
// links internos, erros no console, animações e termos que não podem aparecer. Uso: npm run build && npm run conferir
// Com `-- --capturas pasta`, em vez do axe, salva uma imagem de cada página, largura e tema.
import { access, mkdir, readdir, readFile } from 'node:fs/promises';
import { AxeBuilder } from '@axe-core/playwright';
import sharp from 'sharp';
import { abrirNavegador, comServidor } from './navegador.mjs';

const larguras = [360, 768, 1280];
const temas = ['light', 'dark'];
const proibidos = [
  /quem-fica\.vercel\.app/, // site de outras pessoas
  /vitorh-nascimento\/(quem-fica|helian|extrato|vamos)/i, // o site não aponta para o código dos aplicativos
  // Nomes antigos dos aplicativos
  /Helian (Despensa|Finanças|Pessoal)/,
  /Controle de Vida/,
  /tridia/i,
  /Sobra do Mês|sobra-do-mes/,
  /vínculo com partidos|party ties/i, // fora do texto do site
  /[—–]/, // sem travessões
];

const posicao = process.argv.indexOf('--capturas');
const pasta = posicao > 0 ? process.argv[posicao + 1] : undefined;
if (posicao > 0 && !pasta) throw new Error('Informe a pasta: npm run conferir -- --capturas pasta');
if (pasta) await mkdir(pasta, { recursive: true });

const problemas = [];
const arquivos = (await readdir('dist', { recursive: true })).map((a) => a.replaceAll('\\', '/'));
const html = arquivos.filter((arquivo) => arquivo.endsWith('.html'));
const caminhos = html.map((arquivo) => `/${arquivo.replace(/index\.html$/, '')}`);

const ids = new Map();
const conteudos = new Map();
for (const [i, arquivo] of html.entries()) {
  const conteudo = await readFile(`dist/${arquivo}`, 'utf8');
  conteudos.set(caminhos[i], conteudo);
  ids.set(caminhos[i], new Set([...conteudo.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

for (const [caminho, conteudo] of conteudos) {
  for (const termo of proibidos) if (termo.test(conteudo)) problemas.push(`${caminho}: termo proibido ${termo}`);
  for (const [, link] of conteudo.matchAll(/<a\s[^>]*href="([/#][^"]*)"/g)) {
    const [destino, ancora] = link.split('#');
    const pagina = destino || caminho;
    if (ids.has(pagina)) {
      if (ancora && !ids.get(pagina).has(ancora)) problemas.push(`${caminho}: âncora inexistente ${link}`);
    } else {
      await access(`dist${pagina}`).catch(() => problemas.push(`${caminho}: link quebrado ${link}`));
    }
  }
}

const tamanhos = {};
for (const arquivo of arquivos.filter((a) => a.endsWith('.webp'))) {
  const { width, height } = await sharp(`dist/${arquivo}`).metadata();
  tamanhos[`/${arquivo}`] = [width, height];
}

async function conferir(contexto, endereco, caminho, tema) {
  const pagina = await contexto.newPage();
  const onde = (largura) => `${caminho} ${largura}px ${tema}`;
  pagina.on('pageerror', (erro) => problemas.push(`${caminho}: erro no console: ${erro.message}`));
  pagina.on('console', (m) => m.type() === 'error' && problemas.push(`${caminho}: ${m.text()}`));

  for (const largura of larguras) {
    await pagina.setViewportSize({ width: largura, height: 800 });
    if (largura === larguras[0]) await pagina.goto(endereco + caminho);
    const { sobra, borradas, quebradas } = await pagina.evaluate(async (tamanhos) => {
      const imagens = [...document.images];
      for (const imagem of imagens) imagem.loading = 'eager';
      // decode() também falha quando a nova largura troca o arquivo no meio da leitura. Tenta por até 5 s antes de reprovar.
      const quebradas = [];
      const carregar = async (imagem) => {
        for (let i = 0; i < 50; i++) {
          if (await imagem.decode().then(() => true, () => false)) return;
          await new Promise((r) => setTimeout(r, 100));
        }
        quebradas.push(imagem);
      };
      await Promise.all([document.fonts.ready, ...imagens.map(carregar)]);
      const medir = () => {
        const borradas = [];
        for (const imagem of imagens.filter((i) => !quebradas.includes(i))) {
          const [larguraReal, alturaReal] = tamanhos[decodeURI(new URL(imagem.currentSrc).pathname)];
          const { width, height } = imagem.getBoundingClientRect();
          const escala = Math.max(width / larguraReal, height / alturaReal);
          if (escala * devicePixelRatio > 1.05) borradas.push(`${imagem.currentSrc.split('/').pop()} (${Math.round(width)}px)`);
        }
        return borradas;
      };
      // Ao mudar a largura, o navegador ainda baixa a versão maior. Espera até 5 s antes de reprovar.
      let borradas = medir();
      for (let i = 0; borradas.length && i < 50; i++) {
        await new Promise((r) => setTimeout(r, 100));
        borradas = medir();
      }
      return { sobra: document.documentElement.scrollWidth - innerWidth, borradas, quebradas: quebradas.map((i) => (i.currentSrc || i.src).split('/').pop()) };
    }, tamanhos);
    if (sobra > 0) problemas.push(`${onde(largura)}: rolagem lateral de ${sobra}px`);
    if (quebradas.length) problemas.push(`${onde(largura)}: imagem não abre ${quebradas.join(', ')}`);
    if (borradas.length) problemas.push(`${onde(largura)}: imagem sem nitidez ${borradas.join(', ')}`);
    if (!pasta && largura !== 768) {
      const { violations } = await new AxeBuilder({ page: pagina }).analyze();
      for (const v of violations) problemas.push(`${onde(largura)}: axe ${v.id}: ${v.nodes[0].target} (${v.nodes.length})`);
    }
    if (pasta) {
      const nome = caminho.replaceAll('/', '_').replace(/^_|_$|\.html$/g, '') || 'inicio';
      await pagina.screenshot({ path: `${pasta}/${nome}-${largura}-${tema}.png`, fullPage: true });
    }
  }
  await pagina.close();
}

/** Com movimento ligado: rola a página toda, troca os aplicativos da capa e vê se tudo parou no lugar. */
async function conferirMovimento(contexto, endereco, caminho, largura) {
  const pagina = await contexto.newPage();
  const onde = `${caminho} ${largura}px com movimento`;
  pagina.on('pageerror', (erro) => problemas.push(`${onde}: erro no console: ${erro.message}`));
  await pagina.goto(endereco + caminho);
  const escolhas = pagina.locator('[data-escolha]');
  for (let i = (await escolhas.count()) - 1; i >= 0; i--) {
    // Metade pelo teclado, metade pelo clique.
    if (i % 2) await escolhas.nth(i).press('Enter');
    else await escolhas.nth(i).click();
    const ativas = await pagina.locator('.cena[data-ativa]:not([inert])').evaluateAll((c) => c.map((x) => x.id));
    const esperada = await escolhas.nth(i).getAttribute('aria-controls');
    if (ativas.join() !== esperada) problemas.push(`${onde}: o botão ${esperada} mostrou ${ativas.join() || 'nada'}`);
  }
  const resto = await pagina.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.6) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 200));
    await Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {})));
    return {
      parados: document.querySelectorAll('[data-espera]:not([data-visto])').length,
      deslocados: [...document.querySelectorAll('[data-sobe], [data-telas] .celular, [data-telas] .tela, [data-sequencia] > *, .cena[data-ativa] .celular')]
        .filter((e) => !['none', 'matrix(1, 0, 0, 1, 0, 0)'].includes(getComputedStyle(e).transform)).length,
      sobra: document.documentElement.scrollWidth - innerWidth,
    };
  });
  if (resto.parados) problemas.push(`${onde}: ${resto.parados} blocos não entraram`);
  if (resto.deslocados) problemas.push(`${onde}: ${resto.deslocados} blocos fora do lugar`);
  if (resto.sobra > 0) problemas.push(`${onde}: rolagem lateral de ${resto.sobra}px`);
  await pagina.close();
}

const navegador = await abrirNavegador();
try {
  await comServidor(async (endereco) => {
    const conferirTema = async (tema) => {
      const contexto = await navegador.newContext({
        colorScheme: tema,
        deviceScaleFactor: pasta ? 1 : 2,
        reducedMotion: 'reduce',
      });
      for (const caminho of caminhos) await conferir(contexto, endereco, caminho, tema);
      await contexto.close();
    };
    await Promise.all(temas.map(conferirTema));
    if (pasta) return;
    const conferirLargura = async (largura) => {
      const contexto = await navegador.newContext({ viewport: { width: largura, height: 800 }, reducedMotion: 'no-preference' });
      for (const caminho of caminhos) await conferirMovimento(contexto, endereco, caminho, largura);
      await contexto.close();
    };
    await Promise.all([360, 1280].map(conferirLargura));
  });
} finally {
  await navegador.close();
}

console.log(`${caminhos.length} páginas, ${larguras.length} larguras, ${temas.length} temas.`);
console.log(problemas.length ? [...new Set(problemas)].join('\n') : 'Nenhum problema.');
process.exitCode = problemas.length ? 1 : 0;
