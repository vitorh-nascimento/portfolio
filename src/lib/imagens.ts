import type { ImageMetadata } from 'astro';

const arquivos = import.meta.glob<ImageMetadata>('../assets/img/*.webp', {
  eager: true,
  import: 'default',
});

function arquivo(nome: string, densidade: 1 | 2): ImageMetadata {
  const imagem = arquivos[`../assets/img/${nome}@${densidade}.webp`];
  if (!imagem) throw new Error(`Falta a imagem src/assets/img/${nome}@${densidade}.webp`);
  return imagem;
}

/** As duas versões de cada imagem já vêm prontas. Não passam por nova compressão, para o texto das telas não borrar. */
export function versoes(nome: string) {
  const normal = arquivo(nome, 1);
  const dupla = arquivo(nome, 2);
  return {
    src: normal.src,
    srcset: `${normal.src} ${normal.width}w, ${dupla.src} ${dupla.width}w`,
    width: normal.width,
    height: normal.height,
  };
}
