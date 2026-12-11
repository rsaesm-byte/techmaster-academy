import { describe, expect, it } from 'vitest';
import {
  analisarVazamento,
  avaliarDesafioHash,
  diferentes,
  passosVazamento,
  sha256,
} from './hashModelo';

describe('sha256', () => {
  it('bate com vetores conhecidos', () => {
    expect(sha256('')).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
    expect(sha256('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    expect(sha256('abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq')).toBe(
      '248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1',
    );
  });
  it('trata UTF-8 e entradas longas (vários blocos)', () => {
    expect(sha256('a'.repeat(1000))).toBe(
      '41edece42d63e8d9bf515a9ba6932e1c20cbc9f5a5d134645adb5db1b9737ea3',
    );
    expect(sha256('ação')).toHaveLength(64);
  });
  it('efeito avalanche', () => {
    expect(diferentes(sha256('senha123'), sha256('senha124'))).toBeGreaterThan(40);
    expect(diferentes('abc', 'abc')).toBe(0);
  });
});

describe('vazamento', () => {
  it('sem sal: hashes repetidos e dicionário quebra as fracas', () => {
    const r = analisarVazamento('qwerty', false);
    expect(r.repetidas).toBe(true);
    expect(r.quebradas).toBe(4);
    expect(r.calculos).toBe(8);
  });
  it('com sal: sem repetição, mas senha fraca ainda cai (e custa mais)', () => {
    const r = analisarVazamento('qwerty', true);
    expect(r.repetidas).toBe(false);
    expect(r.quebradas).toBe(4);
    expect(r.calculos).toBe(32);
  });
  it('senha forte resiste', () => {
    expect(analisarVazamento('Gato-Azul-Pula-7!', true).quebradas).toBe(3);
  });
  it('4 passos e desafio', () => {
    expect(passosVazamento(analisarVazamento('x', true))).toHaveLength(4);
    expect(avaliarDesafioHash('Gato-Azul-Pula-7!', true).ok).toBe(true);
    expect(avaliarDesafioHash('Gato-Azul-Pula-7!', false).ok).toBe(false);
    expect(avaliarDesafioHash('qwerty', true).ok).toBe(false);
    expect(avaliarDesafioHash('zxcvbnmq', true).ok).toBe(false);
  });
});
