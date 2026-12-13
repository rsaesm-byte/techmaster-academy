import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { adaptar } from './apresentacao';
import { RadialSubjectNavigator } from './RadialSubjectNavigator';

const d = (id: string, titulo: string) => ({
  id,
  escola: 'A' as const,
  titulo,
  descricao: `Descrição de ${titulo}.`,
});
const BASE = [d('a', 'Alfa'), d('b', 'Beta'), d('c', 'Gama')];

const montar = (disciplinas = BASE, props = {}) =>
  render(
    <MemoryRouter>
      <RadialSubjectNavigator itens={adaptar(disciplinas)} {...props} />
    </MemoryRouter>,
  );

const titulo = () => screen.getByRole('heading', { level: 2 }).textContent;

describe('RadialSubjectNavigator', () => {
  beforeEach(() => sessionStorage.clear());

  it('mostra a primeira matéria e o CTA aponta para a rota real', () => {
    montar();
    expect(titulo()).toBe('Alfa');
    expect(screen.getByRole('link', { name: /Acessar matéria: Alfa/ }).getAttribute('href')).toBe(
      '/trilha/a',
    );
    expect(screen.getByRole('link', { name: 'Abrir catálogo completo' })).toBeTruthy();
  });

  it('gira sem fim nos dois sentidos, mantendo título, link e anúncio em sincronia', async () => {
    const u = userEvent.setup();
    montar();
    const proxima = screen.getByRole('button', { name: 'Próxima matéria' });
    const anterior = screen.getByRole('button', { name: 'Matéria anterior' });
    const vistos: string[] = [];
    for (let i = 0; i < 4; i++) {
      await u.click(proxima);
      vistos.push(titulo() ?? '');
    }
    expect(vistos).toEqual(['Beta', 'Gama', 'Alfa', 'Beta']);
    expect(screen.getByRole('status').textContent).toBe('Matéria 2 de 3: Beta');
    await u.click(anterior);
    await u.click(anterior);
    expect(titulo()).toBe('Gama'); // Beta → Alfa → Gama: voltou além da primeira
    expect(screen.getByRole('link', { name: /Acessar matéria: Gama/ }).getAttribute('href')).toBe(
      '/trilha/c',
    );
  });

  it('teclado: setas giram o seletor', async () => {
    const u = userEvent.setup();
    montar();
    screen.getByRole('button', { name: 'Próxima matéria' }).focus();
    await u.keyboard('{ArrowRight}');
    expect(titulo()).toBe('Beta');
    await u.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(titulo()).toBe('Gama');
  });

  it('lembra a seleção na sessão e a restaura ao voltar', async () => {
    const u = userEvent.setup();
    const { unmount } = montar();
    await u.click(screen.getByRole('button', { name: 'Próxima matéria' }));
    unmount();
    montar();
    expect(titulo()).toBe('Beta');
  });

  it('uma única matéria: sem navegação ativa; catálogo vazio: aviso', () => {
    const { unmount } = montar([d('a', 'Alfa')]);
    expect(
      (screen.getByRole('button', { name: 'Próxima matéria' }) as HTMLButtonElement).disabled,
    ).toBe(true);
    unmount();
    montar([]);
    expect(screen.getByText('Nenhuma matéria disponível ainda.')).toBeTruthy();
  });

  it('matéria nova no catálogo entra na sequência; a ativa é preservada pelo id', async () => {
    const u = userEvent.setup();
    const { rerender } = montar();
    await u.click(screen.getByRole('button', { name: 'Próxima matéria' }));
    expect(titulo()).toBe('Beta');
    const novas = [d('z', 'Zeta (fixture)'), ...BASE, d('y', 'Ípsilon (fixture)')];
    await act(async () => {
      rerender(
        <MemoryRouter>
          <RadialSubjectNavigator itens={adaptar(novas)} />
        </MemoryRouter>,
      );
    });
    expect(titulo()).toBe('Beta');
    expect(screen.getByText(/02 \/ 05|03 \/ 05/)).toBeTruthy();
    const vistos: string[] = [];
    for (let i = 0; i < 5; i++) {
      await u.click(screen.getByRole('button', { name: 'Próxima matéria' }));
      vistos.push(titulo() ?? '');
    }
    expect(vistos).toContain('Zeta (fixture)');
    expect(vistos).toContain('Ípsilon (fixture)');
  });

  it('funciona com 100 matérias e a geometria da roda não muda', async () => {
    const muitos = Array.from({ length: 100 }, (_, i) => d(`m${i}`, `Matéria ${i}`));
    const { container } = montar(muitos);
    expect(container.querySelectorAll('[data-slot]')).toHaveLength(12);
    await userEvent.setup().click(screen.getByRole('button', { name: 'Matéria anterior' }));
    expect(titulo()).toBe('Matéria 99');
    expect(container.querySelectorAll('[data-slot]')).toHaveLength(12);
  });
});
