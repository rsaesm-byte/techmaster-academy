import { describe, expect, it } from 'vitest';
import { proximoTamanho } from '@/app/preferencias';

describe('proximoTamanho (A− / A+)', () => {
  it('sobe e desce um nível por vez, sem passar dos limites', () => {
    expect(proximoTamanho('normal', 1)).toBe('grande');
    expect(proximoTamanho('grande', 1)).toBe('muito-grande');
    expect(proximoTamanho('muito-grande', 1)).toBe('muito-grande');
    expect(proximoTamanho('normal', -1)).toBe('pequeno');
    expect(proximoTamanho('pequeno', -1)).toBe('pequeno');
  });
  it('saindo do automático, parte do tamanho normal', () => {
    expect(proximoTamanho('auto', 1)).toBe('grande');
    expect(proximoTamanho('auto', -1)).toBe('pequeno');
  });
});
