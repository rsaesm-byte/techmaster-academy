import { LabCaminho } from './LabCaminho';

export default function LabCaminhoPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Gestão de Projetos</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Caminho crítico</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Mude a duração das tarefas e veja o prazo total, as folgas e o caminho crítico reagirem.
        </p>
      </div>
      <LabCaminho />
    </div>
  );
}
