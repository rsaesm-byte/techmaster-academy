import { LabPhishing } from './LabPhishing';

export default function LabPhishingPagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · Cibersegurança</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Phishing: caça aos sinais</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Leia e-mails fictícios, marque o que parece suspeito e confira o que um golpe costuma
          deixar escapar.
        </p>
      </div>
      <LabPhishing />
    </div>
  );
}
