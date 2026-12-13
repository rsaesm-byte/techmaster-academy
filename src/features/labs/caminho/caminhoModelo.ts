/** Caminho crítico de um cronograma pequeno (dias inteiros, dependências fixas). */
export interface Tarefa {
  id: string;
  nome: string;
  dep: readonly string[];
}

export const TAREFAS: readonly Tarefa[] = [
  { id: 'A', nome: 'Levantar requisitos', dep: [] },
  { id: 'B', nome: 'Desenhar telas', dep: ['A'] },
  { id: 'C', nome: 'Montar o banco de dados', dep: ['A'] },
  { id: 'D', nome: 'Programar o cadastro', dep: ['B', 'C'] },
  { id: 'E', nome: 'Programar os relatórios', dep: ['C'] },
  { id: 'F', nome: 'Testar e publicar', dep: ['D', 'E'] },
];

export const DURACAO_INICIAL: Readonly<Record<string, number>> = {
  A: 3,
  B: 2,
  C: 4,
  D: 2,
  E: 3,
  F: 1,
};

export interface Linha {
  id: string;
  inicio: number;
  fim: number;
  folga: number;
  critica: boolean;
}

export function clampDias(n: number): number {
  return Number.isFinite(n) ? Math.min(9, Math.max(1, Math.round(n))) : 1;
}

export function calcular(dur: Readonly<Record<string, number>>): {
  linhas: Linha[];
  total: number;
} {
  const d = (id: string) => clampDias(dur[id] ?? 1);
  const es: Record<string, number> = {};
  const ef: Record<string, number> = {};
  for (const t of TAREFAS) {
    es[t.id] = Math.max(0, ...t.dep.map((x) => ef[x] ?? 0));
    ef[t.id] = (es[t.id] ?? 0) + d(t.id);
  }
  const total = Math.max(...TAREFAS.map((t) => ef[t.id] ?? 0));
  const lf: Record<string, number> = {};
  for (const t of [...TAREFAS].reverse()) {
    const sucessoras = TAREFAS.filter((s) => s.dep.includes(t.id));
    lf[t.id] =
      sucessoras.length === 0
        ? total
        : Math.min(...sucessoras.map((s) => (lf[s.id] ?? total) - d(s.id)));
  }
  return {
    total,
    linhas: TAREFAS.map((t) => {
      const folga = (lf[t.id] ?? 0) - d(t.id) - (es[t.id] ?? 0);
      return { id: t.id, inicio: es[t.id] ?? 0, fim: ef[t.id] ?? 0, folga, critica: folga === 0 };
    }),
  };
}

export type Alvo = 'reduzir' | 'novo' | 'atraso';

export const META_CAMINHO =
  'Altere as durações (1 a 9 dias) e guarde três situações: prazo total de no máximo 9 dias; a tarefa B (desenhar telas) no caminho crítico; e prazo total de pelo menos 14 dias. Cada uma só vale uma vez.';

export const DICAS_CAMINHO = [
  'Conceito: o caminho crítico é a sequência mais longa; atrasar qualquer tarefa dele atrasa o projeto inteiro.',
  'Direção: encurtar tarefa com folga não reduz o prazo; só encurtar tarefa crítica reduz.',
  'Valores de partida: no início o prazo é 11 dias (A, C, E, F). Para B ficar crítica, deixe A + B + D maior que o resto.',
];

export function avaliarCaminho(
  alvo: Alvo,
  dur: Readonly<Record<string, number>>,
): { ok: boolean; feedback: string } {
  const { linhas, total } = calcular(dur);
  const b = linhas.find((l) => l.id === 'B');
  const ok = alvo === 'reduzir' ? total <= 9 : alvo === 'novo' ? b?.critica === true : total >= 14;
  const txt = `Prazo de ${total} dias; B tem folga de ${b?.folga ?? 0}`;
  return ok
    ? { ok: true, feedback: `${txt}. Guardado.` }
    : { ok: false, feedback: `${txt}: ainda não atende.` };
}
