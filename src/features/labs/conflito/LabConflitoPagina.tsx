import { LabConflito } from './LabConflito';

export default function LabConflitoPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · GitHub</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Resolver um conflito de merge</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Duas branches mudaram o mesmo arquivo fictício. Veja o que o Git aceita sozinho, o que
          vira conflito com marcadores e escolha como resolver.
        </p>
      </div>
      <LabConflito />
    </div>
  );
}
