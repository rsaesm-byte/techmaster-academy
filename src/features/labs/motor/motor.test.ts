import { describe, expect, it } from 'vitest';
import { executar, LIMITES } from './javaModelo';
import { LAB_VARIAVEIS } from './labVariaveis';
import { LAB_CONDICIONAIS } from './labCondicionais';
import { LAB_REPETICOES } from './labRepeticoes';
import { navReducer } from './estado';

const ok = (src: string) => {
  const r = executar(src);
  if (!r.ok) throw new Error(r.erro.mensagem);
  return r.snapshots;
};

describe('modelo Java didático', () => {
  it('executa o exemplo passo a passo', () => {
    const s = ok(LAB_VARIAVEIS.codigoInicial);
    expect(s).toHaveLength(4);
    expect(s[1]?.variaveis).toEqual([
      { nome: 'idade', tipo: 'int', valor: 25, alteradaAgora: true },
    ]);
    expect(s[2]?.variaveis[1]).toMatchObject({ nome: 'proximaIdade', valor: 26 });
    expect(s[3]?.saida).toEqual(['26']);
  });
  it('divisão inteira, resto e precedência', () => {
    const s = ok('int a = 7 / 2;\nint b = 7 % 2;\nint c = 2 + 3 * 4;\nint d = (2 + 3) * 4;');
    expect(s[4]?.variaveis.map((v) => v.valor)).toEqual([3, 1, 14, 20]);
  });
  it('estouro de int dá a volta como em Java', () => {
    const s = ok('int a = 2147483647;\nint b = a + 1;');
    expect(s[2]?.variaveis[1]?.valor).toBe(-2147483648);
  });
  it('atribuição troca o valor', () => {
    const s = ok('int x = 1;\nx = x + 9;');
    expect(s[2]?.variaveis[0]).toMatchObject({ valor: 10, alteradaAgora: true });
  });
  it('concatena texto no println', () => {
    expect(ok('int x = 3;\nSystem.out.println("x = " + x);')[2]?.saida).toEqual(['x = 3']);
  });
  it.each([
    ['int x = 1', 1, 'sintaxe', 'ponto e vírgula'],
    ['y = 2;', 1, 'semantico', 'não existe'],
    ['int x = 1;\nint x = 2;', 2, 'semantico', 'já foi declarada'],
    ['System.out.println(z);', 1, 'semantico', 'não foi declarada'],
    ['int x = 1 / 0;', 1, 'semantico', 'Divisão por zero'],
    ['int x = 1.5;', 1, 'limite', 'inteiros'],
    ['if (1 < 2) {\nint x = 1;', 1, 'sintaxe', ''],
    ['}', 1, 'sintaxe', ''],
    ['else { }', 1, 'limite', ''],
    ['int x = 1;\nif (x = 1) {\n}', 2, 'semantico', '=='],
    ['int x = "a";', 1, 'semantico', 'só guarda números'],
    ['int x = (1 + 2;', 1, 'sintaxe', 'parêntese'],
  ])('erro em %j', (src, linha, tipo, trecho) => {
    const r = executar(src);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.erro.linha).toBe(linha);
      expect(r.erro.tipo).toBe(tipo);
      expect(r.erro.mensagem).toContain(trecho);
    }
  });
  it('preserva os passos que rodaram antes do erro', () => {
    const r = executar('int x = 1;\nint y = x +;');
    expect(r.ok).toBe(false);
    expect(r.snapshots).toHaveLength(2);
  });
  it('respeita limites de tamanho e de passos', () => {
    expect(executar('x'.repeat(LIMITES.caracteres + 1)).ok).toBe(false);
    const muitas = Array.from({ length: LIMITES.linhas + 1 }, (_, i) => `int a${i} = 1;`).join(
      '\n',
    );
    expect(executar(muitas).ok).toBe(false);
  });
});

describe('desafio', () => {
  const avaliar = (src: string) => {
    const s = ok(src);
    return LAB_VARIAVEIS.desafio.verificar({
      fonte: src,
      final: s[s.length - 1]!,
      todos: s,
      rodar: executar,
    });
  };
  it('aceita idade 30', () => {
    expect(
      avaliar('int idade = 30;\nint proximaIdade = idade + 1;\nSystem.out.println(proximaIdade);')
        .ok,
    ).toBe(true);
  });
  it('aceita caminho equivalente (1 + idade)', () => {
    expect(
      avaliar('int idade = 30;\nint proximaIdade = 1 + idade;\nSystem.out.println(proximaIdade);')
        .ok,
    ).toBe(true);
  });
  it('recusa trapaça: valor fixo em proximaIdade', () => {
    expect(
      avaliar('int idade = 25;\nint proximaIdade = 31;\nSystem.out.println(proximaIdade);').ok,
    ).toBe(false);
  });
  it('recusa resposta errada com feedback', () => {
    const r = avaliar(LAB_VARIAVEIS.codigoInicial);
    expect(r.ok).toBe(false);
    expect(r.feedback).toContain('26');
  });
});

describe('navegação', () => {
  it('não passa dos limites e reinicia', () => {
    let e = navReducer({ indice: 0, total: 3 }, { tipo: 'carregar', total: 3 });
    e = navReducer(e, { tipo: 'anterior' });
    expect(e.indice).toBe(0);
    e = navReducer(e, { tipo: 'fim' });
    expect(e.indice).toBe(2);
    e = navReducer(e, { tipo: 'proximo' });
    expect(e.indice).toBe(2);
    expect(navReducer(e, { tipo: 'reiniciar' }).indice).toBe(0);
  });
});

const ult = (src: string) => {
  const r = executar(src);
  if (!r.ok) throw new Error(r.erro.mensagem);
  return r.snapshots[r.snapshots.length - 1]!;
};

describe('condicionais e laços', () => {
  it('if/else escolhe o ramo certo', () => {
    const a = ult(
      'int n = 70;\nif (n >= 60) {\nSystem.out.println("A");\n} else {\nSystem.out.println("R");\n}',
    );
    expect(a.saida).toEqual(['A']);
    const b = ult(
      'int n = 10;\nif (n >= 60) {\nSystem.out.println("A");\n} else {\nSystem.out.println("R");\n}',
    );
    expect(b.saida).toEqual(['R']);
  });
  it('else if em cadeia', () => {
    const src = (n: number) =>
      `int n = ${n};\nif (n > 90) {\nSystem.out.println("a");\n} else if (n > 50) {\nSystem.out.println("b");\n} else {\nSystem.out.println("c");\n}`;
    expect(ult(src(95)).saida).toEqual(['a']);
    expect(ult(src(60)).saida).toEqual(['b']);
    expect(ult(src(1)).saida).toEqual(['c']);
  });
  it('for conta voltas e imprime', () => {
    const f = ult('for (int i = 0; i < 4; i++) {\nSystem.out.println(i);\n}');
    expect(f.iteracoes).toBe(4);
    expect(f.saida).toEqual(['0', '1', '2', '3']);
  });
  it('for com zero voltas', () => {
    expect(ult('for (int i = 0; i < 0; i++) {\nSystem.out.println(i);\n}').iteracoes).toBe(0);
  });
  it('while com += e escopo', () => {
    const f = ult(
      'int s = 0;\nint k = 1;\nwhile (k <= 3) {\ns += k;\nk++;\n}\nSystem.out.println(s);',
    );
    expect(f.saida).toEqual(['6']);
  });
  it('variável do bloco não existe fora dele', () => {
    const r = executar('if (1 < 2) {\nint a = 1;\n}\nSystem.out.println(a);');
    expect(r.ok).toBe(false);
  });
  it('laço infinito é interrompido pelo limite', () => {
    const r = executar('int k = 0;\nwhile (k < 1) {\nint z = 1;\n}');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.tipo).toBe('limite');
  });
  it('curto-circuito evita divisão por zero', () => {
    expect(ult('int x = 0;\nif (x != 0 && 10 / x > 1) {\nSystem.out.println(1);\n}').saida).toEqual(
      [],
    );
  });
});

describe('desafios dos labs', () => {
  const run = (lab: { desafio: { verificar: (c: never) => { ok: boolean } } }, fonte: string) => {
    const r = executar(fonte);
    if (!r.ok) throw new Error(r.erro.mensagem);
    return lab.desafio.verificar({
      fonte,
      final: r.snapshots.at(-1)!,
      todos: r.snapshots,
      rodar: executar,
    } as never).ok;
  };
  const cond = (op: string, lim: number) =>
    `int nota = 70;\nif (nota ${op} ${lim}) {\nSystem.out.println("Aprovado");\n} else {\nSystem.out.println("Reprovado");\n}`;
  it('condicionais: aceita >= 75 e > 74, rejeita > 75 e o código inicial', () => {
    expect(run(LAB_CONDICIONAIS, cond('>=', 75))).toBe(true);
    expect(run(LAB_CONDICIONAIS, cond('>', 74))).toBe(true);
    expect(run(LAB_CONDICIONAIS, cond('>', 75))).toBe(false);
    expect(run(LAB_CONDICIONAIS, LAB_CONDICIONAIS.codigoInicial)).toBe(false);
  });
  it('repetições: aceita < 6, rejeita <= 6 e o código inicial', () => {
    const f = (c: string) => `for (int i = 0; ${c}; i++) {\nSystem.out.println(i);\n}`;
    expect(run(LAB_REPETICOES, f('i < 6'))).toBe(true);
    expect(run(LAB_REPETICOES, f('i <= 5'))).toBe(true);
    expect(run(LAB_REPETICOES, f('i <= 6'))).toBe(false);
    expect(run(LAB_REPETICOES, LAB_REPETICOES.codigoInicial)).toBe(false);
  });
});
