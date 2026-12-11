import { describe, expect, it } from 'vitest';
import { executarLoop } from './loopModelo';

const saida = (src: string) => {
  const r = executarLoop(src);
  if (!r.ok) throw new Error(`${r.erro.linha}: ${r.erro.mensagem}`);
  return r.snapshots.at(-1)!.saida;
};

describe('event loop', () => {
  it('síncrono → microtarefas → tarefas', () => {
    expect(
      saida(
        'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");',
      ),
    ).toEqual(['A', 'D', 'C', 'B']);
  });
  it('timers por tempo e depois por ordem de registro', () => {
    expect(
      saida(
        'setTimeout(() => console.log("lento"), 100);\nsetTimeout(() => console.log("rapido"), 10);\nsetTimeout(() => console.log("rapido2"), 10);',
      ),
    ).toEqual(['rapido', 'rapido2', 'lento']);
  });
  it('encadeamento de then intercala com queueMicrotask', () => {
    expect(
      saida(
        'Promise.resolve().then(() => console.log("1")).then(() => console.log("3"));\nqueueMicrotask(() => console.log("2"));',
      ),
    ).toEqual(['1', '2', '3']);
  });
  it('microtarefa dentro de tarefa roda antes da próxima tarefa', () => {
    expect(
      saida(
        'setTimeout(() => { console.log("t1"); Promise.resolve().then(() => console.log("m")); }, 0);\nsetTimeout(() => console.log("t2"), 0);',
      ),
    ).toEqual(['t1', 'm', 't2']);
  });
  it('timer aninhado conta o tempo a partir do disparo', () => {
    expect(
      saida(
        'setTimeout(() => { setTimeout(() => console.log("b"), 20); }, 50);\nsetTimeout(() => console.log("a"), 60);',
      ),
    ).toEqual(['a', 'b']);
  });
  it('snapshots mostram as filas', () => {
    const r = executarLoop(
      'setTimeout(() => console.log("x"), 5);\nPromise.resolve().then(() => console.log("y"));',
    );
    expect(r.ok).toBe(true);
    const s = r.snapshots;
    expect(s.some((x) => x.apis.length === 1 && x.micro.length === 1)).toBe(true);
    expect(s.some((x) => x.tarefas.length === 1)).toBe(true);
    expect(s.at(-1)!.pilha).toEqual([]);
  });
  it.each([
    ['console.log(x);', 'texto entre aspas'],
    ['let a = 1;', 'variáveis'],
    ['foo();', 'Não entendi'],
    ['setTimeout(console.log, 0);', 'função de seta'],
    ['setTimeout(() => console.log("a"), lento);', 'tempo em ms'],
    ['Promise.resolve().catch(() => 1);', '.then'],
    ['setTimeout(() => console.log("a"), 0', 'parêntese'],
  ])('erro %#', (src, trecho) => {
    const r = executarLoop(src);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.mensagem).toContain(trecho);
  });
  it('reporta a linha do erro', () => {
    const r = executarLoop('console.log("a");\nfoo();');
    expect(!r.ok && r.erro.linha).toBe(2);
  });
  it('repetição infinita é interrompida', () => {
    const r = executarLoop('queueMicrotask(() => { queueMicrotask(() => console.log("x")); });');
    expect(r.ok).toBe(true);
  });
});
