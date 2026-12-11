import { LabPonteiros } from './LabPonteiros';

export default function LabHeapPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · C++</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Memória dinâmica: new e delete</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Aloque memória no heap, libere com delete e veja o que dá errado quando você esquece,
          repete ou usa depois de liberar.
        </p>
      </div>
      <LabPonteiros variante="heap" />
    </div>
  );
}
