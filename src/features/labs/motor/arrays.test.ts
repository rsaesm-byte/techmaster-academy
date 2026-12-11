import { describe, expect, it } from 'vitest';
import { executar } from './javaModelo';
import { LAB_ARRAYS } from './labArrays';

const fim = (src: string) => {
  const r = executar(src);
  if (!r.ok) throw new Error(`${r.erro.linha}: ${r.erro.mensagem}`);
  return r.snapshots.at(-1)!;
};
const LOOP = (cond: string) =>
  `int[] v = {7, 4, 9};\nint s = 0;\nfor (int i = 0; ${cond}; i++) {\n    s += v[i];\n}\nSystem.out.println(s);`;

describe('arrays no modelo Java', () => {
  it('soma com length', () => expect(fim(LOOP('i < v.length')).saida).toEqual(['20']));
  it('new int[n] zera e escrita muda a posição', () => {
    const f = fim(
      'int[] v = new int[3];\nv[1] = 5;\nv[1] += 2;\nv[2]++;\nSystem.out.println(v[1] + v[2]);',
    );
    expect(f.arrays![0]!.valores).toEqual([0, 7, 1]);
    expect(f.saida).toEqual(['8']);
  });
  it('realça posição lida e escrita', () => {
    const r = executar('int[] v = {1, 2};\nv[0] = v[1];');
    expect(r.ok).toBe(true);
    const f = r.snapshots.at(-1)!;
    expect(f.arrays![0]!.escrito).toBe(0);
    expect(f.arrays![0]!.lidos).toEqual([1]);
  });
  it('i <= length lança ArrayIndexOutOfBounds explicado, preservando passos', () => {
    const r = executar(LOOP('i <= v.length'));
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.erro.tipo).toBe('semantico');
      expect(r.erro.mensagem).toContain('ArrayIndexOutOfBoundsException');
      expect(r.erro.linha).toBe(4);
      expect(r.snapshots.length).toBeGreaterThan(5);
    }
  });
  it('índice negativo e array sem índice', () => {
    expect(executar('int[] v = {1};\nSystem.out.println(v[-1]);').ok).toBe(false);
    const r = executar('int[] v = {1};\nSystem.out.println(v);');
    expect(r.ok).toBe(false);
  });
  it('limites e sintaxe', () => {
    expect(executar('int[] v = new int[50];').ok).toBe(false);
    expect(executar('int[] v = 3;').ok).toBe(false);
    expect(executar('x[0] = 1;').ok).toBe(false);
  });
});

describe('desafio do maior', () => {
  const ok = (src: string) => {
    const r = executar(src);
    if (!r.ok) throw new Error(r.erro.mensagem);
    return LAB_ARRAYS.desafio.verificar({
      fonte: src,
      final: r.snapshots.at(-1)!,
      todos: r.snapshots,
      rodar: executar,
    }).ok;
  };
  const MAIOR =
    'int[] notas = {7, 4, 9};\nint maior = notas[0];\nfor (int i = 1; i < notas.length; i++) {\n    if (notas[i] > maior) {\n        maior = notas[i];\n    }\n}\nSystem.out.println(maior);';
  it('aceita o algoritmo correto e rejeita o código inicial (soma)', () => {
    expect(ok(MAIOR)).toBe(true);
    expect(ok(LAB_ARRAYS.codigoInicial)).toBe(false);
  });
  it('rejeita "último elemento" que passa no caso inicial', () => {
    expect(ok('int[] notas = {7, 4, 9};\nSystem.out.println(notas[2]);')).toBe(false);
  });
});
