import { LabRegressao } from './LabRegressao';

export default function LabRegressaoPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Machine Learning</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Treinar uma reta</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Dê passos de gradiente descendente sobre pontos fictícios, compare com a reta exata e
          descubra como a taxa de aprendizagem faz o treino convergir ou explodir.
        </p>
      </div>
      <LabRegressao />
    </div>
  );
}
