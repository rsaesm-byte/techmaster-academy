import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { catalogo } from '@/content';
import { ArteTema } from './arte';
import { adaptar } from './apresentacao';
import { CENAS } from './cenas';

describe('cenas por disciplina', () => {
  it('toda disciplina do catálogo tem uma cena própria', () => {
    const sem = catalogo.disciplinas.map((d) => d.id).filter((id) => !CENAS[id]);
    expect(sem).toEqual([]);
  });

  it('cada cena tem matiz próprio e ilustração diferente', () => {
    const itens = adaptar(catalogo.disciplinas);
    const matizes = new Set(itens.map((i) => Math.round(i.matiz)));
    expect(matizes.size).toBeGreaterThanOrEqual(Math.floor(itens.length * 0.8));
    const svgs = new Set(
      itens.map((i) =>
        renderToStaticMarkup(
          createElement(ArteTema, {
            motivo: i.hero.motivo,
            semente: i.hero.semente,
            matiz: i.matiz,
          }),
        ),
      ),
    );
    expect(svgs.size).toBe(itens.length);
  });

  it('disciplina sem cena cai na arte da escola e ainda renderiza', () => {
    const html = renderToStaticMarkup(
      createElement(ArteTema, { motivo: 'dados', semente: 'ficticia-xyz', matiz: 120 }),
    );
    expect(html).toContain('<svg');
  });
});
