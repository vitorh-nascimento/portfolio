import type { Texto } from '../lib/i18n';

export type Cor = 'sage' | 'sand' | 'sky' | 'coral';

/** `img` é o nome do arquivo em src/assets/img, sem "@1.webp" nem "@2.webp". */
export interface Imagem {
  img: string;
  alt: Texto;
}

export interface Item {
  nome: Texto;
  texto: Texto;
}

export interface Link {
  rotulo: Texto;
  url: string;
}

/** Imagem grande de uma página: tela de computador, telas de celular, foto ou código. */
export type Midia =
  /** `pularMargem`: no celular, começa o recorte depois do quarto esquerdo da imagem, quando ele é vazio. */
  | ({ tipo: 'tela'; cor: Cor; pularMargem?: true } & Imagem)
  | { tipo: 'celulares'; cor: Cor; telas: Imagem[] }
  | ({ tipo: 'foto' } & Imagem)
  | { tipo: 'codigo'; cor: Cor; codigo: string; rotulo: Texto };

/** Barras em pares, em porcentagem: cada linha compara as duas séries. */
export interface Comparacao {
  titulo: Texto;
  cor: Cor;
  series: [Texto, Texto];
  linhas: { nome: Texto; valores: [number, number] }[];
}

/** Conteúdo de uma página detalhada. Serve para os projetos e para a palestra. */
export interface Caso {
  nome: Texto;
  /** Frase de abertura da página. Também vira a descrição para buscadores. */
  resumo: Texto;
  links: Link[];
  capa: Midia;
  notaDaCapa?: Texto;
  contexto: { titulo: Texto; paragrafos: Texto[] };
  /** O que os dados mostram. Só para projetos com análise. */
  achados?: { titulo: Texto; grafico: Comparacao; itens: Item[] };
  passos: { titulo: Texto; cor: Cor; itens: Item[] };
  extra?: Midia;
  decisoes: { titulo: Texto; itens: Item[] };
}

/** Como o projeto aparece na página inicial. */
export type VisualDoCartao =
  /** Tela de computador ao lado do texto, na largura toda. */
  | ({ tipo: 'tela' } & Imagem)
  /** Recorte estreito (até 308 px de largura) ao lado do texto. */
  | ({ tipo: 'recorte' } & Imagem)
  /** Sem imagem: uma lista curta, como as camadas de um pipeline. */
  | { tipo: 'lista'; itens: Item[] }
  /** Duas telas de celular. Para aplicativos. */
  | { tipo: 'celulares'; telas: [Imagem, Imagem] };

export type Area = 'dados' | 'ciencia' | 'apps' | 'social';

export interface Projeto extends Caso {
  id: string;
  area: Area;
  /** Com `false`, o projeto não aparece em nenhum lugar do site. */
  publicado: boolean;
  /** Parte final do endereço da página em cada idioma. */
  slug: Texto;
  tecnologias: Texto;
  cartao: {
    cor: Cor;
    textos: Texto[];
    visual: VisualDoCartao;
    /** Texto do botão que abre a página do projeto. */
    acao: Texto;
  };
  /** Uma linha para a página de currículo. */
  curriculo: Texto;
}
