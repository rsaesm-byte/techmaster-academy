import { LabHttp } from './LabHttp';

export default function LabHttpPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">HTTP: pedido e resposta</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Monte uma requisição, veja o servidor decidir e entenda o que cada código de status quer
          dizer.
        </p>
      </div>
      <LabHttp />
    </div>
  );
}
