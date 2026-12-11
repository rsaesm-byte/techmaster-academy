import { LabCss } from './LabCss';
import { LABS_CSS, type LabCssDef } from './labsCss';

export default function LabCssPagina({ labId }: { labId: LabCssDef['id'] }) {
  const l = LABS_CSS[labId];
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">{l.titulo}</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">{l.texto}</p>
      </div>
      <LabCss labId={labId} />
    </div>
  );
}
