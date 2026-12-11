import { LabHash } from './LabHash';

export default function LabHashPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Cibersegurança</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Senhas, hash e sal</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Veja o hash mudar por inteiro com um caractere, descubra por que o sal importa e o que ele
          não resolve.
        </p>
      </div>
      <LabHash />
    </div>
  );
}
