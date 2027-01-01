import { describe, expect, it } from 'vitest';
import { catalogo } from '@/content';
import { SEMESTRES } from '@content/graduacao/semestres';

describe('Graduação em Sistemas de Informação', () => {
  const ids = new Set(catalogo.disciplinas.map((d) => d.id));

  it('toda disciplina não planejada existe no catálogo', () => {
    for (const s of SEMESTRES)
      for (const d of s.disciplinas)
        if (!d.planejada) expect(ids.has(d.disciplina), d.disciplina).toBe(true);
  });

  it('disciplina marcada como planejada ainda não existe (senão tire a marca)', () => {
    for (const s of SEMESTRES)
      for (const d of s.disciplinas)
        if (d.planejada) expect(ids.has(d.disciplina), d.disciplina).toBe(false);
  });

  it('semestres em ordem e sem disciplina repetida', () => {
    expect(SEMESTRES.map((s) => s.numero)).toEqual(SEMESTRES.map((_, i) => i + 1));
    const todas = SEMESTRES.flatMap((s) => s.disciplinas.map((d) => d.disciplina));
    expect(new Set(todas).size).toBe(todas.length);
  });
});
