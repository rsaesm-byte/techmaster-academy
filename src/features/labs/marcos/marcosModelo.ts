/** Progresso ponderado de um projeto: marcos maiores valem mais. */
export interface Marco {
  id: string;
  nome: string;
  peso: number;
}

export const MARCOS: readonly Marco[] = [
  { id: 'estrutura', nome: 'Estrutura mínima que roda', peso: 2 },
  { id: 'cadastro', nome: 'Cadastro de clientes', peso: 4 },
  { id: 'relatorio', nome: 'Relatório mensal', peso: 3 },
  { id: 'tela', nome: 'Tela principal completa', peso: 8 },
  { id: 'testes', nome: 'Testes automáticos', peso: 2 },
  { id: 'publicacao', nome: 'Publicação', peso: 1 },
];

export function progresso(feitos: ReadonlySet<string>, marcos: readonly Marco[] = MARCOS) {
  const total = marcos.reduce((s, m) => s + m.peso, 0);
  const pronto = marcos.filter((m) => feitos.has(m.id)).reduce((s, m) => s + m.peso, 0);
  const contados = marcos.filter((m) => feitos.has(m.id)).length;
  return {
    total,
    pronto,
    contados,
    percentual: total === 0 ? 0 : Math.round((pronto / total) * 100),
    simples: marcos.length === 0 ? 0 : Math.round((contados / marcos.length) * 100),
  };
}

export type Alvo = 'metade' | 'poucos' | 'tudo';

export const META_MARCOS =
  'Marque marcos e guarde três situações: exatamente 50% de progresso ponderado; pelo menos 60% com no máximo 2 marcos feitos; e 100%. Cada uma só vale uma vez.';

export const DICAS_MARCOS = [
  'Conceito: progresso ponderado = soma dos pesos feitos ÷ soma de todos os pesos.',
  'Direção: para chegar a 60% com poucos marcos, escolha os de maior peso.',
  'Valores de partida: Tela (8) + Estrutura (2) dão 10 de 20 (50%); Tela (8) + Cadastro (4) dão 12 de 20 (60%).',
];

export function avaliarMarcos(
  alvo: Alvo,
  feitos: ReadonlySet<string>,
): { ok: boolean; feedback: string } {
  const p = progresso(feitos);
  const txt = `${p.percentual}% ponderado com ${p.contados} marco(s) (contando tarefas seria ${p.simples}%)`;
  const ok =
    alvo === 'metade'
      ? p.pronto * 2 === p.total
      : alvo === 'poucos'
        ? p.contados >= 1 && p.contados <= 2 && p.pronto * 100 >= p.total * 60
        : p.pronto === p.total;
  return ok
    ? { ok: true, feedback: `${txt}. Guardado.` }
    : { ok: false, feedback: `${txt}: ainda não atende a esta situação.` };
}
