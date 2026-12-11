import { describe, expect, it } from 'vitest';
import { executarObjetos } from './javaObjetos';
import { LAB_GC } from './labGC';

const P = 'class Pessoa {\n    String nome;\n}\n';
const rodar = (src: string) => {
  const r = executarObjetos(src);
  if (!r.ok) throw new Error(`${r.erro.linha}: ${r.erro.mensagem}`);
  return r.snapshots;
};
const v = (src: string) => {
  const s = rodar(src);
  return LAB_GC.desafio.verificar({
    fonte: src,
    final: s.at(-1)!,
    todos: s,
    rodar: executarObjetos,
  });
};

describe('heap e elegibilidade para o GC', () => {
  it('objeto sem referência fica marcado e continua no heap (sem coleta determinística)', () => {
    const s = rodar(LAB_GC.codigoInicial);
    expect(s.at(-1)!.heap!.map((o) => !!o.inalcancavel)).toEqual([true, false]);
    expect(s.at(-1)!.heap).toHaveLength(2);
    expect(LAB_GC.previsao.esperado(s)).toBe('1');
    expect(s.at(-1)!.explicacao).toContain('só um pedido');
    expect(s.at(-1)!.explicacao).toContain('#1');
  });
  it('gc sem elegíveis explica que nenhum objeto está elegível', () => {
    const s = rodar(`${P}Pessoa a = new Pessoa();\nSystem.gc();`);
    expect(s.at(-1)!.heap).toHaveLength(1);
    expect(s.at(-1)!.explicacao).toContain('nenhum é elegível');
  });
  it('null corta a ligação; aliases mantêm o objeto alcançável', () => {
    const s = rodar(`${P}Pessoa a = new Pessoa();\nPessoa b = a;\na = null;`);
    expect(s.at(-1)!.heap![0]!.inalcancavel).toBeUndefined();
    const s2 = rodar(`${P}Pessoa a = new Pessoa();\nPessoa b = a;\na = null;\nb = null;`);
    expect(s2.at(-1)!.heap![0]!.inalcancavel).toBe(true);
  });
  it('desafio', () => {
    const ok = `${P}Pessoa a = new Pessoa();\nPessoa b = new Pessoa();\nPessoa c = new Pessoa();\na = c;\nb = null;`;
    expect(v(ok).ok).toBe(true);
    expect(v(`${P}Pessoa a = new Pessoa();\nPessoa b = new Pessoa();`).feedback).toContain('três');
    expect(v(ok.replace('b = null;', '')).feedback).toContain('2 objeto(s) alcançável');
    expect(v(LAB_GC.codigoInicial).ok).toBe(false);
  });
});
