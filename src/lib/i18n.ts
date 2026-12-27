export const idiomas = ['pt', 'en'] as const;
export type Idioma = (typeof idiomas)[number];

/** Todo texto do site existe nos dois idiomas. Faltou um, a checagem de tipos falha. */
export type Texto = Record<Idioma, string>;

export const codigoHtml: Record<Idioma, string> = { pt: 'pt-BR', en: 'en' };

export const outroIdioma = (idioma: Idioma): Idioma => (idioma === 'pt' ? 'en' : 'pt');

/** Para nomes próprios e termos que não mudam entre os idiomas. */
export const igual = (texto: string): Texto => ({ pt: texto, en: texto });

const meses: Record<Idioma, string[]> = {
  pt: ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

/** Recebe AAAA-MM-DD e devolve "29 dez. 2025" ou "Dec 29, 2025". */
export function formatarData(iso: string, idioma: Idioma): string {
  const [ano, mes, dia] = iso.split('-').map(Number);
  const nome = meses[idioma][(mes ?? 0) - 1];
  if (!ano || !dia || !nome) throw new Error(`Data inválida: "${iso}". Use AAAA-MM-DD.`);
  return idioma === 'pt' ? `${dia} ${nome} ${ano}` : `${nome} ${dia}, ${ano}`;
}
