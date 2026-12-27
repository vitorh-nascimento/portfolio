import { readdirSync } from 'node:fs';
import sharp from 'sharp';
import { expect, it } from 'vitest';

const pasta = 'src/assets/img';
const arquivos = readdirSync(pasta).filter((arquivo) => arquivo.endsWith('.webp'));
const nomes = [...new Set(arquivos.map((arquivo) => arquivo.replace(/(@[12])?\.webp$/, '')))];

it.each(nomes)('%s tem a versão @2 com o dobro da largura', async (nome) => {
  const [normal, dupla] = await Promise.all([1, 2].map((d) => sharp(`${pasta}/${nome}@${d}.webp`).metadata()));
  // Um pixel de folga para larguras ímpares.
  expect(Math.abs(dupla!.width - normal!.width * 2)).toBeLessThanOrEqual(1);
});
