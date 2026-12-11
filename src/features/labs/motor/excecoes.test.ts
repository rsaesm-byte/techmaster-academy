import { describe, expect, it } from 'vitest';
import { executar } from './javaModelo';
import { LAB_EXCECOES } from './labExcecoes';

const rodar = (src: string) => {
  const r = executar(src);
  if (!r.ok) throw new Error(`${r.erro.linha}: ${r.erro.mensagem}`);
  return r.snapshots;
};
const DIV = 'static int dividir(int a, int b) {\n    return a / b;\n}\n';

describe('exceções', () => {
  it('captura ArithmeticException e roda o finally', () => {
    const s = rodar(LAB_EXCECOES.codigoInicial);
    expect(s.at(-1)!.saida).toEqual(['Erro: / by zero', 'fim']);
    expect(s.some((x) => x.excecao?.fase === 'lancada')).toBe(true);
    expect(s.some((x) => x.excecao?.fase === 'subindo')).toBe(true);
    expect(s.some((x) => x.excecao?.fase === 'capturada')).toBe(true);
    expect(s.at(-1)!.excecao).toBeUndefined();
  });
  it('a exceção desce a pilha: o quadro de dividir some antes do catch', () => {
    const s = rodar(LAB_EXCECOES.codigoInicial);
    const cap = s.find((x) => x.excecao?.fase === 'capturada')!;
    expect(cap.pilha!.map((q) => q.nome)).toEqual(['main']);
    const lanc = s.find((x) => x.excecao?.fase === 'lancada')!;
    expect(lanc.pilha!.map((q) => q.nome)).toEqual(['main', 'dividir']);
  });
  it('sem erro: o catch é pulado e o finally roda', () => {
    const s = rodar(LAB_EXCECOES.codigoInicial.replace('10, 0', '10, 2'));
    expect(s.at(-1)!.saida).toEqual(['5', 'fim']);
  });
  it('catch por tipo pai e tipo que não combina', () => {
    const f = (t: string) =>
      `try {\n    int x = 1 / 0;\n} catch (${t} e) {\n    System.out.println("pego");\n}`;
    expect(rodar(f('RuntimeException')).at(-1)!.saida).toEqual(['pego']);
    expect(rodar(f('Exception')).at(-1)!.saida).toEqual(['pego']);
    const r = executar(f('IllegalArgumentException'));
    expect(r.ok).toBe(false);
  });
  it('ArrayIndexOutOfBounds é capturável', () => {
    const s = rodar(
      'int[] v = {1};\ntry {\n    System.out.println(v[3]);\n} catch (IndexOutOfBoundsException e) {\n    System.out.println(e.getMessage());\n}',
    );
    expect(s.at(-1)!.saida).toEqual(['Index 3 out of bounds for length 1']);
  });
  it('throw new, múltiplos catch e finally com exceção não tratada', () => {
    const s = rodar(
      'try {\n    throw new IllegalArgumentException("idade inválida");\n} catch (ArithmeticException e) {\n    System.out.println("a");\n} catch (IllegalArgumentException e) {\n    System.out.println(e.getMessage());\n}',
    );
    expect(s.at(-1)!.saida).toEqual(['idade inválida']);
    const r = executar(
      'try {\n    int x = 1 / 0;\n} finally {\n    System.out.println("limpeza");\n}\nSystem.out.println("nunca");',
    );
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.erro.mensagem).toContain('ArithmeticException');
      expect(r.snapshots.at(-1)!.saida).toEqual(['limpeza']);
    }
  });
  it('exceção não tratada continua sendo erro com a mensagem explicada', () => {
    const r = executar('int x = 1 / 0;');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.mensagem).toContain('Divisão por zero');
  });
  it('erros de estrutura', () => {
    for (const src of [
      'try {\n    int x = 1;\n}',
      '} catch (Exception e) {\n}',
      'try {\n} catch (Foo e) {\n}',
    ]) {
      expect(executar(src).ok).toBe(false);
    }
  });
});

describe('desafio', () => {
  const v = (src: string) => {
    const s = rodar(src);
    return LAB_EXCECOES.desafio.verificar({
      fonte: src,
      final: s.at(-1)!,
      todos: s,
      rodar: executar,
    }).ok;
  };
  it('aceita -1 no catch, rejeita o inicial e quem engole o caminho normal', () => {
    const base = LAB_EXCECOES.codigoInicial;
    expect(v(base)).toBe(false);
    expect(v(base.replace('"Erro: " + e.getMessage()', '-1'))).toBe(true);
    expect(v(`${DIV}System.out.println(-1);`)).toBe(false);
  });
});
