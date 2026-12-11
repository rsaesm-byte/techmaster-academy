import { describe, expect, it } from 'vitest';
import {
  avaliarDesafioSubredes,
  dividir,
  lerRede,
  passosSubredes,
  REDE_INICIAL,
} from './subredesModelo';

function ok(rede: string, p: number) {
  const d = dividir(rede, p);
  if (!d.ok) throw new Error(d.erro);
  return d.resultado;
}

describe('sub-redes', () => {
  it('lê rede/prefixo e recusa lixo', () => {
    expect(lerRede('10.0.0.0/8')?.prefixo).toBe(8);
    expect(lerRede('10.0.0/8')).toBeNull();
    expect(lerRede('10.0.0.0/31')).toBeNull();
    expect(lerRede('300.0.0.0/24')).toBeNull();
  });
  it('divide uma /24 em quatro /26', () => {
    const r = ok(REDE_INICIAL, 26);
    expect(r.quantidade).toBe(4);
    expect(r.tamanho).toBe(64);
    expect(r.hostsPorSubrede).toBe(62);
    expect(r.subredes.map((s) => s.rede)).toEqual([
      '192.168.10.0',
      '192.168.10.64',
      '192.168.10.128',
      '192.168.10.192',
    ]);
    expect(r.subredes[1]).toMatchObject({
      primeiro: '192.168.10.65',
      ultimo: '192.168.10.126',
      broadcast: '192.168.10.127',
    });
  });
  it('normaliza o endereço da rede e limita a listagem', () => {
    const r = ok('10.1.2.3/16', 24);
    expect(r.rede).toBe('10.1.0.0/16');
    expect(r.quantidade).toBe(256);
    expect(r.subredes).toHaveLength(16);
  });
  it('recusa prefixo igual ou menor', () => {
    expect(dividir(REDE_INICIAL, 24)).toMatchObject({ ok: false });
    expect(dividir(REDE_INICIAL, 20)).toMatchObject({ ok: false });
    expect(dividir(REDE_INICIAL, 31)).toMatchObject({ ok: false });
  });
  it('gera 4 passos', () => {
    expect(passosSubredes(ok(REDE_INICIAL, 27))).toHaveLength(4);
  });
  it('desafio: só /26 serve', () => {
    expect(avaliarDesafioSubredes(REDE_INICIAL, 25).feedback).toContain('Só saem 2');
    expect(avaliarDesafioSubredes(REDE_INICIAL, 27).feedback).toContain('30 equipamentos');
    expect(avaliarDesafioSubredes(REDE_INICIAL, 26).ok).toBe(true);
    expect(avaliarDesafioSubredes('10.0.0.0/24', 26).ok).toBe(false);
  });
});
