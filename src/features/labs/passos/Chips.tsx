/** Chips de resumo da lição (exemplos disponíveis e passos da execução atual). */
export function Chips({ exemplos, passos }: { exemplos: number; passos?: number | undefined }) {
  const itens = [
    exemplos > 0 ? `${exemplos} exemplos` : null,
    passos === undefined ? null : passos > 0 ? `${passos} passos` : 'Execute para ver os passos',
    'Simulação didática',
  ].filter(Boolean);
  return (
    <ul aria-label="Resumo" className="m-0 flex list-none flex-wrap gap-2 p-0">
      {itens.map((t) => (
        <li
          key={t}
          className="rounded-full border border-border bg-surface px-3 py-0.5 text-xs text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
