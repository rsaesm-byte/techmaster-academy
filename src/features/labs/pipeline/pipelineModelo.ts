/** Carga de um lote fictício num destino, com ou sem upsert por id. */
export interface Registro {
  id: number;
  valor: string;
}

export const LOTE: readonly Registro[] = [
  { id: 1, valor: 'chamado aberto' },
  { id: 2, valor: 'chamado em atendimento' },
  { id: 3, valor: 'chamado resolvido' },
];

export function carregar(
  destino: readonly Registro[],
  lote: readonly Registro[],
  upsert: boolean,
): Registro[] {
  if (!upsert) return [...destino, ...lote];
  const mapa = new Map<number, Registro>(destino.map((r) => [r.id, r]));
  for (const r of lote) mapa.set(r.id, r);
  return [...mapa.values()].sort((a, b) => a.id - b.id);
}

export type Alvo = 'sem-duplicar' | 'duplicou';

export const META_PIPELINE =
  'Guarde duas situações: uma em que rodar a carga mais de uma vez não duplica nada (upsert ligado) e outra em que a repetição duplica os registros (upsert desligado).';

export const DICAS_PIPELINE = [
  'Conceito: pipelines são reexecutados após falhas; uma carga idempotente dá o mesmo resultado se for repetida.',
  'Direção: o upsert reconhece o registro pelo id e atualiza em vez de inserir de novo.',
  'Valores de partida: ligue o upsert e rode a carga duas vezes; depois limpe o destino, desligue o upsert e rode duas vezes.',
];

export function avaliarPipeline(
  alvo: Alvo,
  destino: readonly Registro[],
  execucoes: number,
): { ok: boolean; feedback: string } {
  if (execucoes < 2)
    return {
      ok: false,
      feedback: 'Rode a carga pelo menos duas vezes para ver o efeito da repetição.',
    };
  const duplicou = destino.length > LOTE.length;
  if (alvo === 'sem-duplicar') {
    return !duplicou
      ? {
          ok: true,
          feedback: 'Rodou várias vezes e o destino ficou com os mesmos registros. Guardado.',
        }
      : {
          ok: false,
          feedback: 'O destino tem registros repetidos. Limpe, ligue o upsert e rode de novo.',
        };
  }
  return duplicou
    ? { ok: true, feedback: 'Sem upsert, cada execução repetiu os registros. Guardado.' }
    : {
        ok: false,
        feedback: 'Não houve duplicação. Limpe, desligue o upsert e rode a carga duas vezes.',
      };
}
