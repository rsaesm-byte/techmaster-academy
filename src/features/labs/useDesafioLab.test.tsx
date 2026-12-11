import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { RepositorioProvider } from '@/persistence/RepositorioProvider';
import { MemoriaProgressRepository } from '@/persistence/memoria';
import { chaveLab, labsConcluidos, useDesafioLab } from './useDesafioLab';

function Teste() {
  const { concluido, marcar } = useDesafioLab('git');
  return (
    <button type="button" onClick={marcar}>
      {concluido ? 'feito' : 'pendente'}
    </button>
  );
}

describe('useDesafioLab', () => {
  it('grava a conclusão e lembra ao reabrir', async () => {
    const repo = new MemoriaProgressRepository();
    const u = userEvent.setup();
    const a = render(
      <RepositorioProvider repositorio={repo}>
        <Teste />
      </RepositorioProvider>,
    );
    await u.click(screen.getByRole('button', { name: 'pendente' }));
    expect(screen.getByRole('button', { name: 'feito' })).toBeInTheDocument();
    await u.click(screen.getByRole('button', { name: 'feito' }));
    await waitFor(async () => expect(await repo.listarTentativas(chaveLab('git'))).toHaveLength(1));
    a.unmount();
    render(
      <RepositorioProvider repositorio={repo}>
        <Teste />
      </RepositorioProvider>,
    );
    expect(await screen.findByRole('button', { name: 'feito' })).toBeInTheDocument();
    expect([...(await labsConcluidos(repo, ['git', 'http']))]).toEqual(['git']);
  });
  it('funciona sem repositório (sem salvar)', async () => {
    const u = userEvent.setup();
    render(<Teste />);
    await u.click(screen.getByRole('button', { name: 'pendente' }));
    expect(screen.getByRole('button', { name: 'feito' })).toBeInTheDocument();
  });
});
