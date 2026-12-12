import { describe, expect, it } from 'vitest';
import {
  avaliarDesafioBusca,
  comparacoesDe,
  lerAlvo,
  lerVetor,
  passosBusca,
  posicaoEncontrada,
  quadrosBusca,
} from './buscaModelo';

describe('busca linear', () => {
  it('lê o vetor com vírgulas ou espaços e recusa lixo', () => {
    expect(lerVetor('12, 7 20,4')).toEqual({ ok: true, vetor: [12, 7, 20, 4] });
    expect(lerVetor('')).toEqual({ ok: true, vetor: [] });
    expect(lerVetor('1, a')).toMatchObject({ ok: false });
    expect(lerVetor('1.5')).toMatchObject({ ok: false });
    expect(lerVetor('1,2,3,4,5,6,7,8,9,10,11')).toMatchObject({ ok: false });
    expect(lerAlvo(' -5 ')).toBe(-5);
    expect(lerAlvo('x')).toBeNull();
  });
  it('exemplo do documento: [12, 7, 20, 4], alvo 20 → 3 comparações, posição 3', () => {
    const q = quadrosBusca([12, 7, 20, 4], 20);
    expect(comparacoesDe(q)).toBe(3);
    expect(posicaoEncontrada(q)).toBe(3);
    expect(q[0]?.linha).toBe(0);
    expect(passosBusca(q)).toHaveLength(q.length);
  });
  it('alvo ausente compara todos; vetor vazio compara nenhum', () => {
    const ausente = quadrosBusca([12, 7, 20, 4], 99);
    expect(comparacoesDe(ausente)).toBe(4);
    expect(posicaoEncontrada(ausente)).toBe(0);
    expect(passosBusca(ausente).at(-1)?.titulo).toBe('Não encontrou');
    const vazio = quadrosBusca([], 5);
    expect(comparacoesDe(vazio)).toBe(0);
    expect(vazio[0]?.descricao).toContain('vazio');
  });
  it('com repetidos, para na primeira ocorrência', () => {
    expect(posicaoEncontrada(quadrosBusca([5, 5, 5], 5))).toBe(1);
  });
  it('desafio: só vale alvo achado apenas no fim de um vetor com 5 ou mais', () => {
    expect(avaliarDesafioBusca([1, 2, 3], 3).feedback).toContain('pelo menos 5');
    expect(avaliarDesafioBusca([1, 2, 3, 4, 5], 9).feedback).toContain('não está');
    expect(avaliarDesafioBusca([1, 2, 3, 4, 5], 2).feedback).toContain('posição 2');
    expect(avaliarDesafioBusca([5, 2, 3, 4, 5], 5).ok).toBe(false);
    expect(avaliarDesafioBusca([3, 8, 1, 9, 5], 5).ok).toBe(true);
  });
});
