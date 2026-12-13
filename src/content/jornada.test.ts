import { describe, expect, it } from 'vitest';
import { catalogo } from '@/content';
import { JORNADA, nivelDe, posicaoNaJornada } from './jornada';

describe('jornada de estudo', () => {
  const todas = JORNADA.flatMap((e) => e.disciplinas);

  it('toda disciplina do catálogo está na jornada exatamente uma vez', () => {
    const ids = catalogo.disciplinas.map((d) => d.id).sort();
    expect([...todas].sort()).toEqual(ids);
  });

  it('vai do iniciante ao avançado, em ordem', () => {
    expect(JORNADA.map((e) => e.nivel)).toEqual(['iniciante', 'intermediario', 'avancado']);
    expect(posicaoNaJornada('fundamentos')).toBe(1);
    expect(nivelDe('ia')).toBe('avancado');
    expect(nivelDe('inexistente')).toBeUndefined();
  });

  it('pré-requisitos de outras disciplinas vêm antes na jornada', () => {
    const atrasados: string[] = [];
    for (const aula of catalogo.aulas.values()) {
      const dAula = aula.id.split('.')[0] ?? '';
      for (const pre of aula.preRequisitos) {
        const dPre = pre.split('.')[0] ?? '';
        if (dPre === dAula) continue;
        const a = posicaoNaJornada(dAula);
        const b = posicaoNaJornada(dPre);
        if (a !== undefined && b !== undefined && b > a) atrasados.push(`${aula.id} ← ${pre}`);
      }
    }
    expect(atrasados).toEqual([]);
  });
});
