import { describe, expect, it } from 'vitest';
import { executarObjetos } from './javaObjetos';
import { LAB_INTERFACES } from './labInterfaces';

const rodar = (src: string) => {
  const r = executarObjetos(src);
  if (!r.ok) throw new Error(`${r.erro.linha}: ${r.erro.mensagem}`);
  return r.snapshots;
};
const I = 'interface Falante {\n    void falar();\n}\n';
const C =
  'class Cachorro implements Falante {\n    void falar() {\n        System.out.println("Au au");\n    }\n}\n';
const P =
  'class Pato implements Falante {\n    void falar() {\n        System.out.println("Quack");\n    }\n}\n';

describe('interfaces', () => {
  it('lab inicial executa e mostra o contrato na cadeia', () => {
    const s = rodar(LAB_INTERFACES.codigoInicial);
    expect(s.at(-1)!.saida).toEqual(['Au au']);
    expect(s.at(-1)!.heap![0]!.cadeia).toEqual(['Cachorro', 'Falante']);
    expect(s.find((x) => x.chamada)!.chamada).toMatchObject({
      estatico: 'Falante',
      real: 'Cachorro',
    });
  });
  it('mesma variável, classes diferentes', () => {
    const s = rodar(
      `${I}${C}${P}Falante f = new Cachorro();\nf.falar();\nf = new Pato();\nf.falar();`,
    );
    expect(s.at(-1)!.saida).toEqual(['Au au', 'Quack']);
  });
  it('instanceof com interface', () => {
    const s = rodar(
      `${I}${C}Cachorro c = new Cachorro();\nSystem.out.println(c instanceof Falante);`,
    );
    expect(s.at(-1)!.saida).toEqual(['true']);
  });
  it('classe herda a implementação e o contrato do pai', () => {
    const src = `${I}${C}class Filhote extends Cachorro {\n}\nFalante f = new Filhote();\nf.falar();`;
    expect(rodar(src).at(-1)!.saida).toEqual(['Au au']);
  });
  it.each([
    [`${I}class X implements Falante {\n}`, 'não implementa'],
    [`${I}Falante f = new Falante();`, 'interface'],
    [`${I}class X extends Falante {\n}`, 'IMPLEMENTA'],
    ['class A {\n}\nclass X implements A {\n}', 'não uma interface'],
    ['class X implements Falante {\n}', 'ANTES'],
    ['interface F {\n    void m() {\n    }\n}', 'assinatura'],
    ['class A {\n    void m();\n}', 'precisa de corpo'],
    [
      `${I}class B {\n    void falar() {\n        System.out.println(1);\n    }\n}\nFalante f = new B();`,
      'implements',
    ],
    [`${I}${C}Falante f = new Cachorro();\nf.correr();`, 'não existe'],
  ])('erro %#', (src, trecho) => {
    const r = executarObjetos(src);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.mensagem).toContain(trecho);
  });
});

describe('desafio do Pato', () => {
  const v = (src: string) => {
    const s = rodar(src);
    return LAB_INTERFACES.desafio.verificar({
      fonte: src,
      final: s.at(-1)!,
      todos: s,
      rodar: executarObjetos,
    }).ok;
  };
  it('aceita Pato e rejeita variações', () => {
    expect(v(`${I}${C}${P}Falante p = new Pato();\np.falar();`)).toBe(true);
    expect(v(`${I}${C}${P}Pato p = new Pato();\np.falar();`)).toBe(false);
    expect(v(`${I}${C}${P}Falante p = new Pato();`)).toBe(false);
    expect(v(LAB_INTERFACES.codigoInicial)).toBe(false);
  });
});
