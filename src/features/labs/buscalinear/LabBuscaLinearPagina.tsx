import { LabBuscaLinear } from './LabBuscaLinear';

export default function LabBuscaLinearPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Algoritmos</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Busca linear passo a passo</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Troque o vetor e o alvo, preveja quantas comparações a busca fará e acompanhe cada
          posição, inclusive quando o alvo não existe ou o vetor está vazio.
        </p>
      </div>
      <LabBuscaLinear />
    </div>
  );
}
