import { LabRiscos } from './LabRiscos';

export default function LabRiscosPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Governança de TI</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Matriz de riscos</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Escolha probabilidade e impacto, veja o nível do risco e o tratamento sugerido.
        </p>
      </div>
      <LabRiscos />
    </div>
  );
}
