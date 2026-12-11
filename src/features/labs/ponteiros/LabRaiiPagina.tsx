import { LabPonteiros } from './LabPonteiros';

export default function LabRaiiPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · C++</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">RAII e unique_ptr</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Veja a memória ser liberada sozinha quando o objeto sai do escopo, e compare com o
          ponteiro comum que vaza.
        </p>
      </div>
      <LabPonteiros variante="raii" />
    </div>
  );
}
