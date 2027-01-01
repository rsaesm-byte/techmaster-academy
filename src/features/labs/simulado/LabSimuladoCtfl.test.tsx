import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { LabSimuladoCtfl } from './LabSimuladoCtfl';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

function montar() {
  return render(
    <MemoryRouter>
      <LabSimuladoCtfl />
    </MemoryRouter>,
  );
}

it('mostra as regras e inicia a prova com 40 questões e relógio', () => {
  montar();
  expect(screen.getByText(/não é oficial/i)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Iniciar prova' }));
  expect(screen.getByText(/Questão 1 de 40/)).toBeTruthy();
  expect(screen.getByRole('timer').textContent).toBe('60:00');
  expect(screen.getAllByRole('radio')).toHaveLength(4);
});

it('o tempo corre e, ao zerar, a prova termina sozinha', () => {
  montar();
  fireEvent.click(screen.getByRole('button', { name: 'Iniciar prova' }));
  act(() => {
    vi.advanceTimersByTime(60_000);
  });
  expect(screen.getByRole('timer').textContent).toBe('59:00');
  act(() => {
    vi.advanceTimersByTime(60 * 60 * 1000);
  });
  expect(screen.getByText(/Não atingiu a nota de aprovação/)).toBeTruthy();
  expect(screen.getByText(/0 de 40/)).toBeTruthy();
});

it('responde, navega, pede confirmação e mostra o resultado por capítulo', () => {
  montar();
  fireEvent.click(screen.getByRole('button', { name: 'Iniciar prova' }));
  fireEvent.click(screen.getAllByRole('radio')[0]!);
  expect(screen.getByText('Respondidas: 1 de 40')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Próxima' }));
  expect(screen.getByText(/Questão 2 de 40/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Finalizar prova' }));
  expect(screen.getByText(/Faltam 39 questões sem resposta/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Sim, finalizar' }));
  expect(screen.getByRole('table')).toBeTruthy();
  expect(screen.getAllByRole('link', { name: 'Rever a aula' })).toHaveLength(40);
});
