import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Referencias } from './Referencias';

describe('Referencias', () => {
  it('lista a aula, a base e os termos com links para a plataforma', () => {
    window.location.hash = '#/revisao';
    render(<Referencias aulaId="sio.m01.a02" />);
    expect(screen.getByText('Não lembro ou ainda não aprendi isto')).toBeInTheDocument();
    const links = screen.getAllByRole('link', { hidden: true }).map((a) => a.getAttribute('href'));
    expect(links).toContain('#/aula/sio.m01.a02');
    expect(links).toContain('#/aula/sio.m01.a01');
    expect(links.some((h) => h?.startsWith('#/glossario#'))).toBe(true);
  });

  it('dentro da própria aula não repete o link para ela mesma', () => {
    window.location.hash = '#/aula/sio.m01.a02';
    render(<Referencias aulaId="sio.m01.a02" />);
    const links = screen.getAllByRole('link', { hidden: true }).map((a) => a.getAttribute('href'));
    expect(links).not.toContain('#/aula/sio.m01.a02');
    expect(links).toContain('#/aula/sio.m01.a01');
  });

  it('questão de aula desconhecida não mostra nada', () => {
    const { container } = render(<Referencias aulaId="nada.m01.a01" />);
    expect(container).toBeEmptyDOMElement();
  });
});
