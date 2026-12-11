import { LabJava } from './LabJava';

export default function LabMemoria() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Variáveis e memória</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Escreva o código, preveja o resultado e acompanhe cada linha mudando a memória.
        </p>
      </div>
      <LabJava labId="variaveis" />
    </div>
  );
}
