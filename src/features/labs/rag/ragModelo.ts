/** Recuperação lexical (palavras em comum) sobre uma base de conhecimento fictícia. */
export const DOCS: readonly string[] = [
  'A senha deve ter 12 caracteres e ser trocada a cada 90 dias.',
  'O suporte de TI atende chamados de segunda a sexta, das 8h às 18h.',
  'Para pedir acesso à rede visitante, abra um chamado no Service Desk.',
  'O backup dos servidores roda todas as noites e fica guardado por 30 dias.',
  'A VPN exige autenticação em dois fatores para acessar a rede interna.',
  'Chamados urgentes de rede devem ser abertos pelo ramal do suporte.',
];

export interface Pergunta {
  texto: string;
  /** Índice do trecho que realmente responde. */
  certo: number;
}

export const PERGUNTAS: readonly Pergunta[] = [
  { texto: 'Como pedir acesso à rede visitante?', certo: 2 },
  { texto: 'Quanto tempo o backup fica guardado?', certo: 3 },
  { texto: 'O que fazer em caso de problema urgente na rede?', certo: 5 },
];

export const KS = [1, 2, 3, 4] as const;

const palavras = (t: string): Set<string> =>
  new Set(t.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);

/** Nota = quantas palavras distintas da pergunta aparecem no trecho. */
export function notas(pergunta: string): number[] {
  const q = palavras(pergunta);
  return DOCS.map((d) => {
    const p = palavras(d);
    let n = 0;
    for (const w of q) if (p.has(w)) n++;
    return n;
  });
}

/** Índices dos k trechos de maior nota (empate: o primeiro vence), ignorando nota zero. */
export function recuperar(pergunta: string, k: number): number[] {
  return notas(pergunta)
    .map((n, i) => ({ n, i }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n || a.i - b.i)
    .slice(0, k)
    .map((x) => x.i);
}

export function montarPrompt(pergunta: string, indices: readonly number[]): string {
  if (indices.length === 0) return 'Sem contexto suficiente. Responda que não sabe.';
  const ctx = indices.map((d, n) => `[${n + 1}] ${DOCS[d] ?? ''}`);
  return [
    'Responda usando apenas o contexto e cite as fontes.',
    '',
    'Contexto:',
    ...ctx,
    '',
    `Pergunta: ${pergunta}`,
  ].join('\n');
}

export type Alvo = 'acertou' | 'perdeu';

export const META_RAG =
  'Guarde duas situações: uma em que o trecho certo foi recuperado e outra em que um k pequeno demais deixou o trecho certo de fora (e o modelo ficaria sem a informação).';

export const DICAS_RAG = [
  'Conceito: o RAG só entrega ao modelo os k trechos de maior nota; o que ficar fora não chega ao prompt.',
  'Direção: as notas contam palavras em comum, então palavras comuns como "de" e "na" podem favorecer o trecho errado.',
  'Valores de partida: na pergunta sobre problema urgente na rede, k = 3 traz o trecho certo; k = 1 ou 2 deixa-o de fora.',
];

export function avaliarRag(
  alvo: Alvo,
  pergunta: Pergunta,
  k: number,
): { ok: boolean; feedback: string } {
  const dentro = recuperar(pergunta.texto, k).includes(pergunta.certo);
  if (alvo === 'acertou') {
    return dentro
      ? { ok: true, feedback: 'O trecho certo está no contexto. Guardado.' }
      : {
          ok: false,
          feedback: 'O trecho certo ainda ficou de fora. Aumente o k ou mude a pergunta.',
        };
  }
  return dentro
    ? { ok: false, feedback: 'O trecho certo foi recuperado. Diminua o k para ele ficar de fora.' }
    : {
        ok: true,
        feedback: 'O trecho certo ficou de fora: o modelo não teria a informação. Guardado.',
      };
}
