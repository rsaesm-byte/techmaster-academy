import { LabContraste } from './LabContraste';

export default function LabContrastePagina() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório · UX/UI e acessibilidade</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">Contraste de cores (WCAG)</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">
          Troque as cores do texto e do fundo e veja a razão de contraste e os níveis AA e AAA em
          tempo real.
        </p>
      </div>
      <LabContraste />
    </div>
  );
}
