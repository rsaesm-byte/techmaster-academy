import { useDesafioLab } from '@/features/labs/useDesafioLab';
import { SIM_APP_BANCO } from '../content/appBanco';
import { PlayerSimulacao } from './PlayerSimulacao';

export default function LabAppBancoPagina() {
  const { concluido, marcar } = useDesafioLab('appbanco');
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Banco de dados</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">
          Da tela ao banco: SQL passo a passo
        </h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Siga uma consulta da tela até o banco e veja o JOIN, o WHERE e o GROUP BY transformarem as
          tabelas. Acerte todas as previsões para concluir o desafio.{' '}
          {concluido && <strong className="text-success">✓ desafio concluído</strong>}
        </p>
      </div>
      <PlayerSimulacao sim={SIM_APP_BANCO} aoAcertarTodas={marcar} />
    </div>
  );
}
