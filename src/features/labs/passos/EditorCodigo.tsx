import { useRef, useState } from 'react';

const ALTURA_LINHA = 24; // px: precisa ser igual ao leading do textarea
const RECUO = 12; // px: padding vertical (p-3)

interface Props {
  id: string;
  value: string;
  onChange: (valor: string) => void;
  rows: number;
  /** Linha (a partir de 1) destacada atrás do texto; 0 ou ausente = nenhuma. */
  linha?: number | undefined;
}

/** Textarea com uma faixa de destaque na linha que o passo a passo está mostrando. */
export function EditorCodigo({ id, value, onChange, rows, linha }: Props) {
  const [rolagem, setRolagem] = useState(0);
  const ref = useRef<HTMLTextAreaElement>(null);
  const top = RECUO + ((linha ?? 0) - 1) * ALTURA_LINHA - rolagem;
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-bg">
      {linha && linha > 0 ? (
        <div
          aria-hidden="true"
          data-testid="linha-destacada"
          className="pointer-events-none absolute inset-x-0 bg-accent-soft"
          style={{ top, height: ALTURA_LINHA }}
        />
      ) : null}
      <textarea
        ref={ref}
        id={id}
        spellCheck={false}
        rows={rows}
        maxLength={2000}
        wrap="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onScroll={(e) => setRolagem(e.currentTarget.scrollTop)}
        style={{ lineHeight: `${ALTURA_LINHA}px` }}
        className="relative block w-full resize-y overflow-auto bg-transparent px-3 py-3 font-mono text-sm"
      />
    </div>
  );
}
