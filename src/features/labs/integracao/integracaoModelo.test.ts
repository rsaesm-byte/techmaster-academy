import { describe, expect, it } from 'vitest';
import { avaliarIntegracao, limitarQtd, simular } from './integracaoModelo';

describe('integração de sistemas', () => {
  it('ERP baixa estoque e gera receber', () => {
    const r = simular(10, true);
    expect(r).toMatchObject({ estoqueReal: 40, estoqueSistema: 40, receber: 400, alerta: false });
  });
  it('alerta ao chegar no mínimo', () => {
    expect(simular(40, true).alerta).toBe(true);
    expect(simular(39, true).alerta).toBe(false);
  });
  it('recusa quando passa do estoque', () => {
    const r = simular(60, true);
    expect(r.recusada).toBe(true);
    expect(r.estoqueReal).toBe(50);
    expect(r.receber).toBe(0);
  });
  it('planilhas separadas divergem', () => {
    const r = simular(30, false);
    expect(r).toMatchObject({ estoqueReal: 20, estoqueSistema: 50, divergencia: 30 });
    expect(simular(60, false).estoqueReal).toBe(-10);
  });
  it('limites', () => {
    expect(limitarQtd(-3)).toBe(0);
    expect(limitarQtd(500)).toBe(80);
    expect(limitarQtd(Number.NaN)).toBe(0);
  });
  it('desafio', () => {
    expect(avaliarIntegracao('reposicao', 45, true).ok).toBe(true);
    expect(avaliarIntegracao('reposicao', 60, true).ok).toBe(false);
    expect(avaliarIntegracao('reposicao', 45, false).ok).toBe(false);
    expect(avaliarIntegracao('recusa', 60, true).ok).toBe(true);
    expect(avaliarIntegracao('recusa', 10, true).ok).toBe(false);
    expect(avaliarIntegracao('divergencia', 30, false).ok).toBe(true);
    expect(avaliarIntegracao('divergencia', 10, false).ok).toBe(false);
    expect(avaliarIntegracao('divergencia', 30, true).ok).toBe(false);
  });
});
