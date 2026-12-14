import { LabRag } from './LabRag';

export default function LabRagPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · IA</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Recuperar trechos (RAG)</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Faça uma pergunta a uma base de conhecimento fictícia, escolha quantos trechos (k) vão
          para o prompt e veja quando o trecho certo fica de fora.
        </p>
      </div>
      <LabRag />
    </div>
  );
}
