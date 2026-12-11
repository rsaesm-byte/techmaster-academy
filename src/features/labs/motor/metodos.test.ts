import { describe, expect, it } from 'vitest';
import { executar } from './javaModelo';
import { LAB_METODOS, LAB_RECURSAO } from './labMetodos';

const fim = (src: string) => {
  const r = executar(src);
  if (!r.ok) throw new Error(`${r.erro.linha}: ${r.erro.mensagem}`);
  return r.snapshots;
};

const DOBRO = 'static int dobro(int n) {\n    return n * 2;\n}\n';

describe('métodos', () => {
  it('chama, empilha e devolve', () => {
    const s = fim(`${DOBRO}int a = 5;\nint b = dobro(a);\nSystem.out.println(b);`);
    expect(s.at(-1)!.saida).toEqual(['10']);
    const comPilha = s.filter((x) => (x.pilha?.length ?? 0) === 2);
    expect(comPilha.length).toBeGreaterThanOrEqual(2); // chamada + return
    expect(comPilha[0]!.pilha![1]!.nome).toBe('dobro');
    expect(comPilha[0]!.pilha![1]!.args).toBe('n=5');
    expect(s.at(-1)!.pilha).toHaveLength(1);
  });
  it('chamada aninhada e dentro de expressão', () => {
    expect(fim(`${DOBRO}System.out.println(dobro(dobro(3)) + 1);`).at(-1)!.saida).toEqual(['13']);
  });
  it('void como instrução', () => {
    const s = fim('static void oi() {\n    System.out.println(1);\n}\noi();\noi();');
    expect(s.at(-1)!.saida).toEqual(['1', '1']);
  });
  it('variáveis do método não existem fora dele', () => {
    const r = executar(
      `static int f(int n) {\n    int x = 1;\n    return n + x;\n}\nint y = f(1);\nSystem.out.println(x);`,
    );
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.linha).toBe(6);
  });
  it('método não enxerga variável do main', () => {
    const r = executar('static int f() {\n    return a;\n}\nint a = 3;\nint b = f();');
    expect(r.ok).toBe(false);
  });
  it.each([
    [`${DOBRO}int b = dobro(1, 2);`, 'espera 1'],
    ['int b = nada(1);', 'não foi declarado'],
    ['static int f() {\n    int x = 1;\n}\nint b = f();', 'precisa terminar com return'],
    ['static void f() {\n    return 3;\n}\nf();', 'void'],
    ['return 1;', 'dentro de um método'],
  ])('erro %#', (src, trecho) => {
    const r = executar(src);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.mensagem).toContain(trecho);
  });
  it('recursão: pilha cresce e StackOverflowError sem caso base', () => {
    const s = fim(LAB_RECURSAO.codigoInicial);
    expect(Math.max(...s.map((x) => x.pilha?.length ?? 0))).toBe(5); // main + 4
    expect(s.at(-1)!.saida).toEqual(['24']);
    const r = executar('static int f(int n) {\n    return f(n + 1);\n}\nSystem.out.println(f(1));');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.mensagem).toContain('StackOverflowError');
  });
  it('for dentro de método com return no meio', () => {
    const s = fim(
      'static int primeiroMaior(int x) {\n    for (int i = 0; i < 10; i++) {\n        if (i > x) {\n            return i;\n        }\n    }\n    return 0;\n}\nSystem.out.println(primeiroMaior(3));',
    );
    expect(s.at(-1)!.saida).toEqual(['4']);
  });
});

describe('desafios', () => {
  const v = (lab: typeof LAB_METODOS, src: string) => {
    const r = executar(src);
    if (!r.ok) throw new Error(r.erro.mensagem);
    return lab.desafio.verificar({
      fonte: src,
      final: r.snapshots.at(-1)!,
      todos: r.snapshots,
      rodar: executar,
    }).ok;
  };
  it('quadrado', () => {
    expect(v(LAB_METODOS, LAB_METODOS.codigoInicial)).toBe(false);
    expect(
      v(
        LAB_METODOS,
        'static int quadrado(int n) {\n    return n * n;\n}\nint q = quadrado(7);\nSystem.out.println(q);',
      ),
    ).toBe(true);
    expect(
      v(
        LAB_METODOS,
        'static int quadrado(int n) {\n    return 49;\n}\nSystem.out.println(quadrado(7));',
      ),
    ).toBe(false);
  });
  it('soma recursiva', () => {
    const certo =
      'static int soma(int n) {\n    if (n <= 0) {\n        return 0;\n    }\n    return n + soma(n - 1);\n}\nSystem.out.println(soma(4));';
    expect(v(LAB_RECURSAO, certo)).toBe(true);
    expect(
      v(
        LAB_RECURSAO,
        'static int soma(int n) {\n    return n * (n + 1) / 2;\n}\nSystem.out.println(soma(4));',
      ),
    ).toBe(false);
    expect(v(LAB_RECURSAO, LAB_RECURSAO.codigoInicial)).toBe(false);
  });
});
