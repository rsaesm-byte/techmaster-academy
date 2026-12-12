/**
 * Lab "Como o modelo escolhe a próxima palavra": softmax com temperatura e top-k,
 * com sorteio determinístico (semente) para as amostras serem reproduzíveis.
 * Os números são didáticos e inventados; não vêm de nenhum modelo real.
 */
export interface Candidato {
  token: string;
  /** Pontuação bruta (logit) dada pelo modelo fictício. */
  logit: number;
}

export const FRASE = 'O céu hoje está';

export const CANDIDATOS: Candidato[] = [
  { token: 'azul', logit: 3.0 },
  { token: 'claro', logit: 2.2 },
  { token: 'limpo', logit: 1.0 },
  { token: 'nublado', logit: 0.8 },
  { token: 'estranho', logit: 0.2 },
  { token: 'verde', logit: -1.0 },
];

export const TEMP_MIN = 0.1;
export const TEMP_MAX = 2;

export interface Probabilidade {
  token: string;
  p: number;
  /** Fora do top-k: não pode ser sorteado. */
  cortado: boolean;
}

/** Softmax com temperatura; top-k mantém só as k maiores e renormaliza. */
export function distribuicao(
  candidatos: Candidato[],
  temperatura: number,
  topK: number,
): Probabilidade[] {
  const t = Math.min(TEMP_MAX, Math.max(TEMP_MIN, temperatura));
  const k = Math.min(candidatos.length, Math.max(1, Math.round(topK)));
  const ordem = [...candidatos].sort((a, b) => b.logit - a.logit);
  const maior = ordem[0]?.logit ?? 0;
  const pesos = ordem.map((c, i) => (i < k ? Math.exp((c.logit - maior) / t) : 0));
  const soma = pesos.reduce((s, x) => s + x, 0);
  return ordem.map((c, i) => ({
    token: c.token,
    p: soma === 0 ? 0 : (pesos[i] ?? 0) / soma,
    cortado: i >= k,
  }));
}

/** Gerador pseudoaleatório pequeno (mulberry32): mesma semente, mesma sequência. */
export function gerador(semente: number): () => number {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Sorteia n palavras da distribuição e conta quantas vezes saiu cada uma. */
export function amostrar(
  dist: Probabilidade[],
  n: number,
  semente: number,
): { token: string; vezes: number }[] {
  const rnd = gerador(semente);
  const contagem = new Map(dist.map((d) => [d.token, 0]));
  for (let i = 0; i < n; i++) {
    const r = rnd();
    let acumulado = 0;
    let escolhido = dist.find((d) => d.p > 0)?.token ?? '';
    for (const d of dist) {
      acumulado += d.p;
      if (r < acumulado) {
        escolhido = d.token;
        break;
      }
    }
    contagem.set(escolhido, (contagem.get(escolhido) ?? 0) + 1);
  }
  return dist.map((d) => ({ token: d.token, vezes: contagem.get(d.token) ?? 0 }));
}

export const PREVISIVEL_MIN = 0.9;
export const CRIATIVA_MAX = 0.4;
export const CRIATIVA_TOPK_MIN = 3;

export const META_TEMPERATURA = `Ache duas configurações. Previsível: a palavra "azul" com pelo menos ${PREVISIVEL_MIN * 100}% de chance. Criativa: "azul" com no máximo ${CRIATIVA_MAX * 100}% de chance, mantendo pelo menos ${CRIATIVA_TOPK_MIN} candidatas no top-k.`;

export const DICAS_TEMPERATURA = [
  'Conceito: temperatura baixa afia a distribuição (o favorito domina); alta achata (todos ficam parecidos).',
  'Direção: para o previsível, baixe a temperatura (ou use top-k 1). Para o criativo, suba a temperatura e mantenha o top-k alto.',
  'Valores de partida: tente temperatura 0,3 para o previsível e 2,0 com top-k 6 para o criativo.',
];

export function avaliarConfiguracao(
  tipo: 'previsivel' | 'criativa',
  temperatura: number,
  topK: number,
): { ok: boolean; feedback: string } {
  const dist = distribuicao(CANDIDATOS, temperatura, topK);
  const pAzul = dist.find((d) => d.token === 'azul')?.p ?? 0;
  const pct = `${(pAzul * 100).toFixed(1).replace('.', ',')}%`;
  if (tipo === 'previsivel') {
    return pAzul >= PREVISIVEL_MIN
      ? {
          ok: true,
          feedback: `Previsível salva: "azul" tem ${pct}. Quase sempre sai a mesma palavra.`,
        }
      : {
          ok: false,
          feedback: `"azul" tem só ${pct}; precisa de ${PREVISIVEL_MIN * 100}% ou mais. Afie a distribuição.`,
        };
  }
  if (Math.round(topK) < CRIATIVA_TOPK_MIN)
    return {
      ok: false,
      feedback: `Com top-k ${Math.round(topK)} só restam ${Math.round(topK)} candidata(s). Use top-k ${CRIATIVA_TOPK_MIN} ou mais.`,
    };
  return pAzul <= CRIATIVA_MAX
    ? { ok: true, feedback: `Criativa salva: "azul" tem ${pct}. Outras palavras ganham espaço.` }
    : {
        ok: false,
        feedback: `"azul" ainda tem ${pct}; precisa de ${CRIATIVA_MAX * 100}% ou menos. Achate a distribuição.`,
      };
}
