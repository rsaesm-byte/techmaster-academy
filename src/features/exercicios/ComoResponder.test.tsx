import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Questao } from '@/domain/conteudo';
import { ComoResponder } from '@/features/exercicios/ComoResponder';

const TIPOS: Questao['tipo'][] = [
  'multipla-escolha',
  'prever-saida',
  'ordenacao',
  'associacao',
  'completar-codigo',
  'identificar-erro',
  'programa-portugol',
  'programa-js',
  'consulta-sql',
  'resposta-aberta',
];

describe('ComoResponder', () => {
  it.each(TIPOS)('explica o que fazer e como começar em %s', (tipo) => {
    render(<ComoResponder tipo={tipo} />);
    expect(screen.getByText('O que fazer:')).toBeInTheDocument();
    expect(screen.getByText('Não sei por onde começar')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem', { hidden: true }).length).toBeGreaterThanOrEqual(3);
  });
});
