import { describe, expect, it } from 'vitest';
import { CODIGO_INICIAL_LOOP, esperadoLoop, verificarLoop } from './labEventLoop';
import { executarLoop } from './loopModelo';

const v = (src: string) => {
  const r = executarLoop(src);
  if (!r.ok) throw new Error(r.erro.mensagem);
  return verificarLoop(r.snapshots);
};

describe('desafio do event loop', () => {
  it('previsão do código inicial', () => {
    const r = executarLoop(CODIGO_INICIAL_LOOP);
    expect(r.ok && esperadoLoop(r.snapshots)).toBe('A D C B');
  });
  it('aceita a solução', () => {
    expect(
      v(
        'setTimeout(() => console.log("timer"), 0);\nPromise.resolve().then(() => console.log("promessa"));\nconsole.log("fim");',
      ).ok,
    ).toBe(true);
  });
  it.each([
    ['console.log("fim");', 'setTimeout'],
    ['setTimeout(() => console.log("timer"), 0);\nconsole.log("fim");', 'Promise'],
    [
      'Promise.resolve().then(() => console.log("promessa"));\nsetTimeout(() => console.log("timer"), 0);\nconsole.log("fim");',
      'ANTES',
    ],
    [
      'setTimeout(() => console.log("timer"), 5);\nPromise.resolve().then(() => console.log("promessa"));\nconsole.log("fim");',
      '0 ms',
    ],
    [
      'setTimeout(() => console.log("timer"), 0);\nPromise.resolve().then(() => console.log("promessa"));',
      'esperado',
    ],
  ])('rejeita %#', (src, trecho) => {
    const r = v(src);
    expect(r.ok).toBe(false);
    expect(r.feedback).toContain(trecho);
  });
});
