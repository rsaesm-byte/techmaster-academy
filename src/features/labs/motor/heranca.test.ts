import { describe, expect, it } from 'vitest';
import { executarObjetos } from './javaObjetos';
import { LAB_HERANCA } from './labHeranca';

const rodar = (src: string) => {
  const r = executarObjetos(src);
  if (!r.ok) throw new Error(`${r.erro.linha}: ${r.erro.mensagem}`);
  return r.snapshots;
};
const BASE =
  'class Animal {\n    String nome;\n    void falar() {\n        System.out.println("...");\n    }\n}\nclass Cachorro extends Animal {\n    void falar() {\n        System.out.println("Au au");\n    }\n}\n';

describe('herança e polimorfismo', () => {
  it('lab inicial: despacho dinâmico escolhe Cachorro.falar', () => {
    const s = rodar(LAB_HERANCA.codigoInicial);
    expect(s.at(-1)!.saida).toEqual(['Au au']);
    expect(LAB_HERANCA.previsao.esperado(s)).toBe('Au au');
    const cham = s.find((x) => x.chamada)!;
    expect(cham.chamada).toMatchObject({
      estatico: 'Animal',
      real: 'Cachorro',
      definidoEm: 'Cachorro',
    });
  });
  it('herda campos e mostra a cadeia', () => {
    const f = rodar(`${BASE}Cachorro c = new Cachorro();\nc.nome = "Rex";`).at(-1)!;
    expect(f.heap![0]!.cadeia).toEqual(['Cachorro', 'Animal']);
    expect(f.heap![0]!.campos.map((c) => c.nome)).toContain('nome');
  });
  it('método não sobrescrito usa o da superclasse', () => {
    const src =
      'class A {\n    void m() {\n        System.out.println("A");\n    }\n}\nclass B extends A {\n}\nB b = new B();\nb.m();';
    expect(rodar(src).at(-1)!.saida).toEqual(['A']);
  });
  it('super.m() executa o método do pai no mesmo objeto', () => {
    const src = `${BASE.replace('System.out.println("Au au");', 'super.falar();\n        System.out.println("Au au");')}Animal a = new Cachorro();\na.falar();`;
    expect(rodar(src).at(-1)!.saida).toEqual(['...', 'Au au']);
  });
  it('método usa campo do objeto (this)', () => {
    const src =
      'class P {\n    String nome;\n    void oi() {\n        System.out.println("Oi, " + nome);\n    }\n}\nP p = new P();\np.nome = "Ana";\np.oi();';
    expect(rodar(src).at(-1)!.saida).toEqual(['Oi, Ana']);
  });
  it('tipo estático manda no compilador: método só da subclasse não compila', () => {
    const src = `${BASE.replace('Au au");\n    }', 'Au au");\n    }\n    void buscar() {\n        System.out.println("pega");\n    }')}Animal a = new Cachorro();\na.buscar();`;
    const r = executarObjetos(src);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.mensagem).toContain('TIPO DA VARIÁVEL');
  });
  it('campo só da subclasse via tipo pai também não compila', () => {
    const src = 'class A {\n}\nclass B extends A {\n    int x;\n}\nA a = new B();\na.x = 1;';
    const r = executarObjetos(src);
    expect(r.ok).toBe(false);
  });
  it('instanceof olha o objeto real', () => {
    const f = rodar(
      `${BASE}Animal a = new Cachorro();\nSystem.out.println(a instanceof Cachorro);\nSystem.out.println(a instanceof Animal);`,
    ).at(-1)!;
    expect(f.saida).toEqual(['true', 'true']);
    expect(
      rodar(`${BASE}Animal a = new Animal();\nSystem.out.println(a instanceof Cachorro);`).at(-1)!
        .saida,
    ).toEqual(['false']);
  });
  it.each([
    ['class A {\n}\nclass B {\n}\nA a = new B();', 'Incompatible'],
    ['class B extends X {\n}', 'ANTES'],
    ['class A {\n}\nclass B extends A {\n}\nA a = new A();\nB b = a;', 'cast'],
    ['class A {\n    int x;\n}\nclass B extends A {\n    int x;\n}', 'já existe'],
    ['class A {\n    void m() {\n        int y = 1;\n    }\n}', 'só entende'],
    ['class A {\n    void m() {\n        System.out.println(1);\n', 'nunca foi fechada'],
  ])('erro %#', (src, trecho) => {
    const r = executarObjetos(src);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.mensagem).toContain(trecho);
  });
});

describe('desafio do Gato', () => {
  const v = (src: string) => {
    const s = rodar(src);
    return LAB_HERANCA.desafio.verificar({
      fonte: src,
      final: s.at(-1)!,
      todos: s,
      rodar: executarObjetos,
    }).ok;
  };
  it('aceita Gato override com variável Animal g; rejeita variações', () => {
    const gato = `${BASE}class Gato extends Animal {\n    void falar() {\n        System.out.println("Miau");\n    }\n}\n`;
    expect(v(`${gato}Animal g = new Gato();\ng.falar();`)).toBe(true);
    expect(v(`${gato}Gato g = new Gato();\ng.falar();`)).toBe(false);
    expect(v(`${gato}Animal g = new Gato();`)).toBe(false);
    expect(v(LAB_HERANCA.codigoInicial)).toBe(false);
  });
});
