import { LabCosseno } from './LabCosseno';

export default function LabCossenoPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Matemática para IA</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Vetores e cosseno</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Gire e estique duas setas e veja o produto escalar e o cosseno. Descubra que o cosseno só
          depende do ângulo entre elas.
        </p>
      </div>
      <LabCosseno />
    </div>
  );
}
