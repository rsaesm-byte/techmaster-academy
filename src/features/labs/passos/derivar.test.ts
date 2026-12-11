import { describe, expect, it } from 'vitest';
import { executarLoop } from '../eventloop/loopModelo';
import { executarEstruturas } from '../estruturas/estruturasModelo';
import { executarHttp, SERVIDOR_INICIAL } from '../http/httpModelo';
import { executar } from '../motor/javaModelo';
import { executarObjetos } from '../motor/javaObjetos';
import { passosEstruturas, passosHttp, passosJava, passosLoop } from './derivar';

describe('passos derivados dos snapshots', () => {
  it('java: variáveis e console aparecem em "o que mudou"', () => {
    const r = executar('int x = 1;\nx = x + 2;\nSystem.out.println(x);');
    expect(r.ok).toBe(true);
    const p = passosJava(r.snapshots);
    expect(p).toHaveLength(r.snapshots.length);
    expect(p[0]).toMatchObject({ titulo: 'Estado inicial', mudou: [] });
    expect(p[1]!.mudou.join()).toContain('nova variável x = 1');
    expect(p[2]!.mudou.join()).toContain('x: 1 → 3');
    expect(p.at(-1)!.mudou.join()).toContain('console: 3');
  });
  it('java objetos: heap, referências e elegibilidade', () => {
    const r = executarObjetos(
      'class P {\n    String nome;\n}\nP a = new P();\nP b = new P();\na = b;',
    );
    expect(r.ok).toBe(true);
    const p = passosJava(r.snapshots);
    expect(p[1]!.mudou.join()).toContain('novo objeto #1');
    expect(p.at(-1)!.mudou.join()).toContain('#1 ficou sem referência');
  });
  it('event loop: filas e relógio', () => {
    const r = executarLoop(
      'setTimeout(() => console.log("t"), 5);\nPromise.resolve().then(() => console.log("m"));',
    );
    const p = passosLoop(r.snapshots);
    expect(p.some((x) => x.mudou.includes('novo timer nas Web APIs'))).toBe(true);
    expect(p.some((x) => x.mudou.some((m) => m.startsWith('relógio virtual: 0 → 5')))).toBe(true);
    expect(p.some((x) => x.etiqueta === 'Microtarefas')).toBe(true);
  });
  it('http: fases fixas e resposta', () => {
    const r = executarHttp('GET /produtos/9 HTTP/1.1\nHost: x', SERVIDOR_INICIAL);
    const p = passosHttp(r.snapshots);
    expect(p.map((x) => x.etiqueta)).toEqual(['Início', 'Cliente', 'Rede', 'Servidor', 'Resposta']);
    expect(p.at(-1)!.mudou.join()).toContain('404 Not Found');
  });
  it('estruturas: entrou, saiu e console', () => {
    const r = executarEstruturas(
      'Stack<Integer> p = new Stack<>();\np.push(4);\nSystem.out.println(p.pop());',
    );
    const p = passosEstruturas(r.snapshots);
    expect(p[2]!.mudou).toContain('p: entrou 4');
    expect(p[3]!.mudou.join()).toContain('p: saiu 4');
    expect(p[3]!.mudou.join()).toContain('console: 4');
  });
});

describe('passosGit', () => {
  it('descreve commits, ramos e HEAD', async () => {
    const { executarGit } = await import('../git/gitModelo');
    const { CODIGO_INICIAL_GIT } = await import('../git/labGit');
    const { passosGit } = await import('./derivar');
    const r = executarGit(CODIGO_INICIAL_GIT);
    const p = passosGit(r.snapshots);
    expect(p[0]!.etiqueta).toBe('Início');
    expect(p.some((x) => x.mudou.some((m) => m.startsWith('novo commit')))).toBe(true);
    expect(p.some((x) => x.mudou.some((m) => m.startsWith('HEAD:')))).toBe(true);
    expect(p.some((x) => x.mudou.some((m) => m.includes('avançou')))).toBe(true);
  });
});
