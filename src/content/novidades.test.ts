import { describe, expect, it } from 'vitest';
import { catalogo } from '@/content';
import { NOVIDADES, novidadesDe } from '@/content/novidades';

describe('novidades', () => {
  const todas = Object.entries(NOVIDADES).flatMap(([d, lista]) => lista.map((n) => ({ d, n })));

  it('só existem para disciplinas do catálogo', () => {
    for (const d of Object.keys(NOVIDADES)) {
      expect(catalogo.disciplinas.some((x) => x.id === d)).toBe(true);
    }
  });

  it('cada item tem id único, datas válidas, link https e passos', () => {
    const ids = new Set<string>();
    for (const { n } of todas) {
      expect(ids.has(n.id)).toBe(false);
      ids.add(n.id);
      expect(n.data).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(n.verificadoEm).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(n.fonte.url.startsWith('https://')).toBe(true);
      expect(n.comoUsar.length).toBeGreaterThan(0);
      expect(n.resumo.length).toBeGreaterThan(40);
    }
  });

  it('vêm do mais recente para o mais antigo', () => {
    const datas = novidadesDe('claude').map((n) => n.data);
    expect([...datas].sort().reverse()).toEqual(datas);
  });
});
