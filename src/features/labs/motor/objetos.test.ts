import { describe, expect, it } from 'vitest';
import { executarObjetos } from './javaObjetos';
import { LAB_OBJETOS } from './labObjetos';

const CLASSE = 'class Pessoa {\n    String nome;\n    int idade;\n}\n';
const rodar = (s: string) => {
  const r = executarObjetos(s);
  if (!r.ok) throw new Error(`${r.erro.linha}: ${r.erro.mensagem}`);
  return r.snapshots;
};
const fim = (s: string) => rodar(s).at(-1)!;

describe('modelo de objetos', () => {
  it('new cria objeto com valores padrão', () => {
    const f = fim(`${CLASSE}Pessoa a = new Pessoa();`);
    expect(f.heap).toHaveLength(1);
    expect(f.heap![0]!.campos.map((c) => c.valor)).toEqual([null, 0]);
  });
  it('b = a compartilha o objeto', () => {
    const f = fim(
      `${CLASSE}Pessoa a = new Pessoa();\nPessoa b = a;\nb.idade = 5;\nSystem.out.println(a.idade);`,
    );
    expect(f.heap).toHaveLength(1);
    expect(f.saida).toEqual(['5']);
  });
  it('dois new dão objetos separados e == é false', () => {
    const f = fim(
      `${CLASSE}Pessoa a = new Pessoa();\nPessoa b = new Pessoa();\nSystem.out.println(a == b);`,
    );
    expect(f.heap).toHaveLength(2);
    expect(f.saida).toEqual(['false']);
  });
  it('primitivos copiam valor', () => {
    expect(fim('int x = 1;\nint y = x;\ny = 9;\nSystem.out.println(x);').saida).toEqual(['1']);
  });
  it('null: NullPointerException explicado', () => {
    const r = executarObjetos(`${CLASSE}Pessoa a = null;\na.idade = 1;`);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.erro.linha).toBe(6);
      expect(r.erro.mensagem).toContain('NullPointerException');
    }
  });
  it.each([
    [`${CLASSE}Pessoa a = new Pessoa();\na.idade = "x";`, 6, 'semantico'],
    [`${CLASSE}Pessoa a = new Pessoa();\na.altura = 1;`, 6, 'semantico'],
    [`${CLASSE}Pessoa a = new Pessoa()`, 5, 'sintaxe'],
    ['Pessoa a = new Pessoa();', 1, 'semantico'],
    ['class A {\n int x;', 1, 'sintaxe'],
    [`${CLASSE}Pessoa a = new Pessoa();\na.falar();`, 6, 'semantico'],
  ])('erro %#', (src, linha, tipo) => {
    const r = executarObjetos(src);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.erro.linha).toBe(linha);
      expect(r.erro.tipo).toBe(tipo);
    }
  });
  it('lab: código inicial imprime 21 e o desafio rejeita', () => {
    const s = rodar(LAB_OBJETOS.codigoInicial);
    expect(LAB_OBJETOS.previsao.esperado(s)).toBe('21');
    const v = LAB_OBJETOS.desafio.verificar({
      fonte: '',
      final: s.at(-1)!,
      todos: s,
      rodar: executarObjetos,
    });
    expect(v.ok).toBe(false);
  });
  it('lab: aceita b com new próprio', () => {
    const src = LAB_OBJETOS.codigoInicial.replace('Pessoa b = a;', 'Pessoa b = new Pessoa();');
    const s = rodar(src);
    expect(
      LAB_OBJETOS.desafio.verificar({
        fonte: src,
        final: s.at(-1)!,
        todos: s,
        rodar: executarObjetos,
      }).ok,
    ).toBe(true);
  });
});
