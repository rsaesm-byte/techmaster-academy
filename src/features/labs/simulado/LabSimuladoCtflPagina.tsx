import { LabSimuladoCtfl } from './LabSimuladoCtfl';

export default function LabSimuladoCtflPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Simulado · Testes de software</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Simulado CTFL 4.0</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Uma prova de treino no formato do exame: 40 questões, 60 minutos e 65% para passar.
        </p>
      </div>
      <LabSimuladoCtfl />
    </div>
  );
}
