/** Chunking por palavras, com sobreposição, sobre um texto fictício. */
export const TEXTO =
  'O acesso à rede visitante vale por um dia. Para pedir acesso, abra um chamado no Service Desk e informe o nome do visitante. O chamado é atendido em até duas horas.';

/** Trecho que precisa chegar inteiro em algum pedaço para a resposta ser possível. */
export const FATO = 'abra um chamado no Service Desk e informe o nome do visitante';

export const TAMANHOS = [6, 10, 14, 30] as const;
export const SOBREPOSICOES = [0, 2, 4, 6] as const;

export function dividir(texto: string, tamanho: number, sobreposicao: number): string[] {
  const p = texto.split(/\s+/).filter(Boolean);
  const passo = Math.max(1, tamanho - sobreposicao);
  const saida: string[] = [];
  for (let i = 0; i < p.length; i += passo) {
    saida.push(p.slice(i, i + tamanho).join(' '));
    if (i + tamanho >= p.length) break;
  }
  return saida;
}

export function fatoInteiro(pedacos: readonly string[]): boolean {
  return pedacos.some((c) => c.includes(FATO));
}

export type Alvo = 'inteiro' | 'cortado';

export const META_CHUNKING =
  'Guarde duas situações: uma em que o fato chega inteiro em algum pedaço e outra em que a divisão corta o fato ao meio.';

export const DICAS_CHUNKING = [
  'Conceito: o RAG só enxerga um pedaço por vez; se o fato for cortado entre dois pedaços, nenhum deles responde sozinho.',
  'Direção: pedaços maiores ou uma sobreposição maior ajudam o fato a caber inteiro em um pedaço.',
  'Valores de partida: tamanho 6 sem sobreposição corta o fato; tamanho 14 com sobreposição 2 o mantém inteiro.',
];

export function avaliarChunking(
  alvo: Alvo,
  tamanho: number,
  sobreposicao: number,
): { ok: boolean; feedback: string } {
  const inteiro = fatoInteiro(dividir(TEXTO, tamanho, sobreposicao));
  if (alvo === 'inteiro') {
    return inteiro
      ? { ok: true, feedback: 'O fato cabe inteiro em um pedaço. Guardado.' }
      : { ok: false, feedback: 'O fato ainda está cortado. Aumente o tamanho ou a sobreposição.' };
  }
  return inteiro
    ? { ok: false, feedback: 'O fato ainda cabe inteiro. Diminua o tamanho ou a sobreposição.' }
    : { ok: true, feedback: 'O fato foi cortado: nenhum pedaço responde sozinho. Guardado.' };
}
