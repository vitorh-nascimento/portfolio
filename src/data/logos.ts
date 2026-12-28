/**
 * Família de logos dos aplicativos. Todas usam o mesmo quadro de 96 x 96, com canto de 22,
 * uma forma clara e um só destaque. As cores vêm de cada aplicativo.
 * Os arquivos em marca/logos/ saem daqui, com `npm run logos`.
 */
export interface Logo {
  nome: string;
  fundo: string;
  destaque: string;
  /** `{a}` é a cor clara, `{b}` o destaque, `{f}` o fundo, `{z}` um detalhe sobre o destaque e `{d}` um destaque sobre a forma clara. */
  formas: string;
}

const petalas = [0, 45, 90, 135, 180, 225, 270, 315]
  .map((giro) => `<ellipse cx="48" cy="28" rx="6.2" ry="11.5" transform="rotate(${giro} 48 48)"/>`)
  .join('');

export const logos = {
  'quem-fica': {
    nome: 'Quem Fica',
    fundo: '#d9430d',
    destaque: '#1740d8',
    formas:
      '<g class="base" fill="{a}"><rect x="15" y="23" width="32" height="50" rx="7"/><path fill="{f}" d="M26.5 35h9v26h-9z"/></g>' +
      '<g class="acento" fill="{b}"><rect x="49" y="23" width="32" height="50" rx="7"/><rect x="60" y="37.5" width="10" height="21" rx="2" fill="none" stroke="{z}" stroke-width="5.5"/></g>',
  },
  helian: {
    nome: 'Mês em Flor',
    fundo: '#86611c',
    destaque: '#f5c95c',
    formas: `<g class="base" fill="{a}">${petalas}</g><circle class="acento" fill="{d}" cx="48" cy="48" r="8.5"/>`,
  },
  extrato: {
    nome: 'Falta em Casa',
    fundo: '#122bb5',
    destaque: '#ffcf3f',
    formas:
      '<path class="base" fill="{a}" d="M45.2 20.3a4.5 4.5 0 0 1 5.6 0l24.5 19.6a4.5 4.5 0 0 1 1.7 3.5V70a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6V43.4a4.5 4.5 0 0 1 1.7-3.5z"/>' +
      '<path fill="{f}" d="M34 42h12.5v12.5H34zM34 57h12.5v12.5H34zM49.5 57H62v12.5H49.5z"/><rect class="acento" fill="{b}" x="49.5" y="42" width="12.5" height="12.5"/>',
  },
  'controle-de-vida': {
    nome: 'Vida Anotada',
    fundo: '#12604f',
    destaque: '#ff9d66',
    formas:
      '<path class="base" fill="{a}" d="M31 18h23.5L72 35.5V72a6 6 0 0 1-6 6H31a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6z"/>' +
      '<path fill="{f}" d="M34 39h28v5.5H34z"/><path class="acento" fill="none" stroke="{d}" stroke-width="5" stroke-linejoin="round" d="M32 61h7.5l4.5-8.5 7 16 4.5-7.5H65"/>',
  },
  'dia-redondo': {
    nome: 'Dia Redondo',
    fundo: '#5140cc',
    destaque: '#ffb13b',
    formas:
      '<g fill="none" stroke-width="12"><g class="base" stroke="{a}"><path d="M51.83 26.34A22 22 0 0 1 68.67 55.52"/><path d="M27.33 55.52A22 22 0 0 1 44.17 26.34"/></g>' +
      '<path class="acento" stroke="{b}" d="M64.84 62.14A22 22 0 0 1 31.16 62.14"/></g><circle class="base" fill="{a}" cx="48" cy="48" r="6"/>',
  },
} satisfies Record<string, Logo>;

const claro = '#f6f3ed';

/** Desenho do símbolo, sem o elemento <svg>. Com `tinta`, sai em uma cor só. */
export function desenho({ fundo, destaque, formas }: Logo, tinta?: { fundo: string; forma: string }): string {
  const f = tinta?.fundo ?? fundo;
  const a = tinta?.forma ?? claro;
  const cores: Record<string, string> = { a, f, b: tinta ? a : destaque, z: tinta ? f : claro, d: tinta ? f : destaque };
  return `<rect width="96" height="96" rx="22" fill="${f}"/>${formas.replace(/\{(\w)\}/g, (_, cor: string) => cores[cor] ?? f)}`;
}

export type IdDaLogo = keyof typeof logos;

export const temLogo = (id: string): id is IdDaLogo => id in logos;

/** Letras VHN em Barlow Condensed, as mesmas do topo do site. */
export const vhn = {
  largura: 192.2,
  altura: 100,
  d: 'M20.7 98.8L21.3 99.7L22.4 100L41 100L42.6 99L63.3 1.9L63.3 0.7L62.6 0.1L43.8 0L42.3 0.9L32.6 64.4L32.1 65L31.7 64.4L21.7 0.9L20 0L1.4 0L0.1 0.7zM106.7 0L105.7 0.6L105.2 1.6L105.2 40.6L104.5 41.3L90.2 41.3L89.6 40.9L89.5 1.7L89.1 0.6L87.9 0L71 0L69.5 1.1L69.4 98.3L69.6 99.2L70.5 99.9L87.9 100L89.4 99L89.5 59.3L90.2 58.6L104.5 58.6L105.2 59L105.2 98.3L105.6 99.4L106.8 100L123.7 100L125.3 98.9L125.3 1.4L124.8 0.4L123.8 0zM173.7 0L172.7 0.6L172.2 1.6L172.4 56.6L171.9 57.1L153.3 0.7L152 0L133.1 0L131.5 1.1L131.4 98.3L132.4 99.9L149.7 100L151.3 98.9L151.2 43.4L151.7 42.9L170.2 99.3L171.5 100L190.5 100L192.1 98.9L192.2 1.4L191.7 0.4L190.7 0z',
};
