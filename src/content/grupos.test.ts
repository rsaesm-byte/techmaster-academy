import { describe, expect, it } from 'vitest';
import { catalogo } from '@/content';
import { GRUPOS } from '@content/grupos/dados';

describe('grupos de estudo', () => {
  it('ids de grupo são únicos', () => {
    const ids = GRUPOS.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('cada item publicado aponta para uma disciplina que existe', () => {
    const existentes = new Set(catalogo.disciplinas.map((d) => d.id));
    for (const g of GRUPOS)
      for (const i of g.itens)
        if (!i.planejada)
          expect(existentes.has(i.disciplina), `${g.id}/${i.disciplina}`).toBe(true);
  });
  it('item marcado como planejado ainda não existe (senão a marca ficou velha)', () => {
    const existentes = new Set(catalogo.disciplinas.map((d) => d.id));
    for (const g of GRUPOS)
      for (const i of g.itens)
        if (i.planejada)
          expect(existentes.has(i.disciplina), `${g.id}/${i.disciplina}`).toBe(false);
  });
  it('um grupo não repete disciplina', () => {
    for (const g of GRUPOS) {
      const ids = g.itens.map((i) => i.disciplina);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
});
