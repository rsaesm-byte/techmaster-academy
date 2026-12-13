import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BarraProgresso } from './BarraProgresso';

describe('BarraProgresso', () => {
  it('anuncia concluído e dominado em texto, além da cor', () => {
    render(
      <BarraProgresso
        rotulo="Progresso em Python"
        r={{ total: 8, concluidas: 5, dominadas: 2, pctConcluido: 63, pctDominado: 25 }}
      />,
    );
    const barra = screen.getByRole('progressbar', { name: 'Progresso em Python' });
    expect(barra).toHaveAttribute('aria-valuetext', '63% concluído, 25% dominado');
    expect(screen.getByText(/5\/8/)).toBeInTheDocument();
  });
});
