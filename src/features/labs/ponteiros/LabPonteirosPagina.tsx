import { LabPonteiros } from './LabPonteiros';

export default function LabPonteirosPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · C++</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Ponteiros em C++</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Veja variáveis em endereços de memória, ponteiros guardando esses endereços e o que
          acontece com nullptr.
        </p>
      </div>
      <LabPonteiros />
    </div>
  );
}
