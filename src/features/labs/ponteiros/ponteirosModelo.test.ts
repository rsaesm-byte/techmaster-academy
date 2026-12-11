import { describe, expect, it } from 'vitest';
import {
  CODIGO_INICIAL_PTR,
  esperadoPtr,
  executarPonteiros,
  passosPonteiros,
  verificarHeap,
  verificarRaii,
  verificarPtr,
  type SnapPtr,
} from './ponteirosModelo';

const ultimo = (r: { snapshots: SnapPtr[] }) => r.snapshots[r.snapshots.length - 1] as SnapPtr;

describe('ponteiros (simulação)', () => {
  it('código inicial imprime 20 e escreve via ponteiro', () => {
    const r = executarPonteiros(CODIGO_INICIAL_PTR);
    expect(r.ok).toBe(true);
    expect(esperadoPtr(r.snapshots)).toBe('20');
    expect(r.snapshots.some((s) => s.escrita?.via === 'ponteiro')).toBe(true);
    expect(ultimo(r).casas.find((c) => c.nome === 'p')?.alvo).toBe('x');
  });
  it('endereços fictícios e alinhados', () => {
    const r = executarPonteiros('int a = 1;\nint* p = &a;\nint b = 2;');
    const c = ultimo(r).casas;
    expect(c.map((x) => x.endereco)).toEqual([0x1000, 0x1008, 0x1010]);
  });
  it('troca de alvo e alias', () => {
    const r = executarPonteiros(
      'int a = 1;\nint b = 2;\nint* p = &a;\nint* q = p;\nstd::cout << *p;\np = &b;\nstd::cout << *p;\n*q = 9;\nstd::cout << a;',
    );
    expect(r.ok).toBe(true);
    expect(esperadoPtr(r.snapshots)).toBe('1 2 9');
  });
  it('imprimir endereço e aritmética', () => {
    const r = executarPonteiros(
      'int x = 5;\nint* p = &x;\nstd::cout << p;\nstd::cout << &x;\nint y = x + 3;\nstd::cout << y;',
    );
    expect(esperadoPtr(r.snapshots)).toBe('0x1000 0x1000 8');
  });
  it('nullptr e ponteiro solto dão erro de segfault', () => {
    expect(executarPonteiros('int* p = nullptr;\nstd::cout << *p;')).toMatchObject({
      ok: false,
      erro: { tipo: 'segfault', linha: 2 },
    });
    expect(executarPonteiros('int* p;\n*p = 3;')).toMatchObject({
      ok: false,
      erro: { tipo: 'segfault' },
    });
  });
  it('erros de tipo e sintaxe', () => {
    expect(executarPonteiros('int x = 1;\n*x = 2;')).toMatchObject({
      ok: false,
      erro: { tipo: 'semantico' },
    });
    expect(executarPonteiros('int x = 1')).toMatchObject({ ok: false, erro: { tipo: 'sintaxe' } });
    expect(executarPonteiros('y = 1;')).toMatchObject({ ok: false, erro: { tipo: 'semantico' } });
    expect(executarPonteiros('banana;')).toMatchObject({ ok: false, erro: { tipo: 'sintaxe' } });
  });
  it('ignora cabeçalho e main', () => {
    const r = executarPonteiros(
      '#include <iostream>\nint main() {\n  int x = 1;\n  std::cout << x << std::endl;\n  return 0;\n}',
    );
    expect(r.ok).toBe(true);
    expect(esperadoPtr(r.snapshots)).toBe('1');
  });
  it('desafio', () => {
    expect(
      verificarPtr(
        executarPonteiros('int x = 1;\nint* p = &x;\n*p = 42;\nstd::cout << x;').snapshots,
      ).ok,
    ).toBe(true);
    expect(
      verificarPtr(executarPonteiros('int x = 1;\nx = 42;\nstd::cout << x;').snapshots).ok,
    ).toBe(false);
    expect(
      verificarPtr(
        executarPonteiros('int x = 1;\nint* p = &x;\n*p = 7;\nstd::cout << x;').snapshots,
      ).ok,
    ).toBe(false);
  });
  it('limita variáveis e gera passos', () => {
    let s = '';
    for (let i = 0; i < 9; i++) s += `int v${i} = ${i};\n`;
    expect(executarPonteiros(s)).toMatchObject({ ok: false, erro: { tipo: 'limite' } });
    const r = executarPonteiros(CODIGO_INICIAL_PTR);
    expect(passosPonteiros(r.snapshots).some((p) => p.mudou.includes('x: 10 → 20'))).toBe(true);
  });
});

describe('heap (new/delete)', () => {
  it('ciclo completo sem vazamento', () => {
    const r = executarPonteiros('int* p = new int(5);\nstd::cout << *p;\ndelete p;\np = nullptr;');
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.vazamentos).toEqual([]);
    expect(esperadoPtr(r.snapshots)).toBe('5');
    expect(ultimo(r).casas.find((c) => c.tipo === 'heap')).toMatchObject({
      vivo: false,
      endereco: 0x5000,
    });
  });
  it('detecta vazamento ao fim do programa', () => {
    const r = executarPonteiros('int* p = new int(1);\np = new int(2);\ndelete p;');
    expect(r.ok && r.vazamentos).toEqual(['#1']);
    expect(ultimo(r).explicacao).toContain('vazamento');
    expect(passosPonteiros(r.snapshots).pop()?.etiqueta).toBe('Vazamento');
  });
  it('uso após liberação e delete duplo viram erros', () => {
    expect(executarPonteiros('int* p = new int(3);\ndelete p;\nstd::cout << *p;')).toMatchObject({
      ok: false,
      erro: { tipo: 'segfault', linha: 3 },
    });
    expect(
      executarPonteiros('int* p = new int(3);\nint* q = p;\ndelete p;\ndelete q;'),
    ).toMatchObject({
      ok: false,
      erro: { tipo: 'segfault', linha: 4 },
    });
  });
  it('delete nullptr é seguro; delete de pilha é erro; escrita pelo heap funciona', () => {
    expect(executarPonteiros('int* p = nullptr;\ndelete p;').ok).toBe(true);
    expect(executarPonteiros('int x = 1;\nint* p = &x;\ndelete p;')).toMatchObject({
      ok: false,
      erro: { tipo: 'semantico' },
    });
    const r = executarPonteiros('int* p = new int(1);\n*p = *p + 4;\nstd::cout << *p;\ndelete p;');
    expect(esperadoPtr(r.snapshots)).toBe('5');
  });
  it('desafio do heap', () => {
    const ok = executarPonteiros('int* p = new int(7);\nstd::cout << *p;\ndelete p;\np = nullptr;');
    expect(ok.ok && verificarHeap(ok.snapshots, ok.vazamentos).ok).toBe(true);
    const pend = executarPonteiros('int* p = new int(7);\nstd::cout << *p;\ndelete p;');
    expect(pend.ok && verificarHeap(pend.snapshots, pend.vazamentos).feedback).toContain(
      'pendurado',
    );
    const vaz = executarPonteiros('int* p = new int(7);\nstd::cout << *p;');
    expect(vaz.ok && verificarHeap(vaz.snapshots, vaz.vazamentos).feedback).toContain('Vazamento');
  });
});

describe('RAII e escopos', () => {
  const U = (c: string) => `{\n${c}\n}`;
  it('unique_ptr libera sozinho no fim do bloco', () => {
    const r = executarPonteiros(
      U('std::unique_ptr<int> p = std::make_unique<int>(5);\nstd::cout << *p;'),
    );
    expect(r.ok && r.vazamentos).toEqual([]);
    expect(esperadoPtr(r.snapshots)).toBe('5');
    expect(ultimo(r).casas.some((c) => c.tipo === 'ptr')).toBe(false);
    expect(ultimo(r).casas.find((c) => c.tipo === 'heap')?.vivo).toBe(false);
    expect(ultimo(r).explicacao).toContain('libera sozinho');
  });
  it('ponteiro comum vaza ao sair do bloco', () => {
    const r = executarPonteiros(U('int* p = new int(5);'));
    expect(r.ok && r.vazamentos).toEqual(['#1']);
  });
  it('move transfere a posse e deixa a origem vazia', () => {
    const r = executarPonteiros(
      U('auto a = std::make_unique<int>(1);\nauto b = std::move(a);\nstd::cout << *b;'),
    );
    expect(r.ok && r.vazamentos).toEqual([]);
    const meio = r.snapshots.find((s) => s.casas.some((c) => c.nome === 'b'));
    expect(meio?.casas.find((c) => c.nome === 'a')?.alvo).toBe('nullptr');
    expect(
      executarPonteiros(
        U('auto a = std::make_unique<int>(1);\nauto b = std::move(a);\nstd::cout << *a;'),
      ),
    ).toMatchObject({ ok: false, erro: { tipo: 'segfault' } });
  });
  it('cópia e delete de unique_ptr são recusados; reset libera', () => {
    expect(executarPonteiros(U('auto a = std::make_unique<int>(1);\nauto b = a;'))).toMatchObject({
      ok: false,
      erro: { tipo: 'semantico' },
    });
    expect(executarPonteiros(U('auto a = std::make_unique<int>(1);\ndelete a;'))).toMatchObject({
      ok: false,
      erro: { tipo: 'semantico' },
    });
    const r = executarPonteiros(U('auto a = std::make_unique<int>(1);\na.reset();'));
    expect(r.ok && r.vazamentos).toEqual([]);
  });
  it('reatribuir unique_ptr libera o bloco antigo', () => {
    const r = executarPonteiros(
      U('auto a = std::make_unique<int>(1);\na = std::make_unique<int>(2);'),
    );
    expect(r.ok && r.vazamentos).toEqual([]);
  });
  it('ponteiro para variável de bloco que já acabou é pendurado', () => {
    expect(
      executarPonteiros('int* q = nullptr;\n{\nint x = 1;\nq = &x;\n}\nstd::cout << *q;'),
    ).toMatchObject({ ok: false, erro: { tipo: 'segfault', linha: 6 } });
  });
  it('desafio RAII', () => {
    const f = U('std::unique_ptr<int> p = std::make_unique<int>(7);\nstd::cout << *p;');
    const r = executarPonteiros(f);
    expect(r.ok && verificarRaii(r.snapshots, r.vazamentos, f).ok).toBe(true);
    const f2 = U('int* p = new int(7);\nstd::cout << *p;\ndelete p;');
    const r2 = executarPonteiros(f2);
    expect(r2.ok && verificarRaii(r2.snapshots, r2.vazamentos, f2).ok).toBe(false);
    const f3 = 'std::unique_ptr<int> p = std::make_unique<int>(7);\nstd::cout << *p;';
    const r3 = executarPonteiros(f3);
    expect(r3.ok && verificarRaii(r3.snapshots, r3.vazamentos, f3).feedback).toContain('bloco');
  });
});

describe('RAII e escopos', () => {
  const U = (c: string) => `{\n${c}\n}`;
  it('unique_ptr libera sozinho no fim do bloco', () => {
    const r = executarPonteiros(
      U('std::unique_ptr<int> p = std::make_unique<int>(5);\nstd::cout << *p;'),
    );
    expect(r.ok && r.vazamentos).toEqual([]);
    expect(esperadoPtr(r.snapshots)).toBe('5');
    expect(ultimo(r).casas.some((c) => c.tipo === 'ptr')).toBe(false);
    expect(ultimo(r).casas.find((c) => c.tipo === 'heap')?.vivo).toBe(false);
    expect(ultimo(r).explicacao).toContain('libera sozinho');
  });
  it('ponteiro comum vaza ao sair do bloco', () => {
    const r = executarPonteiros(U('int* p = new int(5);'));
    expect(r.ok && r.vazamentos).toEqual(['#1']);
  });
  it('move transfere a posse e deixa a origem vazia', () => {
    const r = executarPonteiros(
      U('auto a = std::make_unique<int>(1);\nauto b = std::move(a);\nstd::cout << *b;'),
    );
    expect(r.ok && r.vazamentos).toEqual([]);
    const meio = r.snapshots.find((s) => s.casas.some((c) => c.nome === 'b'));
    expect(meio?.casas.find((c) => c.nome === 'a')?.alvo).toBe('nullptr');
    expect(
      executarPonteiros(
        U('auto a = std::make_unique<int>(1);\nauto b = std::move(a);\nstd::cout << *a;'),
      ),
    ).toMatchObject({ ok: false, erro: { tipo: 'segfault' } });
  });
  it('cópia e delete de unique_ptr são recusados; reset libera', () => {
    expect(executarPonteiros(U('auto a = std::make_unique<int>(1);\nauto b = a;'))).toMatchObject({
      ok: false,
      erro: { tipo: 'semantico' },
    });
    expect(executarPonteiros(U('auto a = std::make_unique<int>(1);\ndelete a;'))).toMatchObject({
      ok: false,
      erro: { tipo: 'semantico' },
    });
    const r = executarPonteiros(U('auto a = std::make_unique<int>(1);\na.reset();'));
    expect(r.ok && r.vazamentos).toEqual([]);
  });
  it('reatribuir unique_ptr libera o bloco antigo', () => {
    const r = executarPonteiros(
      U('auto a = std::make_unique<int>(1);\na = std::make_unique<int>(2);'),
    );
    expect(r.ok && r.vazamentos).toEqual([]);
  });
  it('ponteiro para variável de bloco que já acabou é pendurado', () => {
    expect(
      executarPonteiros('int* q = nullptr;\n{\nint x = 1;\nq = &x;\n}\nstd::cout << *q;'),
    ).toMatchObject({ ok: false, erro: { tipo: 'segfault', linha: 6 } });
  });
  it('desafio RAII', () => {
    const f = U('std::unique_ptr<int> p = std::make_unique<int>(7);\nstd::cout << *p;');
    const r = executarPonteiros(f);
    expect(r.ok && verificarRaii(r.snapshots, r.vazamentos, f).ok).toBe(true);
    const f2 = U('int* p = new int(7);\nstd::cout << *p;\ndelete p;');
    const r2 = executarPonteiros(f2);
    expect(r2.ok && verificarRaii(r2.snapshots, r2.vazamentos, f2).ok).toBe(false);
    const f3 = 'std::unique_ptr<int> p = std::make_unique<int>(7);\nstd::cout << *p;';
    const r3 = executarPonteiros(f3);
    expect(r3.ok && verificarRaii(r3.snapshots, r3.vazamentos, f3).feedback).toContain('bloco');
  });
});
