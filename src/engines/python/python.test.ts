import { describe, expect, it } from 'vitest';
import { executarCasosPython } from './index';

function chamarPy(codigo: string, funcao: string, ...args: unknown[]) {
  const r = executarCasosPython(codigo, funcao, [{ argumentos: args, esperado: null }]);
  if (r.erroGeral) throw new Error(r.erroGeral);
  const c = r.casos[0];
  if (c?.erro) throw new Error(c.erro);
  return c?.obtido;
}

describe('interpretador de Python', () => {
  it('aritmética e operadores como no Python', () => {
    const f = (e: string) => chamarPy(`def f():\n    return ${e}\n`, 'f');
    expect(f('7 // 2')).toBe(3);
    expect(f('-7 // 2')).toBe(-4);
    expect(f('-7 % 3')).toBe(2);
    expect(f('7 % -3')).toBe(-2);
    expect(f('2 ** 10')).toBe(1024);
    expect(f('-2 ** 2')).toBe(-4);
    expect(f('7 / 2')).toBe(3.5);
    expect(f('1 + 2 * 3')).toBe(7);
    expect(f('10 - 4 - 3')).toBe(3);
    expect(f('round(2.5)')).toBe(2);
    expect(f('round(3.14159, 2)')).toBe(3.14);
  });
  it('variáveis, condicionais e laços', () => {
    const cod = `
def classificar(n):
    if n < 0:
        return "negativo"
    elif n == 0:
        return "zero"
    else:
        return "positivo"

def soma_pares(limite):
    total = 0
    for i in range(limite + 1):
        if i % 2 == 0:
            total += i
    return total

def contagem(n):
    c = 0
    while n > 0:
        n //= 2
        c += 1
    return c
`;
    expect(chamarPy(cod, 'classificar', -3)).toBe('negativo');
    expect(chamarPy(cod, 'classificar', 0)).toBe('zero');
    expect(chamarPy(cod, 'classificar', 9)).toBe('positivo');
    expect(chamarPy(cod, 'soma_pares', 10)).toBe(30);
    expect(chamarPy(cod, 'contagem', 8)).toBe(4);
  });
  it('listas, fatias, compreensões e dicionários', () => {
    const cod = `
def f(xs):
    quadrados = [x * x for x in xs if x % 2 == 1]
    return quadrados, xs[::-1], xs[1:3], xs[-1]

def contar(texto):
    freq = {}
    for letra in texto:
        freq[letra] = freq.get(letra, 0) + 1
    return freq

def inverter(d):
    return {v: k for k, v in d.items()}
`;
    expect(chamarPy(cod, 'f', [1, 2, 3, 4, 5])).toEqual([[1, 9, 25], [5, 4, 3, 2, 1], [2, 3], 5]);
    expect(chamarPy(cod, 'contar', 'banana')).toEqual({ b: 1, a: 3, n: 2 });
    expect(chamarPy(cod, 'inverter', { a: 'x', b: 'y' })).toEqual({ x: 'a', y: 'b' });
  });
  it('strings, f-strings e métodos', () => {
    const cod = `
def f(nome, preco):
    return f"{nome.upper()}: R$ {preco:.2f} ({len(nome)})"

def g(texto):
    return " ".join(p.capitalize() for p in texto.split())

def h(s):
    return s.strip().replace("a", "4"), "x" in s, s.startswith("ab")
`;
    expect(chamarPy(cod, 'f', 'ana', 3.5)).toBe('ANA: R$ 3.50 (3)');
    expect(chamarPy(cod, 'g', 'ola mundo cruel')).toBe('Ola Mundo Cruel');
    expect(chamarPy(cod, 'h', '  abacate ')).toEqual(['4b4c4te', false, false]);
  });
  it('funções com padrão, recursão, lambda, tuplas e ordenação', () => {
    const cod = `
def potencia(base, exp=2):
    return base ** exp

def fat(n):
    if n <= 1:
        return 1
    return n * fat(n - 1)

def ordenar(pessoas):
    return sorted(pessoas, key=lambda p: p[1], reverse=True)

def troca(a, b):
    a, b = b, a
    return a, b

def maximos(xs):
    return max(xs), min(xs), sum(xs), len(xs)
`;
    expect(chamarPy(cod, 'potencia', 3)).toBe(9);
    expect(chamarPy(cod, 'potencia', 2, 5)).toBe(32);
    expect(chamarPy(cod, 'fat', 5)).toBe(120);
    expect(
      chamarPy(cod, 'ordenar', [
        ['a', 1],
        ['b', 3],
        ['c', 2],
      ]),
    ).toEqual([
      ['b', 3],
      ['c', 2],
      ['a', 1],
    ]);
    expect(chamarPy(cod, 'troca', 1, 2)).toEqual([2, 1]);
    expect(chamarPy(cod, 'maximos', [3, 9, 1])).toEqual([9, 1, 13, 3]);
  });
  it('and/or/not, in, is None e ternário', () => {
    const cod = `
def f(x):
    return (x is None), (x or "vazio"), ("a" in "banana"), (not x), ("par" if x == 2 else "outro")
`;
    expect(chamarPy(cod, 'f', null)).toEqual([true, 'vazio', true, true, 'outro']);
    expect(chamarPy(cod, 'f', 2)).toEqual([false, 2, true, false, 'par']);
  });
  it('print e enumerate/zip', () => {
    const r = executarCasosPython(
      'def f(xs):\n    for i, x in enumerate(xs):\n        print(i, x, sep="-")\n    return list(zip(xs, xs))\n',
      'f',
      [
        {
          argumentos: [['a', 'b']],
          esperado: [
            ['a', 'a'],
            ['b', 'b'],
          ],
        },
      ],
    );
    expect(r.casos[0]?.passou).toBe(true);
    expect(r.logs).toEqual(['0-a', '1-b']);
  });
  it('mensagens de erro claras', () => {
    const e1 = executarCasosPython('def f(:\n  pass', 'f', [{ argumentos: [], esperado: 1 }]);
    expect(e1.erroGeral).toContain('SyntaxError');
    const e2 = executarCasosPython('x = 1', 'f', [{ argumentos: [], esperado: 1 }]);
    expect(e2.erroGeral).toContain('Não encontrei a função "f"');
    const e3 = executarCasosPython('def f():\n    return y\n', 'f', [
      { argumentos: [], esperado: 1 },
    ]);
    expect(e3.casos[0]?.erro).toContain("NameError: o nome 'y'");
    const e4 = executarCasosPython('def f():\n    return 1 / 0\n', 'f', [
      { argumentos: [], esperado: 1 },
    ]);
    expect(e4.casos[0]?.erro).toContain('ZeroDivisionError');
    const e5 = executarCasosPython('def f(xs):\n    return xs[10]\n', 'f', [
      { argumentos: [[1]], esperado: 1 },
    ]);
    expect(e5.casos[0]?.erro).toContain('IndexError');
    const e6 = executarCasosPython('import os\n', 'f', [{ argumentos: [], esperado: 1 }]);
    expect(e6.erroGeral).toContain('ainda não é suportado');
  });
  it('laço infinito e recursão sem base são interrompidos', () => {
    const a = executarCasosPython('def f():\n    while True:\n        pass\n', 'f', [
      { argumentos: [], esperado: 1 },
    ]);
    expect(a.casos[0]?.erro).toContain('RuntimeError');
    const b = executarCasosPython('def f(n):\n    return f(n + 1)\n', 'f', [
      { argumentos: [0], esperado: 1 },
    ]);
    expect(b.casos[0]?.erro).toContain('RecursionError');
  });
  it('indentação, comentários, ponto e vírgula e continuação', () => {
    const cod = `
def f(x):  # comentário
    """docstring"""
    y = (x +
         1)
    z = 2; w = 3
    if y > 2: return y + z + w
    return 0
`;
    expect(chamarPy(cod, 'f', 5)).toBe(11);
    expect(chamarPy(cod, 'f', 0)).toBe(0);
  });
  it('tipos incompatíveis', () => {
    const r = executarCasosPython('def f():\n    return "a" + 1\n', 'f', [
      { argumentos: [], esperado: 1 },
    ]);
    expect(r.casos[0]?.erro).toContain('TypeError');
  });
});
