import { LabOutliers } from './LabOutliers';

export default function LabOutliersPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Análise de Dados</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Média, mediana e outliers</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Edite a lista de valores e veja média, mediana, quartis e os atípicos mudarem.
        </p>
      </div>
      <LabOutliers />
    </div>
  );
}
