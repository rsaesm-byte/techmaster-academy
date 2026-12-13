/** Uma venda com sistemas integrados (ERP) ou com planilhas separadas. */
export const ESTOQUE_INICIAL = 50;
export const ESTOQUE_MINIMO = 10;
export const PRECO = 40;

export interface Resultado {
  recusada: boolean;
  estoqueReal: number;
  estoqueSistema: number;
  receber: number;
  alerta: boolean;
  divergencia: number;
}

export function limitarQtd(n: number): number {
  return Number.isFinite(n) ? Math.min(80, Math.max(0, Math.round(n))) : 0;
}

export function simular(qtd: number, integrado: boolean): Resultado {
  const q = limitarQtd(qtd);
  if (integrado) {
    const recusada = q > ESTOQUE_INICIAL;
    const real = recusada ? ESTOQUE_INICIAL : ESTOQUE_INICIAL - q;
    return {
      recusada,
      estoqueReal: real,
      estoqueSistema: real,
      receber: recusada ? 0 : q * PRECO,
      alerta: real <= ESTOQUE_MINIMO,
      divergencia: 0,
    };
  }
  const real = ESTOQUE_INICIAL - q;
  return {
    recusada: false,
    estoqueReal: real,
    estoqueSistema: ESTOQUE_INICIAL,
    receber: q * PRECO,
    alerta: false,
    divergencia: ESTOQUE_INICIAL - real,
  };
}

export type Alvo = 'reposicao' | 'recusa' | 'divergencia';

export const META_INTEGRACAO = `O estoque começa com ${ESTOQUE_INICIAL} unidades e o mínimo é ${ESTOQUE_MINIMO}. Guarde três situações: com ERP integrado, uma venda que dispara o alerta de reposição; com ERP integrado, uma venda recusada por falta de estoque; e com planilhas separadas, uma divergência de 20 unidades ou mais entre o estoque do sistema e o real. Cada uma só vale uma vez.`;

export const DICAS_INTEGRACAO = [
  'Conceito: no ERP a venda baixa o estoque e gera o contas a receber no mesmo ato; nas planilhas separadas cada setor atualiza o seu.',
  'Direção: o alerta dispara quando o estoque final fica igual ou abaixo do mínimo; a recusa, quando a venda pede mais do que existe.',
  'Valores de partida: 45 unidades integradas deixam 5 (alerta); 60 integradas são recusadas; 30 em planilhas separadas dão divergência de 30.',
];

export function avaliarIntegracao(
  alvo: Alvo,
  qtd: number,
  integrado: boolean,
): { ok: boolean; feedback: string } {
  const r = simular(qtd, integrado);
  const resumo = `Estoque real ${r.estoqueReal}, estoque no sistema ${r.estoqueSistema}${r.recusada ? ', venda recusada' : ''}`;
  const ok =
    alvo === 'reposicao'
      ? integrado && !r.recusada && r.alerta
      : alvo === 'recusa'
        ? integrado && r.recusada
        : !integrado && r.divergencia >= 20;
  return ok
    ? { ok: true, feedback: `${resumo}. Guardado.` }
    : { ok: false, feedback: `${resumo}: ainda não atende.` };
}
