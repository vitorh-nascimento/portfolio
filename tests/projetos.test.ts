import { describe, expect, it } from 'vitest';
import { projetos, projetosDaArea } from '../src/data/projetos';
import type { Projeto } from '../src/data/tipos';
import { idiomas } from '../src/lib/i18n';
import { rotaDoProjeto, rotas } from '../src/lib/rotas';

// Lê os arquivos direto da pasta, para acusar um projeto que ficou fora da lista em index.ts.
const modulos = import.meta.glob<Record<string, Projeto>>(['../src/data/projetos/*.ts', '!**/index.ts'], { eager: true });
const arquivos = Object.values(modulos).flatMap((modulo) => Object.values(modulo));
const ids = (lista: Projeto[]) => lista.map((projeto) => projeto.id).sort();

describe('projetos', () => {
  it('mostra todos os publicados e só eles', () => {
    expect(arquivos.length).toBeGreaterThan(0);
    expect(ids(projetos)).toEqual(ids(arquivos.filter((projeto) => projeto.publicado)));
  });

  it('não repete id', () => {
    expect(new Set(ids(arquivos)).size).toBe(arquivos.length);
  });

  it.each(idiomas)('não repete endereço em %s', (idioma) => {
    const enderecos = [...Object.values(rotas), ...arquivos.map(rotaDoProjeto)].map((rota) => rota[idioma]);
    expect(new Set(enderecos).size).toBe(enderecos.length);
  });

  it.each(arquivos)('$id tem slug simples nos dois idiomas', ({ slug }) => {
    for (const idioma of idiomas) expect(slug[idioma]).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('separa por área sem perder nenhum', () => {
    const areas = [...new Set(projetos.map((projeto) => projeto.area))];
    expect(ids(areas.flatMap(projetosDaArea))).toEqual(ids(projetos));
  });
});

it('rotaDoProjeto monta o endereço nos dois idiomas', () => {
  const projeto = { slug: { pt: 'energia', en: 'energy' } } as Projeto;
  expect(rotaDoProjeto(projeto)).toEqual({ pt: '/projetos/energia/', en: '/en/projects/energy/' });
});
