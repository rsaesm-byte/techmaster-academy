import { LabEventLoop } from './LabEventLoop';

export default function LabEventLoopPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Event loop do JavaScript</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Veja a pilha, o navegador (Web APIs) e as duas filas decidirem a ordem em que o código
          assíncrono executa.
        </p>
      </div>
      <LabEventLoop />
    </div>
  );
}
