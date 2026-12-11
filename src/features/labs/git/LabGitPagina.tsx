import { LabGit } from './LabGit';

export default function LabGitPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Git: commits e ramos</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Crie arquivos, commite, abra ramos e junte tudo com merge vendo o grafo do histórico.
        </p>
      </div>
      <LabGit />
    </div>
  );
}
