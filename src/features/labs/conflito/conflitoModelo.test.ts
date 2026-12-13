import { describe, expect, it } from 'vitest';
import {
  avaliarConflito,
  BASE,
  comMarcadores,
  DELES,
  mesclar,
  NOSSA,
  resolver,
} from './conflitoModelo';

const t = mesclar(BASE, NOSSA, DELES);

describe('merge de três vias', () => {
  it('aceita sozinho o que só um lado mudou e marca só o que os dois mudaram', () => {
    expect(t.map((x) => x.tipo)).toEqual(['ok', 'ok', 'conflito', 'ok']);
    expect(t[1]).toMatchObject({ linha: 'taxa = 0.12', origem: 'nossa' });
    expect(t[3]).toMatchObject({ linha: 'moeda = "USD"', origem: 'deles' });
  });
  it('mostra marcadores no arquivo em conflito', () => {
    const m = comMarcadores(t);
    expect(m).toContain('<<<<<<< main');
    expect(m).toContain('>>>>>>> feature');
  });
  it('resolver exige escolha e respeita cada opção', () => {
    expect(resolver(t, {})).toBeNull();
    expect(resolver(t, { 2: 'nossa' })).toContain('frete = 25');
    expect(resolver(t, { 2: 'ambas' })?.filter((l) => l.startsWith('frete'))).toHaveLength(2);
  });
  it('avalia as duas resoluções', () => {
    expect(avaliarConflito('nossa', t, { 2: 'nossa' }).ok).toBe(true);
    expect(avaliarConflito('deles', t, { 2: 'deles' }).ok).toBe(true);
    expect(avaliarConflito('deles', t, { 2: 'nossa' }).ok).toBe(false);
    expect(avaliarConflito('nossa', t, { 2: 'ambas' }).ok).toBe(false);
    expect(avaliarConflito('nossa', t, {}).ok).toBe(false);
  });
});
