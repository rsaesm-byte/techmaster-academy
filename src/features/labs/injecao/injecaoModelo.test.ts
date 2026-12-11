import { describe, expect, it } from 'vitest';
import { avaliarDesafio, passosInjecao, tentarLogin } from './injecaoModelo';

describe('injeção de SQL (simulação)', () => {
  it('login normal funciona nos dois modos', () => {
    for (const m of ['concatenado', 'parametrizado'] as const) {
      const r = tentarLogin('ana', 'ana123', m);
      expect(r.logou?.nome).toBe('ana');
      expect(r.injecao).toBe(false);
      expect(r.linhas).toHaveLength(1);
    }
  });
  it('senha errada não entra', () => {
    expect(tentarLogin('ana', 'x', 'concatenado').logou).toBeNull();
    expect(tentarLogin('ana', 'x', 'parametrizado').logou).toBeNull();
  });
  it("' OR '1'='1 devolve todos os usuários no modo vulnerável", () => {
    const r = tentarLogin('ana', "x' OR '1'='1", 'concatenado');
    expect(r.injecao).toBe(true);
    expect(r.linhas).toHaveLength(3);
    expect(r.logou?.nome).toBe('admin');
    expect(r.leitura).toContain('OU');
  });
  it('comentário corta a senha', () => {
    const r = tentarLogin("admin'--", 'qualquer', 'concatenado');
    expect(r.logou?.nome).toBe('admin');
    expect(r.injecao).toBe(true);
  });
  it('o modo parametrizado trata tudo como texto', () => {
    const r = tentarLogin('ana', "x' OR '1'='1", 'parametrizado');
    expect(r.logou).toBeNull();
    expect(r.injecao).toBe(false);
    expect(tentarLogin("admin'--", 'q', 'parametrizado').logou).toBeNull();
  });
  it('sintaxe quebrada vira erro; ponto e vírgula é recusado', () => {
    expect(tentarLogin("ana'", 'x', 'concatenado').erro).toBeTruthy();
    expect(tentarLogin('a', "x'; DROP TABLE usuarios; --", 'concatenado').erro).toContain(
      'instrução',
    );
  });
  it('AND tem precedência sobre OR', () => {
    const u = "zzz' OR nome = 'bia' AND senha = 'bia456";
    expect(tentarLogin(u, 'x', 'concatenado').linhas).toEqual([]);
    expect(tentarLogin(u, 'bia456', 'concatenado').linhas.map((x) => x.nome)).toEqual(['bia']);
    expect(tentarLogin("zzz' OR 'a'='a' AND nome = 'ana", 'q', 'concatenado').linhas).toEqual([]);
  });
  it('gera 4 passos', () => {
    expect(
      passosInjecao(tentarLogin('ana', 'ana123', 'concatenado'), 'ana', 'ana123'),
    ).toHaveLength(4);
  });
});

describe('desafio', () => {
  it('aceita bypass do admin e recusa o resto', () => {
    expect(avaliarDesafio("admin'--", 'x').ok).toBe(true);
    expect(avaliarDesafio('admin', "x' OR '1'='1").ok).toBe(true);
    expect(avaliarDesafio('ana', "x' OR '1'='1").ok).toBe(true); // entra como admin (primeira linha)
    expect(avaliarDesafio('ana', 'ana123').ok).toBe(false);
    expect(avaliarDesafio('admin', 'Sup3rS3creta').ok).toBe(false);
    expect(avaliarDesafio("ana'", 'x').ok).toBe(false);
    expect(avaliarDesafio('bia', 'errada').ok).toBe(false);
  });
});
