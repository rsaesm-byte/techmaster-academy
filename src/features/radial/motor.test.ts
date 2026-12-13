import { describe, expect, it } from 'vitest';
import type { Disciplina } from '@/domain/conteudo';
import { adaptar, MOTIVO_POR_ESCOLA, toPresentation } from './apresentacao';
import { deslocamento, janela, logicoPara, PASSO, reconciliar, SEGMENTOS, wrap } from './motor';
import { gerador } from './gerador';

const disc = (id: string, escola: Disciplina['escola'] = 'A', titulo = `Matéria ${id}`) => ({
  id,
  escola,
  titulo,
  descricao: 'Descrição de teste da matéria.',
});

describe('motor circular', () => {
  it('wrap é seguro para negativos', () => {
    expect(wrap(-1, 5)).toBe(4);
    expect(wrap(-11, 5)).toBe(4);
    expect(wrap(5, 5)).toBe(0);
    expect(wrap(7, 5)).toBe(2);
  });
  it('o ângulo é acumulado e independe do índice normalizado', () => {
    let logico = 3;
    let angulo = -logico * PASSO;
    const n = 4;
    const indices: number[] = [];
    for (let i = 0; i < 9; i++) {
      logico += 1;
      angulo -= PASSO;
      indices.push(wrap(logico, n));
    }
    expect(indices.slice(0, 5)).toEqual([0, 1, 2, 3, 0]);
    expect(angulo).toBe(-(3 + 9) * PASSO); // nunca volta o círculo ao cruzar o limite
  });
  it('janela: geometria fixa com 0, 1, 2, 3, 20 e 100 matérias', () => {
    for (const n of [1, 2, 3, 20, 100]) {
      for (const logico of [-37, -1, 0, 1, 11, 12, 250]) {
        const j = janela(logico, n);
        expect(j).toHaveLength(SEGMENTOS);
        expect(new Set(j.map((s) => s.deslocamento)).size).toBe(SEGMENTOS);
        const ativo = j.find((s) => s.deslocamento === 0)!;
        expect(ativo.indice).toBe(wrap(logico, n));
        for (const s of j) expect(s.indice).toBe(wrap(logico + s.deslocamento, n));
      }
    }
    expect(janela(5, 0).every((s) => s.indice === null)).toBe(true);
  });
  it('avançar só troca o segmento escondido (do lado oposto ao ativo)', () => {
    const antes = janela(4, 30);
    const depois = janela(5, 30);
    const trocados = antes.filter((s, i) => s.indice !== depois[i]!.indice);
    expect(trocados).toHaveLength(1);
    expect(Math.abs(trocados[0]!.deslocamento)).toBe(SEGMENTOS / 2);
    const volta = janela(3, 30);
    const trocados2 = antes.filter((s, i) => s.indice !== volta[i]!.indice);
    expect(trocados2).toHaveLength(1);
    expect(Math.abs(trocados2[0]!.deslocamento)).toBe(SEGMENTOS / 2 - 1);
    expect(deslocamento(0, 0)).toBe(0);
  });
  it('logicoPara usa o menor caminho', () => {
    expect(logicoPara(0, 9, 10)).toBe(10);
    expect(logicoPara(9, 10, 10)).toBe(9);
    expect(logicoPara(2, 0, 10)).toBe(2);
    expect(logicoPara(8, 0, 10)).toBe(-2);
  });
  it('reconciliar preserva a matéria ativa pelo id', () => {
    const logico = reconciliar(['a', 'b', 'c', 'd'], 'c', 2);
    expect(wrap(logico, 4)).toBe(2);
    const reordenada = reconciliar(['d', 'c', 'b', 'a'], 'c', 2);
    expect(wrap(reordenada, 4)).toBe(1);
    expect(reconciliar([], 'c', 2)).toBe(0);
    const removida = reconciliar(['a', 'b'], 'zz', 7);
    expect(wrap(removida, 2)).toBeLessThan(2);
  });
});

describe('adaptador de apresentação', () => {
  it('deriva rota, rótulo e arte do catálogo, sem lista paralela', () => {
    const p = toPresentation(disc('redes', 'I', 'Redes'));
    expect(p.route).toBe('/trilha/redes');
    expect(p.eyebrow).toContain('Escola I');
    expect(p.hero.motivo).toBe(MOTIVO_POR_ESCOLA.I);
    expect(p.hero.alt).toContain('Redes');
  });
  it('matéria nova de escola desconhecida recebe o fallback institucional', () => {
    const p = toPresentation(disc('nova', 'A'), []);
    expect(p.hero.motivo).toBe('circuito');
    const q = toPresentation({ ...disc('x'), escola: 'Z' as never }, []);
    expect(q.hero.motivo).toBe('institucional');
    expect(q.eyebrow).toBe('Matéria');
  });
  it('título vazio e descrição longa são tratados', () => {
    const p = toPresentation({
      id: 'sem-titulo',
      escola: 'B',
      titulo: '  ',
      descricao: 'palavra '.repeat(60),
    });
    expect(p.title).toBe('sem-titulo');
    expect(p.description.length).toBeLessThanOrEqual(175);
    expect(p.description.endsWith('…')).toBe(true);
  });
  it('uma matéria fictícia (só na fixture) entra na sequência sem mexer no motor', () => {
    const base = [disc('a'), disc('b'), disc('c')];
    const com = adaptar([...base, disc('fantasma', 'K', 'Matéria Fictícia')]);
    expect(com.map((p) => p.id)).toEqual(['a', 'b', 'c', 'fantasma']);
    const j = janela(3, com.length);
    expect(j.find((s) => s.deslocamento === 0)!.indice).toBe(3);
    expect(com[3]!.route).toBe('/trilha/fantasma');
  });
  it('catálogo vazio, 1, 20 e 100 itens', () => {
    expect(adaptar([])).toEqual([]);
    expect(adaptar([disc('a')])).toHaveLength(1);
    const muitos = Array.from({ length: 100 }, (_, i) => disc(`m${i}`));
    expect(adaptar(muitos)).toHaveLength(100);
    expect(adaptar(muitos.slice(0, 20))).toHaveLength(20);
  });
});

describe('arte determinística', () => {
  it('mesma semente, mesma sequência', () => {
    const a = gerador('x');
    const b = gerador('x');
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
    expect(gerador('y')()).not.toBe(gerador('x')());
  });
});
