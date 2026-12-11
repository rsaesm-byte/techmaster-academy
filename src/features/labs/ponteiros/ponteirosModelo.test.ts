import { describe, expect, it } from 'vitest';
import {
  CODIGO_INICIAL_PTR,
  esperadoPtr,
  executarPonteiros,
  passosPonteiros,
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
