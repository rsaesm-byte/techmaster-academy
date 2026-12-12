import { describe, expect, it } from 'vitest';
import { catalogo } from './index';
import { avaliarPadrao, LABS_POR_DISCIPLINA } from './padrao';

describe('padrão TechMaster 2.0', () => {
  const todos = avaliarPadrao(catalogo);
  it('avalia todas as disciplinas do catálogo', () => {
    expect(todos.map((p) => p.disciplinaId).sort()).toEqual(
      catalogo.disciplinas.map((d) => d.id).sort(),
    );
    for (const p of todos) expect(p.criterios).toHaveLength(5);
  });
  it('só aponta laboratórios de disciplinas que existem', () => {
    const ids = new Set(catalogo.disciplinas.map((d) => d.id));
    for (const k of Object.keys(LABS_POR_DISCIPLINA)) expect(ids.has(k)).toBe(true);
  });
  it('atendidos bate com os critérios marcados', () => {
    for (const p of todos) {
      expect(p.atendidos).toBe(p.criterios.filter((c) => c.ok).length);
      expect(p.completo).toBe(p.atendidos === 5);
    }
  });
});
