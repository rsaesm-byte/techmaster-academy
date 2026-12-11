import { LabInjecao } from './LabInjecao';

export default function LabInjecaoPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Cibersegurança</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Injeção de SQL: ataque e defesa</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Compare uma consulta montada por concatenação com uma parametrizada e descubra por que a
          segunda resiste.
        </p>
      </div>
      <LabInjecao />
    </div>
  );
}
