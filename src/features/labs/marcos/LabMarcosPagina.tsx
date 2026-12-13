import { LabMarcos } from './LabMarcos';

export default function LabMarcosPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Projeto Integrador</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Progresso ponderado</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Marque os marcos entregues e compare o progresso ponderado com a simples contagem de
          tarefas.
        </p>
      </div>
      <LabMarcos />
    </div>
  );
}
