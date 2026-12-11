import { LabEstruturas } from './LabEstruturas';

export default function LabEstruturasPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Pilhas e filas</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Coloque e tire itens e veja a diferença entre o último a entrar (pilha) e o primeiro a
          entrar (fila).
        </p>
      </div>
      <LabEstruturas />
    </div>
  );
}
