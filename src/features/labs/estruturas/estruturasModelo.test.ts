import { describe, expect, it } from 'vitest';
import { executarEstruturas } from './estruturasModelo';
import { CODIGO_INICIAL_EST, esperadoEst, verificarEst } from './labEstruturas';

const rodar = (s: string) => {
  const r = executarEstruturas(s);
  if (!r.ok) throw new Error(r.erro.mensagem);
  return r.snapshots;
};
const P = 'Stack<Integer> p = new Stack<>();\n';
const F = 'Queue<Integer> f = new LinkedList<>();\n';

describe('pilha e fila', () => {
  it('programa inicial: LIFO e FIFO', () => {
    expect(esperadoEst(rodar(CODIGO_INICIAL_EST))).toBe('3 1');
  });
  it('estado e marcas', () => {
    const s = rodar(`${P}p.push(4);\np.push(5);\np.pop();`);
    expect(s.at(-2)!.estruturas[0]).toMatchObject({ itens: [4, 5], marca: 'entrou', valor: 5 });
    expect(s.at(-1)!.estruturas[0]).toMatchObject({ itens: [4], marca: 'saiu', valor: 5 });
  });
  it('peek, size e isEmpty não removem', () => {
    const s = rodar(
      `${F}f.add(7);\nSystem.out.println(f.peek());\nSystem.out.println(f.size());\nSystem.out.println(f.isEmpty());`,
    );
    expect(s.at(-1)!.saida).toEqual(['7', '1', 'false']);
    expect(s.at(-1)!.estruturas[0]!.itens).toEqual([7]);
  });
  it('poll e peek em fila vazia dão null; pop em pilha vazia é erro', () => {
    expect(
      rodar(`${F}System.out.println(f.poll());\nSystem.out.println(f.peek());`).at(-1)!.saida,
    ).toEqual(['null', 'null']);
    const r = executarEstruturas(`${P}p.pop();`);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.mensagem).toContain('EmptyStackException');
  });
  it.each([
    [`${P}p.add(1);`, 'use push'],
    [`${F}f.push(1);`, 'não tem push'],
    [`${P}p.push(abc);`, 'número inteiro'],
    ['p.push(1);', 'não existe'],
    [`${P}${P}`, 'já foi declarada'],
    ['Stack<Integer> p = new LinkedList<>();', 'new Stack'],
    ['int x = 1;', 'só entende'],
    [`${P}p.pop`, 'ponto e vírgula'],
    [`${P}p.voar();`, 'não existe aqui'],
    [`${P}p.push(1, 2);`, 'número inteiro'],
  ])('erro %#', (src, trecho) => {
    const r = executarEstruturas(src);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.erro.mensagem).toContain(trecho);
  });
  it('limite de itens', () => {
    const src = P + Array.from({ length: 9 }, (_, i) => `p.push(${i});`).join('\n');
    expect(executarEstruturas(src).ok).toBe(false);
  });
});

describe('desafio da pilha', () => {
  const v = (s: string) => verificarEst(rodar(s));
  it('aceita e rejeita', () => {
    const ok = `${P}p.push(1);\np.push(2);\np.push(3);\nSystem.out.println(p.pop());\nSystem.out.println(p.pop());\nSystem.out.println(p.pop());`;
    expect(v(ok).ok).toBe(true);
    expect(v(`${F}f.add(1);\nf.add(2);\nf.add(3);\nSystem.out.println(f.poll());`).ok).toBe(false);
    expect(
      v(
        ok.replace(
          'System.out.println(p.pop());\nSystem.out.println(p.pop());\nSystem.out.println(p.pop());',
          'System.out.println(p.peek());',
        ),
      ).feedback,
    ).toContain('3 → 2 → 1');
    expect(v(CODIGO_INICIAL_EST).ok).toBe(false);
  });
});
