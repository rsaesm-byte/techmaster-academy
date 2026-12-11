import { LabAd } from './LabAd';

export default function LabAdPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Infraestrutura</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Active Directory: OUs e políticas</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Mova máquinas entre OUs e veja as políticas (GPOs) herdadas mudarem, seguindo o processo
          de liberar um computador bloqueado.
        </p>
      </div>
      <LabAd />
    </div>
  );
}
