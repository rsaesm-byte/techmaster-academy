import { describe, expect, it } from 'vitest';
import {
  avaliarDesafioContraste,
  contraste,
  lerHex,
  niveis,
  normalizarHex,
} from './contrasteModelo';

describe('contraste WCAG', () => {
  it('lê hexadecimais curtos e longos e recusa lixo', () => {
    expect(lerHex('#fff')).toEqual([255, 255, 255]);
    expect(lerHex('1a2b3c')).toEqual([26, 43, 60]);
    expect(lerHex('#12')).toBeNull();
    expect(lerHex('azul')).toBeNull();
    expect(normalizarHex('#ABC')).toBe('#aabbcc');
  });
  it('valores conhecidos', () => {
    expect(contraste('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contraste('#ffffff', '#ffffff')).toBeCloseTo(1, 5);
    expect(contraste('#767676', '#ffffff')).toBeCloseTo(4.54, 1);
    expect(contraste('#777777', '#ffffff') ?? 0).toBeLessThan(4.5);
    expect(contraste('x', '#fff')).toBeNull();
  });
  it('níveis', () => {
    expect(niveis(4.5)).toMatchObject({ aaNormal: true, aaaNormal: false, aaaGrande: true });
    expect(niveis(2.9).aaGrande).toBe(false);
    expect(niveis(7).aaaNormal).toBe(true);
  });
  it('desafio: escuro que não é preto passa; preto, claro e lixo não', () => {
    expect(avaliarDesafioContraste('#3b2f00').ok).toBe(true);
    expect(avaliarDesafioContraste('#000000').ok).toBe(false);
    expect(avaliarDesafioContraste('#ffffff').ok).toBe(false);
    expect(avaliarDesafioContraste('#777777').ok).toBe(false);
    expect(avaliarDesafioContraste('zzz').feedback).toContain('hexadecimal');
  });
});
