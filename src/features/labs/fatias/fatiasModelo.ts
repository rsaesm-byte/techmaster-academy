/** Fatiamento de listas com a mesma regra do Python: lista[inicio:fim:passo]. */
export const LISTA = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

export interface Fatia {
  indices: number[];
  valores: string[];
  erro: string | null;
}

/** Texto vazio = omitido. Devolve null se não for inteiro. */
export function lerInteiro(texto: string): number | null | 'invalido' {
  const t = texto.trim();
  if (t === '') return null;
  return /^-?\d+$/.test(t) ? Number(t) : 'invalido';
}

export function fatiar(
  lista: readonly string[],
  inicio: number | null,
  fim: number | null,
  passo: number | null,
): Fatia {
  const n = lista.length;
  const p = passo ?? 1;
  if (p === 0) return { indices: [], valores: [], erro: 'O passo não pode ser 0.' };
  const ajustar = (v: number, min: number, max: number) => {
    const x = v < 0 ? v + n : v;
    return Math.min(Math.max(x, min), max);
  };
  let a: number;
  let b: number;
  if (p > 0) {
    a = inicio === null ? 0 : ajustar(inicio, 0, n);
    b = fim === null ? n : ajustar(fim, 0, n);
  } else {
    a = inicio === null ? n - 1 : ajustar(inicio, -1, n - 1);
    b = fim === null ? -1 : ajustar(fim, -1, n - 1);
  }
  const indices: number[] = [];
  for (let i = a; p > 0 ? i < b : i > b; i += p) indices.push(i);
  return { indices, valores: indices.map((i) => lista[i] ?? ''), erro: null };
}

export type Alvo = 'inverter' | 'pares' | 'ultimos';

export const ESPERADO: Record<Alvo, string[]> = {
  inverter: ['F', 'E', 'D', 'C', 'B', 'A'],
  pares: ['A', 'C', 'E'],
  ultimos: ['D', 'E', 'F'],
};

export const META_FATIAS =
  'Na lista A a F, guarde três fatias: a lista invertida (F a A), os itens de posição par (A, C, E) e os três últimos (D, E, F). Cada uma só vale uma vez.';

export const DICAS_FATIAS = [
  'Conceito: lista[inicio:fim:passo] pega de inicio até antes de fim, andando de passo em passo.',
  'Direção: passo negativo anda de trás para frente, e índice negativo conta a partir do fim (-1 é o último).',
  'Valores de partida: [::-1] inverte, [::2] pula de dois em dois e [-3:] pega os três últimos.',
];

export function avaliarFatia(alvo: Alvo, f: Fatia): { ok: boolean; feedback: string } {
  if (f.erro) return { ok: false, feedback: f.erro };
  const ok = f.valores.join(',') === ESPERADO[alvo].join(',');
  return ok
    ? { ok: true, feedback: `Resultado ${f.valores.join(', ')}. Guardado.` }
    : {
        ok: false,
        feedback: `Resultado ${f.valores.length ? f.valores.join(', ') : '(vazio)'}; o esperado é ${ESPERADO[alvo].join(', ')}.`,
      };
}
