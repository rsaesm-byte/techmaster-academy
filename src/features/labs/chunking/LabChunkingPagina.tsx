import { LabChunking } from './LabChunking';

export default function LabChunkingPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · IA</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Dividir o texto (chunking)</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Escolha o tamanho do pedaço e a sobreposição e veja quando a divisão corta um fato ao
          meio.
        </p>
      </div>
      <LabChunking />
    </div>
  );
}
