import { describe, expect, it } from 'vitest';
import { prever } from './montar';

describe('prever: formato da pergunta', () => {
  it('situação em texto vira resposta curta', () => {
    const q = prever(
      'Que tipo de chamado é?',
      'Chamado: preciso de acesso à pasta',
      ['requisição'],
      'É um pedido.',
    );
    expect(q).toMatchObject({ formato: 'resposta-curta' });
  });
  it('pseudocódigo de verdade continua sendo código', () => {
    const q = prever('Saída?', 'a <- 5\nescreva(a)', ['5'], 'Soma.');
    expect(q).not.toHaveProperty('formato');
  });
  it('outra linguagem nunca vira resposta curta', () => {
    const q = prever('Saída?', 'print(1)', ['1'], '', [], [], 'python');
    expect(q).not.toHaveProperty('formato');
  });
});
