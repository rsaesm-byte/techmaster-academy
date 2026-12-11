import { describe, expect, it } from 'vitest';
import { avaliarDesafioPhishing, avaliarEmail, EMAILS, trechosDe } from './phishingModelo';

const sinais = (id: string) =>
  trechosDe(EMAILS.find((e) => e.id === id)!)
    .filter((t) => t.sinal)
    .map((t) => t.id);

describe('phishing (simulação)', () => {
  it('ids únicos por e-mail e todo link tem destino', () => {
    for (const e of EMAILS) {
      const ids = trechosDe(e).map((t) => t.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
  it('análise perfeita exige decisão, todos os sinais e nenhum falso', () => {
    const banco = EMAILS[0]!;
    expect(avaliarEmail(banco, sinais('banco'), 'phishing').perfeito).toBe(true);
    expect(avaliarEmail(banco, sinais('banco'), 'legitimo').perfeito).toBe(false);
    const r = avaliarEmail(banco, ['de', 'assinatura'], 'phishing');
    expect(r.falsos).toEqual(['assinatura']);
    expect(r.perdidos).toEqual(['assunto', 'saudacao', 'link', 'pede']);
    expect(r.perfeito).toBe(false);
  });
  it('e-mail legítimo: marcar nada e decidir legítimo', () => {
    const extrato = EMAILS[1]!;
    expect(avaliarEmail(extrato, [], 'legitimo').perfeito).toBe(true);
    expect(avaliarEmail(extrato, ['link'], 'legitimo').falsos).toEqual(['link']);
  });
  it('desafio', () => {
    expect(avaliarDesafioPhishing({ banco: true, extrato: true, rh: true }).ok).toBe(true);
    expect(avaliarDesafioPhishing({ banco: true }).feedback).toContain('Folha de pagamento');
  });
});
