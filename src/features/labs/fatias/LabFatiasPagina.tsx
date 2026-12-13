import { LabFatias } from './LabFatias';

export default function LabFatiasPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Python</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Fatiamento de listas</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Escolha início, fim e passo e veja quais posições da lista entram na fatia.
        </p>
      </div>
      <LabFatias />
    </div>
  );
}
