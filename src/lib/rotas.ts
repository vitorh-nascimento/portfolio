import type { Projeto } from '../data/tipos';
import type { Idioma, Texto } from './i18n';

/** Endereço de uma página nos dois idiomas. Alimenta o menu, o botão de idioma e o hreflang. */
export type Rota = Texto;

export const rotas = {
  inicio: { pt: '/', en: '/en/' },
  palestra: { pt: '/palestra/', en: '/en/talk/' },
  certificacoes: { pt: '/certificacoes/', en: '/en/certifications/' },
  ingles: { pt: '/ingles/', en: '/en/english/' },
  curriculo: { pt: '/curriculo/', en: '/en/resume/' },
} satisfies Record<string, Rota>;

export const rotaDoProjeto = (projeto: Projeto): Rota => ({
  pt: `/projetos/${projeto.slug.pt}/`,
  en: `/en/projects/${projeto.slug.en}/`,
});

/** Seções da página inicial. O id é o mesmo nos dois idiomas. */
export type Secao = Projeto['area'] | 'ensino' | 'formacao';
export const secaoDoInicio = (secao: Secao, idioma: Idioma) => `${rotas.inicio[idioma]}#${secao}`;
