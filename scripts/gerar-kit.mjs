// Cria marca/kit/: logos em PNG, peças de divulgação, carrossel e manual da marca.
// As cores e os símbolos vêm de src/data/logos.ts. Uso: npm run kit
import { mkdir, readFile } from 'node:fs/promises';
import { desenho, logos, vhn } from '../src/data/logos.ts';
import { abrirNavegador } from './navegador.mjs';

const kit = 'marca/kit';
const site = 'vitorhugonascimento.vercel.app';
const claro = '#f6f3ed';
const preto = '#0b0a09';
const b64 = async (caminho, tipo) => `data:${tipo};base64,${await readFile(caminho, 'base64')}`;
const arquivoDaFonte = (nome, peso) => `node_modules/@fontsource/${nome}/files/${nome}-latin-${peso}-normal.woff2`;
const tela = async (nome) => `<img src="${await b64(`src/assets/img/${nome}@2.webp`, 'image/webp')}">`;

for (const pasta of ['logos', 'pecas', 'linkedin']) await mkdir(`${kit}/${pasta}`, { recursive: true });

// ---------- partes ----------

const sol = await readFile('public/favicon.svg', 'utf8');
const simbolo = (id, tinta) => `<svg class="simbolo" viewBox="0 0 96 96">${desenho(logos[id], tinta)}</svg>`;
const letras = `<svg class="vhn" viewBox="0 0 ${vhn.largura} ${vhn.altura}"><path fill="currentColor" d="${vhn.d}"/></svg>`;
const assinatura = async (nome) => (await readFile(`marca/assinaturas/${nome}.svg`, 'utf8')).replace('<svg', '<svg class="ass"');
const T = {};
for (const nome of ['qf-placar-dark', 'qf-chamada-light', 'he-cartoes', 'he-lancar', 'de-inicio', 'de-estoque', 'dr-hoje', 'dr-tarefas', 'genie', 'talk']) T[nome] = await tela(nome);
// Capturas do site no ar. Não são geradas aqui: troque os arquivos quando a página inicial mudar.
for (const nome of ['site-computador', 'site-celular']) T[nome] = `<img src="${await b64(`${kit}/telas/${nome}.png`, 'image/png')}">`;

const painel = await tela('genie');

const apps = {
  'quem-fica': {
    frase: 'O jogo da semana, sem confusão',
    texto: 'Presença, sorteio com rodízio, placar, ranking e Pix da quadra no mesmo lugar.',
    pontos: ['Funciona sem conta, no próprio celular', 'Com login, o grupo vê tudo ao vivo', 'Abre em quadra sem sinal'],
    url: 'quem-fica-app.vercel.app',
    telas: ['qf-placar-dark', 'qf-chamada-light'],
  },
  helian: {
    frase: 'Em qual fatura a compra cai',
    texto: 'Cartões, parcelas e contas do mês, com a sobra prevista sempre à vista.',
    pontos: ['Não pede a senha do banco', 'Importa arquivos CSV e OFX', 'Dá para testar com dados de exemplo'],
    url: 'helian-financas.helianapp.workers.dev',
    telas: ['he-cartoes', 'he-lancar'],
  },
  extrato: {
    frase: 'O mercado do mês em um lugar só',
    texto: 'Meta, lista, estoque e preços. Fechar a compra já abastece a despensa.',
    pontos: ['Funciona sem conta, no navegador', 'O que acaba volta para a lista', 'Mostra em reais o que foi para o lixo'],
    url: 'falta-em-casa.vercel.app',
    telas: ['de-inicio', 'de-estoque'],
  },
  'dia-redondo': {
    frase: 'O dia fecha com descanso',
    texto: 'Uma tarefa, um cuidado e um tempo livre com hora marcada. Falhar um dia não zera nada.',
    pontos: ['Funciona sem cadastro, no navegador', 'Até três tarefas em foco por dia', 'Dado de saúde só entra com aceite'],
    url: 'dia-redondo.web.app',
    telas: ['dr-hoje', 'dr-tarefas'],
  },
};
const ids = Object.keys(apps);
const familiaToda = ['quem-fica', 'helian', 'extrato', 'dia-redondo', 'controle-de-vida'];

const [titulo, ...textos] = await Promise.all([
  b64(arquivoDaFonte('barlow-condensed', 600), 'font/woff2'),
  ...[400, 500, 600].map((peso) => b64(arquivoDaFonte('barlow', peso), 'font/woff2')),
]);

const base = `
  @font-face{font-family:T;src:url(${titulo})}
  ${textos.map((url, i) => `@font-face{font-family:B;font-weight:${400 + i * 100};src:url(${url})}`).join('')}
  *{box-sizing:border-box;margin:0}
  body{font-family:B;font-weight:500;color:${preto};-webkit-print-color-adjust:exact}
  svg,img{display:block}h1,h2,h3{font-family:T;font-weight:600;letter-spacing:-.012em;line-height:.94;text-wrap:balance}
  p{line-height:1.35;text-wrap:pretty}ul{list-style:none;padding:0}
  .p{position:relative;overflow:hidden;break-after:page;break-inside:avoid}.p:last-child{break-after:auto}
  .marca{display:flex;align-items:center;gap:.36em;font:600 1em/1 T;letter-spacing:-.01em}.marca svg{width:1.5em;height:1.5em;flex:none}
  .cel{position:absolute;border:10px solid ${preto};border-radius:52px;overflow:hidden;background:${preto}}.cel img{width:100%}`;

const cel = (nome, x, y, l) => `<div class="cel" style="left:${x}px;top:${y}px;width:${l}px">${T[nome]}</div>`;
const autor = `<div class="marca">${sol}Vitor Hugo Nascimento</div>`;
/** Sobre a cor do próprio app, o quadro some: o recorte alinha o desenho com o texto. */
const doApp = (id) => `<div class="marca">${simbolo(id).replace('0 0 96 96', '14 14 68 68')}${logos[id].nome}</div>`;

// ---------- peças de celular (1080 de largura) ----------

const cssSocial = `
  .s{width:1080px;height:1350px;padding:84px}.s .marca{font-size:52px}
  .s h1{font-size:136px;margin-top:64px}.s h2{font-size:108px}.s p{font-size:40px;margin-top:28px;max-width:21em}
  .s.app{color:${claro}}.story{height:1920px;padding-top:250px}`;

const posicoes = { post: [90, 760, 480, 620, 860, 480], story: [90, 960, 480, 620, 1070, 480] };
const doAppInteiro = (id, formato = 'post') => {
  const { frase, texto, telas } = apps[id];
  const [x1, y1, l1, x2, y2, l2] = posicoes[formato];
  return `<section class="p s app ${formato}" style="background:${logos[id].fundo}">${doApp(id)}<h1>${frase}</h1><p>${texto}</p>${cel(telas[1], x2, y2, l2)}${cel(telas[0], x1, y1, l1)}</section>`;
};

const familia = (formato = 'post') => `<section class="p s ${formato}" style="background:#c2dbc8">${autor}
  <h1>Quatro apps no ar, ainda em construção</h1>
  <div class="grupo">${ids.map((id, i) => `<div style="top:${[60, 0][i % 2]}px">${simbolo(id)}<div class="cel">${T[apps[id].telas[0]]}</div></div>`).join('')}</div></section>`;
const cssFamilia = `.grupo{position:absolute;left:40px;right:40px;top:740px;display:grid;grid-template-columns:repeat(4,1fr);gap:20px}.story .grupo{top:920px}
  .grupo>div{position:relative}.grupo .simbolo{width:112px;height:112px;margin:0 auto 28px}.grupo .cel{position:static;border-width:6px;border-radius:32px}`;

/** Desenho de como cada app divide os dados: um bloco só, um bloco com itens, um por registro ou um por grupo. */
const blocos = {
  extrato: '<rect width="240" height="160" rx="12"/>',
  'dia-redondo': `<rect width="240" height="160" rx="12"/>${[24, 56, 88, 120].map((y) => `<rect x="24" y="${y}" width="192" height="16" rx="4" fill="${claro}"/>`).join('')}`,
  helian: Array.from({ length: 24 }, (_, i) => `<rect x="${(i % 6) * 41}" y="${Math.floor(i / 6) * 41}" width="35" height="35" rx="6"/>`).join(''),
  'quem-fica': '<rect width="240" height="70" rx="12"/><rect y="82" width="114" height="78" rx="12"/><rect x="126" y="82" width="114" height="78" rx="12"/>',
};
const desenhoDosDados = (id) => `<svg class="blocos" viewBox="0 0 240 160" fill="${logos[id].fundo}">${blocos[id]}</svg>`;
const dados = [
  ['extrato', 'Um documento por pessoa', 'Simples. Se dois aparelhos mudam juntos, vale a gravação mais recente.'],
  ['dia-redondo', 'Um documento, unido item a item', 'Dois aparelhos mudaram? O app junta os dois. A conta Google é opcional.'],
  ['helian', 'Um documento por lançamento', 'Duas compras lançadas em aparelhos diferentes não se atropelam.'],
  ['quem-fica', 'Documentos por grupo, dia e jogo', 'Muita gente grava ao mesmo tempo, cada um com a sua permissão.'],
];

const peca = (cor, corpo, formato = 'post', tinta = preto) => `<section class="p s ${formato}" style="background:${cor};color:${tinta}">${corpo}</section>`;
const larga = (nome) => `<div class="larga">${T[nome]}</div>`;

const siteNoAr = (formato = 'post') => peca('#c2dbc8', `${autor}<h1>Site no ar, projetos em construção</h1>${formato === 'story' ? `<p class="url">${site}</p>` : ''}${formato === 'story' ? cel('site-celular', 270, 960, 540) : larga('site-computador')}`, formato);
const genieOps = peca('#c9dcef', `${autor}<h1>Genie Spaces tratados como código</h1><p>Verificação, testes e backup antes de cada publicação.</p>${larga('genie')}`);
const palestra = peca('#ecdcb4', `${autor}<h1>Vendas iguais às 3h e ao meio-dia?</h1><p>Um caso da palestra na Fatec Taquaritinga: o dado era sintético.</p><div class="foto">${T.talk}</div>`);

/** O que cada app faz hoje e a mudança em estudo. Revise antes de cada divulgação. */
const etapas = [
  ['quem-fica', 'O grupo já usa junto, com login.', 'Somar as estatísticas de uma pessoa em vários grupos.'],
  ['helian', 'Cada pessoa tem a sua conta.', 'Um casal cuidar das contas no mesmo lugar.'],
  ['extrato', 'Cada pessoa tem a sua lista.', 'A casa inteira usar a mesma lista.'],
  ['dia-redondo', 'Uso pessoal, com conta opcional.', 'Ouvir quem usa para escolher a próxima mudança.'],
];
const emConstrucao = peca('#f5f3ee', `<h2 style="font-size:96px">Em construção constante</h2>
  <div class="etapas">${etapas.map(([id, hoje, estudo]) => `<div>${simbolo(id)}<div><h3>${logos[id].nome}</h3><p><b>Hoje</b>${hoje}</p><p><b>Em estudo</b>${estudo}</p></div></div>`).join('')}</div>
  <p class="nota-s">Para dividir dados entre pessoas, parte dos apps pode mudar de estrutura.</p>`);

const carrosselSite = [
  siteNoAr(),
  peca('#c9dcef', `<h2>Projetos de dados</h2><ul class="lista"><li><b>Databricks GenieOps</b>Genie Spaces tratados como código</li><li><b>Meeting &amp; Video Intelligence</b>Decisões e pendências de gravações</li><li><b>Energia no mundo</b>Do arquivo público ao dashboard e ao Genie</li></ul>${larga('genie')}`),
  familia(),
  emConstrucao,
  peca('#ecdcb4', `<h2>Palestra e oficina de dados</h2><p>Os casos da palestra na Fatec Taquaritinga e o material de uma oficina de quatro dias, no GitHub.</p><div class="foto">${T.talk}</div>`),
  peca(preto, `${autor}<h1>Visite, teste e me conte o que falhou</h1><p>Projetos, apps, palestra e currículo em um endereço só.</p><p class="url">${site}</p>`, 'fecho', claro),
];
const cssSite = `.larga{position:absolute;left:84px;top:800px;width:1100px;border:8px solid ${preto};border-bottom:0;border-radius:24px 0 0 0;overflow:hidden}.larga img{width:100%}.foto{position:absolute;left:0;right:0;bottom:0;height:620px}.foto img{width:100%;height:100%;object-fit:cover}
  .lista{margin-top:44px;display:grid;gap:22px;font-size:34px}.lista b{display:block;font:600 50px/1.1 T}
  .etapas{margin-top:40px}.etapas>div{display:grid;grid-template-columns:128px 1fr;gap:40px;border-top:3px solid ${preto};padding:24px 0 26px}.etapas h3{font-size:50px}.etapas p{font-size:32px;margin-top:8px;display:grid;grid-template-columns:172px 1fr}.etapas b{font-weight:600}.s .nota-s{position:absolute;bottom:64px;font-size:32px;max-width:28em}
  .story .url{position:static;margin-top:36px}`;

const carrossel = [
  familia(),
  ...ids.map((id) => doAppInteiro(id)),
  `<section class="p s" style="background:#f5f3ee"><h2>Mesmo banco, quatro jeitos de guardar</h2>
    <div class="dados">${dados.map(([id, nome, texto]) => `<div>${desenhoDosDados(id)}<div><h3>${nome}</h3><p>${texto}</p><small>${logos[id].nome}</small></div></div>`).join('')}</div></section>`,
  `<section class="p s fecho" style="background:${preto};color:${claro}">${autor}<h1>Dá para testar sem criar conta</h1>
    <ul>${ids.map((id) => `<li>${simbolo(id)}<span>${logos[id].nome}</span></li>`).join('')}</ul><p class="url">${site}</p></section>`,
];
const cssCarrossel = `.dados{margin-top:44px;display:grid;gap:26px}.dados>div{display:grid;grid-template-columns:220px 1fr;gap:44px;align-items:center;border-top:3px solid ${preto};padding-top:28px}
  .blocos{width:220px}.dados h3{font-size:50px}.dados p{font-size:31px;margin-top:10px}.dados small{display:block;font-size:28px;font-weight:600;margin-top:10px}
  .fecho ul{margin-top:64px;display:grid;gap:28px}.fecho li{display:flex;align-items:center;gap:36px;font:600 76px/1 T}.fecho li svg{width:116px}.s .url{position:absolute;bottom:84px;font-size:50px;font-weight:600;max-width:none}`;

// ---------- posts de dados ----------

const fonteEnergia = 'Fonte: Our World in Data (CC BY 4.0), arquivo baixado em 29/12/2026, com dados de Ember e Energy Institute.';
const barras = (itens) => {
  const maior = Math.max(...itens.map(([, valor]) => valor));
  return `<div class="barras">${itens.map(([nome, valor, rotulo]) => `<div><p><span>${nome}</span><b>${rotulo}</b></p><i style="width:${(valor / maior) * 100}%"></i></div>`).join('')}</div>`;
};
/** Geração de eletricidade em 2024, em TWh. */
const energiaSoma = peca('#ecdcb4', `${autor}<h1>A soma deu 8 vezes o mundo</h1><p>Eletricidade gerada em 2024, na mesma base pública.</p>
  ${barras([['Todas as linhas somadas', 248902, '248.902 TWh'], ['Linha “World”', 30930, '30.930 TWh'], ['Só países com código ISO', 30813, '30.813 TWh']])}<p class="fonte">${fonteEnergia}</p>`);

/** Acertos da extração contra o gabarito, do relatório em databricks/eval no repositório do projeto. */
const reunioes = peca('#c9dcef', `${autor}<h1>A IA leu a reunião. Acertou?</h1><p>Itens extraídos, comparados com um gabarito escrito à mão.</p>
  <div class="placar">${[['Tarefas', '18 de 18', ''], ['Pendências', '12 de 12', ''], ['Decisões', '11 de 12', 'e 3 fora do gabarito']].map(([nome, acertos, extra]) => `<div><h3>${nome}</h3><b>${acertos}</b><small>${extra}</small></div>`).join('')}</div>
  <p class="fonte">Seis transcrições fictícias. Llama 3.3 70B no Databricks, em novembro de 2026.</p>`);

/** Parte renovável da eletricidade gerada, em %, de 2000 a 2025. */
const renovaveis = {
  Brasil: [89.5, 84.3, 85.7, 87.2, 86.0, 87.1, 86.8, 88.2, 84.3, 89.0, 84.8, 87.2, 82.6, 76.8, 73.3, 74.2, 80.5, 79.2, 82.4, 81.4, 83.2, 77.4, 87.7, 89.0, 87.3, 86.6],
  Alemanha: [6.2, 6.5, 7.6, 7.8, 9.5, 10.3, 11.5, 14.2, 14.9, 16.3, 16.9, 20.6, 23.1, 24.1, 26.2, 29.4, 29.5, 33.5, 35.3, 40.2, 44.4, 40.2, 44.4, 54.7, 58.6, 59.1],
  China: [16.6, 19.0, 17.6, 15.0, 16.2, 16.2, 15.6, 15.3, 19.0, 17.9, 18.7, 16.8, 20.0, 20.1, 22.2, 24.0, 24.8, 25.2, 25.6, 26.8, 28.1, 28.7, 30.2, 30.6, 33.7, 37.0],
  'Estados Unidos': [9.2, 7.5, 8.7, 9.0, 8.7, 8.7, 9.4, 8.4, 9.2, 10.5, 10.3, 12.5, 12.2, 12.8, 13.4, 13.6, 15.3, 17.5, 17.4, 18.3, 20.3, 20.7, 22.4, 22.7, 24.1, 25.6],
};
const graficoDeRenovaveis = () => {
  const x = (i) => 60 + i * 23.2;
  const y = (v) => 440 - v * 4.2;
  const grade = [0, 25, 50, 75, 100].map((v) => `<path d="M60 ${y(v)}H640" stroke="${preto}" stroke-opacity=".22" stroke-width="2"/><text x="44" y="${y(v) + 9}" text-anchor="end">${v}</text>`).join('');
  const linhas = Object.entries(renovaveis).map(([pais, valores]) => {
    const forte = pais === 'Alemanha';
    const fim = valores.at(-1);
    return `<path d="M${valores.map((v, i) => `${x(i)} ${y(v)}`).join('L')}" fill="none" stroke="${forte ? '#a8321a' : preto}" stroke-width="${forte ? 10 : 5}" stroke-linejoin="round" stroke-linecap="round"/>
      <text class="pais" x="656" y="${y(fim) + 10}"${forte ? ' fill="#a8321a"' : ''}>${pais} ${Math.round(fim)}%</text>`;
  });
  return `<svg class="grafico" viewBox="0 0 930 490">${grade}${[2000, 2005, 2010, 2015, 2020, 2025].map((ano) => `<text x="${x(ano - 2000)}" y="482" text-anchor="middle">${ano}</text>`).join('')}${linhas.join('')}</svg>`;
};
const energiaRenovaveis = peca('#c2dbc8', `${autor}<h1>Alemanha: de 6% a 59%</h1><p>Parte da eletricidade gerada por fontes renováveis.</p>${graficoDeRenovaveis()}<p class="fonte">${fonteEnergia}</p>`);

const cssDados = `.s .fonte{position:absolute;left:84px;right:84px;bottom:56px;margin:0;font-size:26px;max-width:none}
  .barras{margin-top:56px;display:grid;gap:36px}.barras p{display:flex;justify-content:space-between;align-items:baseline;margin:0;max-width:none}.barras b{font:600 64px/1 T}.barras i{display:block;height:64px;margin-top:14px;background:${preto}}
  .placar{margin-top:56px}.placar>div{display:grid;grid-template-columns:1fr auto;align-items:baseline;border-top:3px solid ${preto};padding:22px 0 26px}.placar h3{font-size:60px}.placar b{font:600 100px/1 T;text-align:right}.placar small{grid-column:2;text-align:right;font-size:36px;font-weight:600}.placar small:empty{display:none}
  .grafico{width:930px;margin-top:40px;font:500 26px B}.grafico .pais{font:600 34px T}`;

// ---------- capa do LinkedIn, cartão e ficha ----------

// A foto de perfil cobre o canto inferior esquerdo da capa, então nada importante fica ali.
const capa = (frase, cargo) => `<section class="p capa"><div class="texto"><h1>${frase}</h1><p>${cargo}</p><div class="site">${sol}${site}</div></div>
  <div class="cartao" style="left:1068px;width:326px;background:#ecdcb4">${painel}</div>
  <div class="cartao" style="left:1410px;width:240px;background:#c2dbc8">${cel('qf-placar-dark', 22, 32, 190)}</div></section>`;
const cssCapa = `.capa{width:1584px;height:396px;background:${preto};color:${claro}}.capa .texto{position:absolute;left:500px;top:58px;white-space:nowrap}.capa h1{font-size:92px;line-height:.92}
  .capa p{font-size:29px;line-height:normal;margin-top:18px;color:#cfc8bb}.site{display:flex;align-items:center;gap:14px;margin-top:28px;font:600 40px/1 T}.site svg{width:60px;height:60px}
  .cartao{position:absolute;top:28px;height:420px;border-radius:16px;overflow:hidden}.cartao>img{position:absolute;left:28px;top:32px;width:640px;border-radius:10px}.capa .cel{border-width:7px;border-radius:30px}`;

const contato = 'vitor.nascimentoprofessional@outlook.com';
const cartao = `<section class="p c" style="background:#33322e;color:${claro}">${sol.replace(/<rect[^>]*>/, '')}</section>
  <section class="p c" style="background:#c2dbc8"><h1>Vitor Hugo Nascimento</h1><p>Engenheiro de dados e mentor técnico</p><p class="fim">${site}<br>${contato}</p></section>`;
const cssCartao = `@page{size:96mm 56mm;margin:0}.c{width:96mm;height:56mm;padding:9mm}.c svg{width:34mm;margin:2mm auto}.c h1{font-size:8.4mm}.c p{font-size:3.1mm;margin-top:1.6mm}.c .fim{position:absolute;bottom:8mm;font-size:2.7mm;line-height:1.5}`;

const ficha = `<section class="p f"><header>${autor}<h1>Quatro apps para o dia a dia</h1><p>Abrem no navegador do celular ou do computador, em português e sem anúncios. Seguem em construção: telas e recursos ainda mudam.</p></header>
  ${ids.map((id) => `<article style="background:${logos[id].fundo}"><div>${doApp(id)}<h2>${apps[id].frase}</h2><ul>${apps[id].pontos.map((x) => `<li>${x}</li>`).join('')}</ul><b>${apps[id].url}</b></div><div class="t">${T[apps[id].telas[0]]}</div></article>`).join('')}
  <footer><span>${site}</span><span>${contato}</span></footer></section>`;
const cssFicha = `@page{size:210mm 297mm;margin:0}.f{width:210mm;height:297mm;padding:13mm;background:#f5f3ee}.f .marca{font-size:5.6mm}.f h1{font-size:14mm;margin-top:5mm}.f header p{font-size:4.2mm;margin-top:2.5mm}
  .f article{color:${claro};height:50mm;margin-top:4.5mm;border-radius:4mm;overflow:hidden;display:grid;grid-template-columns:1fr 52mm;padding:5.5mm 8mm 0}.f h2{font-size:7.6mm;margin-top:2.5mm}.f article ul{margin-top:2mm;font-size:3.5mm;line-height:1.4}.f b{display:block;font-size:3.5mm;font-weight:600;margin-top:2mm}
  .t{border:1.2mm solid ${preto};border-bottom:0;border-radius:5mm 5mm 0 0;overflow:hidden}.t img{width:100%}.f footer{position:absolute;left:13mm;right:13mm;bottom:9mm;display:flex;justify-content:space-between;font-size:3.7mm;font-weight:600}`;

// ---------- manual ----------

const amostra = (cor, nome, uso, escura) => `<li style="background:${cor};color:${escura ? claro : preto}"><b>${nome}</b><span>${cor}</span><span>${uso}</span></li>`;
const pagina = (titulo, corpo, fundo = '#f5f3ee', cor = preto) => `<section class="p m" style="background:${fundo};color:${cor}"><h2>${titulo}</h2>${corpo}</section>`;
const errado = (desenho, texto) => `<li><div>${desenho}</div><p>${texto}</p></li>`;
const manual = [
  `<section class="p m capa-m" style="background:#33322e;color:${claro}">${sol}<h1>Manual da marca</h1><p>Vitor Hugo Nascimento e aplicativos VHN</p></section>`,
  pagina('Três peças, três usos', `<ul class="tres">
    <li><div>${sol}</div><h3>Sol no vale</h3><p>O ícone. Vai na aba do navegador, em avatar e onde só cabe um quadrado.</p></li>
    <li><div class="nome">Vitor Hugo Nascimento</div><h3>Nome por extenso</h3><p>Sempre em Barlow Condensed SemiBold. Identifica o site, o currículo e as peças.</p></li>
    <li><div>${letras}</div><h3>VHN</h3><p>Assina os aplicativos, embaixo do nome de cada um. Não substitui o nome no site.</p></li></ul>`),
  pagina('Espaço, tamanho e o que não fazer', `<div class="regras"><div><div class="respiro">${sol}</div><p>Deixe em volta um quarto da largura do ícone. Tamanho mínimo: 16 px na tela e 6 mm no papel. Logo com nome: 120 px ou 30 mm de largura.</p></div>
    <ul>${errado(`<div style="transform:scaleX(1.5)">${simbolo('quem-fica')}</div>`, 'Não esticar')}${errado(`<div style="filter:hue-rotate(120deg)">${simbolo('quem-fica')}</div>`, 'Não trocar as cores')}${errado(`<div style="transform:rotate(-14deg)">${simbolo('quem-fica')}</div>`, 'Não girar')}${errado(`<div style="filter:drop-shadow(0 12px 10px #0009)">${simbolo('quem-fica')}</div>`, 'Não pôr sombra')}</ul></div>`),
  pagina('Uma família de aplicativos', `<ul class="fam">${familiaToda.map((id) => `<li>${simbolo(id)}<h3>${logos[id].nome}</h3>${simbolo(id, { fundo: preto, forma: claro })}</li>`).join('')}</ul>
    <p class="nota">O mesmo quadro, com canto de 22 em 96, uma forma clara e um só destaque. A versão de uma cor serve para carimbo, gravação e impressão simples. O Dia Redondo também tem manual próprio, no repositório dele.</p>`),
  pagina('Cores', `<ul class="cores">${amostra(preto, 'Preto', 'texto e faixas', 1)}${amostra('#33322e', 'Vale', 'fundo do ícone', 1)}${amostra('#ffc247', 'Sol', 'só no ícone')}${amostra(claro, 'Claro', 'texto no escuro')}
    ${amostra('#c2dbc8', 'Sage', 'fundo principal das peças')}${amostra('#ecdcb4', 'Sand', 'painel')}${amostra('#c9dcef', 'Sky', 'painel')}${amostra('#f3cfca', 'Coral', 'painel')}</ul>
    <ul class="cores cinco">${familiaToda.map((id) => amostra(logos[id].fundo, logos[id].nome, `destaque ${logos[id].destaque}`, 1)).join('')}</ul>`),
  pagina('Tipografia', `<div class="tipos"><div><h1>Barlow Condensed</h1><p>SemiBold 600. Títulos, nomes e números grandes. Entrelinha 0,94 e espaço entre letras de -1,2%.</p><p class="alfa cond">AaBbCcÇçÃã 0123456789 R$</p></div>
    <div><p class="barlow">Barlow</p><p>Regular 400 para texto corrido, Medium 500 nas peças e SemiBold 600 em links e ênfase. Entrelinha de 1,35 a 1,6.</p><p class="alfa">AaBbCcÇçÃã 0123456789 R$</p></div></div>
    <p class="nota">As duas são gratuitas, inclusive para uso comercial, pela licença SIL Open Font License 1.1.</p>`),
  pagina('A assinatura acompanha o aplicativo', `<ul class="ass-lista"><li><div>${letras}</div><h3>Padrão</h3><p>Nos logos e no site.</p></li><li><div>${await assinatura('placar')}</div><h3>Quem Fica</h3><p>Três caixas, como um placar.</p></li>
    <li><div>${await assinatura('italica')}</div><h3>Falta em Casa</h3><p>Itálico, como o título do app.</p></li><li><div>${await assinatura('minusculas')}</div><h3>Dia Redondo</h3><p>Minúsculas, com a curva do círculo.</p></li><li><div>${await assinatura('traco')}</div><h3>Vida Anotada</h3><p>Traço contínuo de anotação.</p></li></ul>
    <p class="nota">Dentro da tela do app, use a versão dele. Fora dela, em post, ficha ou loja, use a padrão.</p>`),
  pagina('Como a marca fala', `<div class="voz"><div><h3>Assim</h3><p>Saiba hoje em qual fatura a compra cai.</p><p>Funciona sem conta, no próprio celular.</p><p>2025 está incompleto, por isso o ranking usa 2024.</p></div>
    <div><h3>Assim não</h3><p>Revolucione sua vida financeira.</p><p>Solução inovadora e completa.</p><p>O melhor app do mercado.</p></div></div>
    <p class="nota">Frase curta, problema concreto e nada que não dê para mostrar. Projeto incompleto é dito como incompleto. Telas usam sempre dados inventados.</p>`),
];
const cssManual = `@page{size:1600px 900px;margin:0}.m{width:1600px;height:900px;padding:80px 96px}.m h2{font-size:88px}.m h3{font-size:44px}.m p{font-size:26px}.nota{position:absolute;left:96px;bottom:70px;max-width:44em}
  .capa-m svg{width:300px;margin:-20px 0 0 -30px}.capa-m h1{font-size:200px;margin-top:150px}.capa-m p{font-size:38px;margin-top:28px}
  .tres,.ass-lista{display:grid;grid-template-columns:repeat(3,1fr);gap:48px;margin-top:64px}.tres li>div{height:300px;background:#c2dbc8;border-radius:14px;display:grid;place-items:center;margin-bottom:32px;padding:32px}.tres svg{height:170px}.tres .nome{font:600 72px/.94 T;text-align:center}.tres p,.ass-lista p{margin-top:12px}
  .regras{display:grid;grid-template-columns:480px 1fr;gap:96px;margin-top:64px}.respiro{width:360px;padding:60px;border:3px dashed ${preto};margin-bottom:32px}.regras ul{display:grid;grid-template-columns:1fr 1fr;gap:36px}.regras li>div{height:200px;background:#fff;border-radius:14px;display:grid;place-items:center}.regras li .simbolo{width:112px}.regras li p{margin-top:12px;font-weight:600}
  .fam{display:grid;grid-template-columns:repeat(5,1fr);gap:40px;margin-top:64px}.fam .simbolo:first-child{width:100%}.fam h3{margin:28px 0 20px}.fam .simbolo:last-child{width:84px}
  .cores{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:52px}.cinco{grid-template-columns:repeat(5,1fr);margin-top:20px}.cores li{height:184px;border-radius:14px;padding:22px 24px;display:flex;flex-direction:column;font-size:22px;border:1px solid #0b0a0922}.cores b{font:600 38px/1 T;margin-bottom:auto}
  .tipos{display:grid;grid-template-columns:1fr 1fr;gap:80px;margin-top:72px}.tipos h1,.m .barlow{font-size:104px;line-height:1;margin:0;white-space:nowrap}.tipos p{margin-top:24px}.m .alfa{font-size:46px;margin-top:44px}.cond{font-family:T;font-weight:600}
  .ass-lista{grid-template-columns:repeat(5,1fr);gap:32px}.ass-lista li>div{height:230px;background:#ecdcb4;border-radius:14px;display:grid;place-items:center;margin-bottom:28px}.ass-lista svg{width:190px;height:auto}
  .voz{display:grid;grid-template-columns:1fr 1fr;gap:48px;margin-top:64px}.voz>div{border-radius:14px;padding:44px;background:#c2dbc8}.voz>div+div{background:#f3cfca}.voz p{font-size:32px;margin-top:22px}`;

// ---------- exportação ----------

const html = (css, corpo) => `<!doctype html><meta charset="utf-8"><style>${base}${css}</style>${corpo}`;
const navegador = await abrirNavegador();
try {
  const pg = await navegador.newPage();
  const abrir = async (css, corpo, alvo = pg) => {
    await alvo.setContent(html(css, corpo));
    await alvo.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.decode()));
    });
  };
  const png = async (nome, largura, altura, css, corpo) => {
    await pg.setViewportSize({ width: largura, height: altura });
    await abrir(css, corpo);
    await pg.screenshot({ path: `${kit}/${nome}.png` });
  };
  const pdf = async (nome, css, corpo) => {
    await abrir(css, corpo);
    await pg.pdf({ path: `${kit}/${nome}.pdf`, preferCSSPageSize: true, printBackground: true });
  };
  const social = cssSocial + cssFamilia + cssCarrossel + cssSite + cssDados;

  await png('pecas/post-familia-1080x1350', 1080, 1350, social, familia());
  await png('pecas/story-familia-1080x1920', 1080, 1920, social, familia('story'));
  await png('pecas/post-site-1080x1350', 1080, 1350, social, siteNoAr());
  await png('pecas/story-site-1080x1920', 1080, 1920, social, siteNoAr('story'));
  await png('pecas/post-em-construcao-1080x1350', 1080, 1350, social, emConstrucao);
  await png('pecas/post-genieops-1080x1350', 1080, 1350, social, genieOps);
  await png('pecas/post-palestra-1080x1350', 1080, 1350, social, palestra);
  await png('pecas/post-energia-soma-1080x1350', 1080, 1350, social, energiaSoma);
  await png('pecas/post-reunioes-1080x1350', 1080, 1350, social, reunioes);
  await png('pecas/post-energia-renovaveis-1080x1350', 1080, 1350, social, energiaRenovaveis);
  // A capa sai no dobro do tamanho mínimo do LinkedIn (1584x396), para o texto das telas ficar nítido.
  const capas = { '': ['Dados em que você<br>pode confiar.', 'Engenheiro de dados e mentor técnico'], '-en': ['Data you<br>can trust.', 'Data engineer and technical mentor'] };
  const pgCapa = await navegador.newPage({ viewport: { width: 1584, height: 396 }, deviceScaleFactor: 2 });
  for (const [idioma, textos] of Object.entries(capas)) {
    await abrir(cssCapa, capa(...textos), pgCapa);
    await pgCapa.screenshot({ path: `${kit}/pecas/capa-linkedin${idioma}-3168x792.png` });
  }
  for (const id of ids) {
    const nome = apelido(id);
    await png(`pecas/post-${nome}-1080x1350`, 1080, 1350, social, doAppInteiro(id));
    await png(`pecas/story-${nome}-1080x1920`, 1080, 1920, social, doAppInteiro(id, 'story'));
  }
  // O PDF usa os slides prontos: com o HTML direto, o Chromium perdia as telas dos celulares.
  for (const [nome, paginas] of [['carrossel-site', carrosselSite], ['carrossel-dados', carrossel]]) {
    const slides = [];
    for (const [i, slide] of paginas.entries()) {
      await png(`linkedin/${nome}-${i + 1}`, 1080, 1350, social, slide);
      slides.push(await b64(`${kit}/linkedin/${nome}-${i + 1}.png`, 'image/png'));
    }
    await pdf(`linkedin/${nome}`, '@page{size:1080px 1350px;margin:0}.p img{width:1080px;height:1350px}', slides.map((x) => `<section class="p"><img src="${x}"></section>`).join(''));
  }
  await pdf('pecas/cartao-de-visita', cssCartao, cartao);
  await pdf('pecas/ficha-a4', cssFicha, ficha);
  await pdf('manual-da-marca', cssManual, manual.join(''));

  // Logos com fundo transparente: 1024 px no lado do símbolo e 512 px na altura das versões com nome.
  const exportarSvg = async (svg, altura, saida) => {
    const [, , l, a] = svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
    await pg.setViewportSize({ width: Math.ceil((l / a) * altura), height: altura });
    await pg.setContent(`<style>body{margin:0}svg{display:block;height:100vh;width:100vw}</style>${svg}`);
    await pg.screenshot({ path: `${kit}/logos/${saida}.png`, omitBackground: true });
  };
  await exportarSvg(sol, 1024, 'vitor-icone');
  await exportarSvg(sol.replace('rx="22"', 'rx="0"'), 1024, 'vitor-icone-quadrado');
  for (const id of [...ids, 'controle-de-vida']) {
    const nome = apelido(id);
    for (const [versao, altura] of [['simbolo', 1024], ['simbolo-uma-cor', 1024], ['para-fundo-claro', 512], ['para-fundo-escuro', 512]])
      await exportarSvg(await readFile(`marca/logos/${nome}-${versao}.svg`, 'utf8'), altura, `${nome}-${versao}`);
  }
} finally {
  await navegador.close();
}
console.log(`Kit criado em ${kit}/.`);

/** Nome do arquivo de cada app, igual ao de marca/logos/. */
function apelido(id) {
  return logos[id].nome.normalize('NFD').replace(/[^\w ]/g, '').toLowerCase().replaceAll(' ', '-');
}
