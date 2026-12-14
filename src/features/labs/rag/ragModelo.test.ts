import { describe, expect, it } from 'vitest';
import { avaliarRag, montarPrompt, PERGUNTAS, recuperar } from './ragModelo';

const urgente = PERGUNTAS.find((p) => p.certo === 5) ?? { texto: '', certo: -1 };

describe('recuperação lexical', () => {
  it('acha o trecho certo na primeira posição nas perguntas simples', () => {
    for (const p of PERGUNTAS.slice(0, 2)) expect(recuperar(p.texto, 1)[0]).toBe(p.certo);
  });
  it('a pergunta urgente só traz o trecho certo com k >= 3', () => {
    expect(recuperar(urgente.texto, 2)).not.toContain(urgente.certo);
    expect(recuperar(urgente.texto, 3)).toContain(urgente.certo);
  });
  it('desempata pelo índice e ignora nota zero', () => {
    expect(recuperar('xyz', 4)).toEqual([]);
  });
  it('avalia as duas situações do desafio', () => {
    expect(avaliarRag('acertou', urgente, 3).ok).toBe(true);
    expect(avaliarRag('acertou', urgente, 1).ok).toBe(false);
    expect(avaliarRag('perdeu', urgente, 1).ok).toBe(true);
    expect(avaliarRag('perdeu', urgente, 3).ok).toBe(false);
  });
  it('monta o prompt numerado e recusa sem contexto', () => {
    expect(montarPrompt('P?', [0])).toContain('[1] A senha');
    expect(montarPrompt('P?', [])).toMatch(/^Sem contexto/);
  });
});
