import { describe, expect, it } from 'vitest';
import { estadoInicial, LAB_BOXMODEL, LAB_FLEXBOX, LAB_GRID, medidasCaixa } from './labsCss';

describe('box model', () => {
  it('content-box soma padding e borda', () => {
    expect(medidasCaixa({ ...estadoInicial(LAB_BOXMODEL) }).totalW).toBe(200 + 40 + 10);
  });
  it('border-box mantém o width como total', () => {
    const v = { ...estadoInicial(LAB_BOXMODEL), boxSizing: 'border-box' };
    const m = medidasCaixa(v);
    expect(m.totalW).toBe(200);
    expect(m.conteudoW).toBe(150);
  });
  it('desafio: 250 content-box e 300 border-box passam; inicial não', () => {
    const base = estadoInicial(LAB_BOXMODEL);
    expect(LAB_BOXMODEL.desafio.verificar(base).ok).toBe(false);
  });
  it('desafio aceita as duas formas', () => {
    const base = estadoInicial(LAB_BOXMODEL);
    expect(LAB_BOXMODEL.desafio.verificar({ ...base, largura: 250 }).ok).toBe(true);
    expect(
      LAB_BOXMODEL.desafio.verificar({ ...base, largura: 300, boxSizing: 'border-box' }).ok,
    ).toBe(true);
    expect(LAB_BOXMODEL.desafio.verificar({ ...base, largura: 250, padding: 10 }).ok).toBe(false);
  });
});

describe('flexbox e grid', () => {
  it('flex: centralizar nos dois eixos', () => {
    const b = estadoInicial(LAB_FLEXBOX);
    expect(LAB_FLEXBOX.desafio.verificar(b).ok).toBe(false);
    expect(LAB_FLEXBOX.desafio.verificar({ ...b, justificar: 'center' }).ok).toBe(false);
    expect(
      LAB_FLEXBOX.desafio.verificar({
        ...b,
        justificar: 'center',
        alinhar: 'center',
        direcao: 'column',
      }).ok,
    ).toBe(true);
  });
  it('flex gera CSS com os valores escolhidos', () => {
    const g = LAB_FLEXBOX.gerar({ ...estadoInicial(LAB_FLEXBOX), justificar: 'space-between' });
    expect(g.regras).toContain('justify-content: space-between;');
    expect(g.html.match(/class="item"/g)).toHaveLength(3);
  });
  it('grid: 3x2 com gap 12', () => {
    const b = estadoInicial(LAB_GRID);
    expect(LAB_GRID.desafio.verificar(b).ok).toBe(false);
    expect(LAB_GRID.desafio.verificar({ ...b, colunas: 3, itens: 6, gap: 12 }).ok).toBe(true);
    expect(LAB_GRID.previsao!.esperado({ ...b, colunas: 3, itens: 7 })).toBe('3');
  });
});
