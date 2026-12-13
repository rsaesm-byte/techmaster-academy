import { LabDivisao } from './LabDivisao';

export default function LabDivisaoPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · C#</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Divisão e resto</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Escolha dois inteiros e veja o que `/` e `%` devolvem em C#, inclusive com números
          negativos e divisão por zero.
        </p>
      </div>
      <LabDivisao />
    </div>
  );
}
