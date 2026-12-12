import { LabTemperatura } from './LabTemperatura';

export default function LabTemperaturaPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Inteligência Artificial</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">
          Como o modelo escolhe a próxima palavra
        </h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Mexa na temperatura e no top-k e veja a distribuição de probabilidades mudar. Depois
          sorteie 100 vezes e compare com a sua previsão.
        </p>
      </div>
      <LabTemperatura />
    </div>
  );
}
