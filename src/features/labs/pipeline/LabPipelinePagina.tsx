import { LabPipeline } from './LabPipeline';

export default function LabPipelinePagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Dados</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Carga de dados e upsert</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Rode a carga de um lote fictício mais de uma vez e veja o que muda no destino com e sem
          upsert por id.
        </p>
      </div>
      <LabPipeline />
    </div>
  );
}
