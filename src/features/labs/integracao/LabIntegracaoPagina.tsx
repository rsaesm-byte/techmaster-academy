import { LabIntegracao } from './LabIntegracao';

export default function LabIntegracaoPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Sistemas de Informação</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">ERP integrado contra planilhas</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Registre uma venda e compare o que acontece com o estoque quando os setores usam um
          sistema integrado e quando cada um usa a sua planilha.
        </p>
      </div>
      <LabIntegracao />
    </div>
  );
}
