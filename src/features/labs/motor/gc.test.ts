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

describe('heap e GC', () => {
  it('objeto sem referência fica marcado e o gc remove', () => {
    const s = rodar(LAB_GC.codigoInicial);
    const antes = s.at(-2)!;
    expect(antes.heap!.map((o) => !!o.inalcancavel)).toEqual([true, false]);
    expect(s.at(-1)!.heap).toHaveLength(1);
    expect(LAB_GC.previsao.esperado(s)).toBe('1');
    expect(s.at(-1)!.explicacao).toContain('#1');
  });
  it('gc sem lixo não remove nada', () => {
    const s = rodar(`${P}Pessoa a = new Pessoa();\nSystem.gc();`);
    expect(s.at(-1)!.heap).toHaveLength(1);
    expect(s.at(-1)!.explicacao).toContain('não achou');
  });
  it('null corta a ligação; aliases mantêm o objeto vivo', () => {
    const s = rodar(`${P}Pessoa a = new Pessoa();\nPessoa b = a;\na = null;\nSystem.gc();`);
    expect(s.at(-1)!.heap).toHaveLength(1);
    const s2 = rodar(
      `${P}Pessoa a = new Pessoa();\nPessoa b = a;\na = null;\nb = null;\nSystem.gc();`,
    );
    expect(s2.at(-1)!.heap).toHaveLength(0);
  });
  it('desafio', () => {
    const ok = `${P}Pessoa a = new Pessoa();\nPessoa b = new Pessoa();\nPessoa c = new Pessoa();\na = c;\nb = null;\nSystem.gc();`;
    expect(v(ok).ok).toBe(true);
    expect(v(ok.replace('System.gc();', '')).feedback).toContain('System.gc');
    expect(
      v(`${P}Pessoa a = new Pessoa();\nPessoa b = new Pessoa();\nSystem.gc();`).feedback,
    ).toContain('três');
    expect(v(ok.replace('b = null;', '')).feedback).toContain('2 objetos');
    expect(v(LAB_GC.codigoInicial).ok).toBe(false);
  });
});
