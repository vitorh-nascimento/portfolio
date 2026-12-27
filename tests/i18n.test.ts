import { describe, expect, it } from 'vitest';
import { formatarData, outroIdioma } from '../src/lib/i18n';

describe('formatarData', () => {
  it('escreve a data no formato de cada idioma', () => {
    expect(formatarData('2025-12-29', 'pt')).toBe('29 dez. 2025');
    expect(formatarData('2025-12-29', 'en')).toBe('Dec 29, 2025');
  });

  it('tira o zero à esquerda do dia', () => {
    expect(formatarData('2026-01-05', 'pt')).toBe('5 jan. 2026');
  });

  it.each(['', '2025', '2025-12', '2025-00-10', '2025-13-10', '29/12/2025'])('recusa "%s"', (data) => {
    expect(() => formatarData(data, 'pt')).toThrow('Data inválida');
  });
});

it('outroIdioma alterna entre pt e en', () => {
  expect(outroIdioma('pt')).toBe('en');
  expect(outroIdioma('en')).toBe('pt');
});
