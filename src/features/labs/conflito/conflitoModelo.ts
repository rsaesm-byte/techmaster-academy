/** Merge de três vias, linha a linha, sobre um arquivo fictício de configuração. */
export const BASE = ['loja = "Café"', 'taxa = 0.10', 'frete = 20', 'moeda = "BRL"'] as const;
export const NOSSA = ['loja = "Café"', 'taxa = 0.12', 'frete = 25', 'moeda = "BRL"'] as const;
export const DELES = ['loja = "Café"', 'taxa = 0.10', 'frete = 30', 'moeda = "USD"'] as const;

export type Escolha = 'nossa' | 'deles' | 'ambas';

export type Trecho =
  | { tipo: 'ok'; linha: string; origem: 'base' | 'nossa' | 'deles' }
  | { tipo: 'conflito'; nossa: string; deles: string };

/** Só um lado mudou: o Git aceita sozinho. Os dois mudaram para valores diferentes: conflito. */
export function mesclar(
  base: readonly string[],
  nossa: readonly string[],
  deles: readonly string[],
): Trecho[] {
  return base.map((b, i): Trecho => {
    const n = nossa[i] ?? b;
    const d = deles[i] ?? b;
    if (n === d) return { tipo: 'ok', linha: n, origem: n === b ? 'base' : 'nossa' };
    if (n === b) return { tipo: 'ok', linha: d, origem: 'deles' };
    if (d === b) return { tipo: 'ok', linha: n, origem: 'nossa' };
    return { tipo: 'conflito', nossa: n, deles: d };
  });
}

/** Arquivo como o Git o deixa no disco, com os marcadores de conflito. */
export function comMarcadores(trechos: readonly Trecho[]): string[] {
  return trechos.flatMap((t) =>
    t.tipo === 'ok' ? [t.linha] : ['<<<<<<< main', t.nossa, '=======', t.deles, '>>>>>>> feature'],
  );
}

export function resolver(
  trechos: readonly Trecho[],
  escolhas: Readonly<Record<number, Escolha>>,
): string[] | null {
  const saida: string[] = [];
  for (const [i, t] of trechos.entries()) {
    if (t.tipo === 'ok') {
      saida.push(t.linha);
      continue;
    }
    const e = escolhas[i];
    if (!e) return null;
    if (e === 'nossa') saida.push(t.nossa);
    else if (e === 'deles') saida.push(t.deles);
    else saida.push(t.nossa, t.deles);
  }
  return saida;
}

export type Alvo = 'nossa' | 'deles';

export const META_CONFLITO =
  'Guarde duas resoluções do mesmo conflito: uma mantendo a versão da sua branch (main) e outra aceitando a da feature. Cada uma só vale uma vez.';

export const DICAS_CONFLITO = [
  'Conceito: só há conflito quando os dois lados mudaram a mesma linha para valores diferentes.',
  'Direção: as linhas que só um lado mudou já foram aceitas sozinhas; resolva apenas o trecho em conflito.',
  'Valores de partida: escolha "Manter a nossa" para a primeira resolução e "Aceitar a deles" para a segunda; "Manter as duas" deixa duas linhas frete e não conta.',
];

export function avaliarConflito(
  alvo: Alvo,
  trechos: readonly Trecho[],
  escolhas: Readonly<Record<number, Escolha>>,
): { ok: boolean; feedback: string } {
  const res = resolver(trechos, escolhas);
  if (!res) return { ok: false, feedback: 'Ainda há conflito sem resolver. Escolha uma opção.' };
  const esperado = alvo === 'nossa' ? NOSSA[2] : DELES[2];
  const ok = res.filter((l) => l.startsWith('frete')).join('|') === esperado;
  return ok
    ? { ok: true, feedback: 'Resolução guardada: sem marcadores e com um só valor de frete.' }
    : {
        ok: false,
        feedback:
          alvo === 'nossa'
            ? 'Essa resolução não mantém a versão da sua branch (frete = 25).'
            : 'Essa resolução não aceita a versão da feature (frete = 30).',
      };
}
