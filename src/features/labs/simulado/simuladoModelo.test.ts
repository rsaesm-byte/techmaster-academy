import { describe, expect, it } from 'vitest';
import { BANCO_CTFL } from './bancoCtfl';
import {
  ACERTOS_MINIMOS,
  corrigirProva,
  formatarTempo,
  montarProva,
  TEMPO_MINUTOS,
  TOTAL_QUESTOES,
} from './simuladoModelo';

describe('banco do simulado CTFL', () => {
  it('tem 40 questões com a distribuição do exame por capítulo', () => {
    expect(BANCO_CTFL).toHaveLength(TOTAL_QUESTOES);
    const por = (c: number) => BANCO_CTFL.filter((q) => q.cap === c).length;
    expect([1, 2, 3, 4, 5, 6].map(por)).toEqual([8, 6, 4, 11, 9, 2]);
  });
  it('tem 8 questões K1, 24 K2 e 8 K3', () => {
    const por = (k: string) => BANCO_CTFL.filter((q) => q.k === k).length;
    expect([por('K1'), por('K2'), por('K3')]).toEqual([8, 24, 8]);
  });
  it('ids únicos, alternativas distintas e explicação preenchida', () => {
    expect(new Set(BANCO_CTFL.map((q) => q.id)).size).toBe(BANCO_CTFL.length);
    for (const q of BANCO_CTFL) {
      expect(new Set([q.certa, ...q.erradas]).size).toBe(4);
      expect(q.explicacao.length).toBeGreaterThan(20);
      expect(q.aula).toMatch(/^ctfl\.m01\.a0[1-8]$/);
      expect(q.enunciado.trim().endsWith('?')).toBe(true);
    }
  });
  it('as regras batem com o exame (26 de 40 = 65%, 60 minutos)', () => {
    expect(ACERTOS_MINIMOS / TOTAL_QUESTOES).toBe(0.65);
    expect(TEMPO_MINUTOS).toBe(60);
  });
});

describe('montarProva e corrigirProva', () => {
  it('é repetível para a mesma semente e mantém as 40 questões', () => {
    const a = montarProva(BANCO_CTFL, 'x');
    const b = montarProva(BANCO_CTFL, 'x');
    expect(a).toEqual(b);
    expect(a).toHaveLength(40);
    expect(new Set(a.map((q) => q.id)).size).toBe(40);
  });
  it('cada questão tem 4 opções e a correta aponta para o texto certo', () => {
    const prova = montarProva(BANCO_CTFL, 'y');
    for (const q of prova) {
      const original = BANCO_CTFL.find((b) => b.id === q.id)!;
      expect(q.opcoes).toHaveLength(4);
      expect(q.opcoes.find((o) => o.id === q.correta)?.texto).toBe(original.certa);
    }
  });
  it('26 acertos aprovam e 25 reprovam', () => {
    const prova = montarProva(BANCO_CTFL, 'z');
    const com = (n: number) =>
      Object.fromEntries(prova.map((q, i) => [q.id, i < n ? q.correta : 'nenhuma']));
    expect(corrigirProva(prova, com(26)).aprovado).toBe(true);
    expect(corrigirProva(prova, com(25)).aprovado).toBe(false);
    expect(corrigirProva(prova, com(40)).percentual).toBe(100);
  });
  it('conta acertos por capítulo e trata resposta em branco como erro', () => {
    const prova = montarProva(BANCO_CTFL, 'w');
    const r = corrigirProva(prova, {});
    expect(r.acertos).toBe(0);
    expect(r.porCapitulo.map((c) => c.total)).toEqual([8, 6, 4, 11, 9, 2]);
  });
  it('formata o tempo', () => {
    expect(formatarTempo(3600)).toBe('60:00');
    expect(formatarTempo(59)).toBe('00:59');
    expect(formatarTempo(-3)).toBe('00:00');
  });
});
