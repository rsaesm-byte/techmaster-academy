import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { LabJava } from './LabJava';

describe('LabJava (variáveis e memória)', () => {
  it('sem WebGL mostra o 2D e avisa que não é uma JVM', () => {
    render(<LabJava labId="variaveis" />);
    expect(screen.getByText(/não é uma JVM/)).toBeInTheDocument();
    expect(screen.getByText(/WebGL indisponível/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ver em 3D' })).toBeDisabled();
  });

  it('avança passo a passo, volta e compara com a previsão', async () => {
    const u = userEvent.setup();
    render(<LabJava labId="variaveis" />);
    await u.type(screen.getByRole('textbox', { name: /Previsão/ }), '26');
    const prox = screen.getByRole('button', { name: 'Próximo passo' });
    expect(screen.getByRole('button', { name: 'Voltar um passo' })).toBeDisabled();
    await u.click(prox);
    expect(screen.getByText(/Cria o compartimento "idade"/)).toBeInTheDocument();
    await u.click(prox);
    await u.click(prox);
    expect(prox).toBeDisabled();
    expect(screen.getByText(/Você previu/)).toHaveTextContent('Sua previsão estava certa');
    await u.click(screen.getByRole('button', { name: 'Voltar um passo' }));
    expect(screen.getByText(/Passo 2 de 3/)).toBeInTheDocument();
    await u.click(screen.getByRole('button', { name: 'Reiniciar' }));
    expect(screen.getByText(/Passo 0/)).toBeInTheDocument();
  });

  it('mostra erro com linha e permite tentar de novo', async () => {
    const u = userEvent.setup();
    render(<LabJava labId="variaveis" />);
    const ed = screen.getByRole('textbox', { name: /Código/ });
    await u.clear(ed);
    await u.type(ed, 'int x = 1;{Enter}y = 2;');
    await u.click(screen.getByRole('button', { name: 'Executar tudo' }));
    expect(screen.getByRole('alert')).toHaveTextContent('linha 2');
    expect(screen.getByRole('alert')).toHaveTextContent('Erro de lógica');
  });

  it('desafio: recusa a resposta inicial, libera dicas em ordem e aceita idade 30', async () => {
    const u = userEvent.setup();
    render(<LabJava labId="variaveis" />);
    await u.click(screen.getByRole('button', { name: 'Verificar desafio' }));
    expect(screen.getByText(/mostrou 26/)).toBeInTheDocument();
    await u.click(screen.getByRole('button', { name: /Pedir dica/ }));
    expect(screen.getByText(/Conceito:/)).toBeInTheDocument();
    expect(screen.queryByText(/Direção:/)).toBeNull();
    const ed = screen.getByRole('textbox', { name: /Código/ });
    await u.clear(ed);
    await u.type(
      ed,
      'int idade = 30;{Enter}int proximaIdade = idade + 1;{Enter}System.out.println(proximaIdade);',
    );
    await u.click(screen.getByRole('button', { name: 'Verificar desafio' }));
    expect(screen.getByText(/Correto/)).toBeInTheDocument();
    expect(screen.getByText(/concluído/)).toBeInTheDocument();
  });
});
