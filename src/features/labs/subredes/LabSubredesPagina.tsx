import { LabSubredes } from './LabSubredes';

export default function LabSubredesPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Redes</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Sub-redes (CIDR)</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Divida uma rede em partes iguais emprestando bits e veja quantas sub-redes e quantos
          equipamentos cabem em cada uma.
        </p>
      </div>
      <LabSubredes />
    </div>
  );
}
