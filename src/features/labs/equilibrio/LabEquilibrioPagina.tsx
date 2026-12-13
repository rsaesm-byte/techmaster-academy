import { LabEquilibrio } from './LabEquilibrio';

export default function LabEquilibrioPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Empreendedorismo e Carreira</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Ponto de equilíbrio</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Mude preço e custos e veja quantas unidades é preciso vender para o negócio parar de dar
          prejuízo.
        </p>
      </div>
      <LabEquilibrio />
    </div>
  );
}
