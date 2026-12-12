/**
 * Piloto B: busca linear passo a passo, em cima do motor de algoritmos que já existe
 * (`ALGORITMOS.linear`). Aqui só entram a leitura do vetor, os passos narrados e o desafio.
 */
import { ALGORITMOS, type Quadro } from '@/engines/algoritmos/ordenacao';
import type { PassoInfo } from '../passos/tipos';

export const MAX_ELEMENTOS = 10;
export const VETOR_INICIAL = '12, 7, 20, 4';
export const ALVO_INICIAL = '20';
export const CODIGO_INICIAL_BUSCA = `${VETOR_INICIAL}\n${ALVO_INICIAL}`;
export const PSEUDOCODIGO = ALGORITMOS.linear.pseudocodigo;

export type LeituraVetor = { ok: true; vetor: number[] } | { ok: false; erro: string };

/** Lê "12, 7, 20, 4" (vírgulas ou espaços). Texto vazio = vetor vazio, que também é válido. */
export function lerVetor(texto: string): LeituraVetor {
  const partes = texto.split(/[\s,;]+/).filter((p) => p !== '');
  if (partes.length > MAX_ELEMENTOS)
    return { ok: false, erro: `Use no máximo ${MAX_ELEMENTOS} números.` };
  const vetor: number[] = [];
  for (const p of partes) {
    if (!/^-?\d{1,3}$/.test(p))
      return { ok: false, erro: `"${p}" não é um número inteiro de até 3 dígitos.` };
    vetor.push(Number(p));
  }
  return { ok: true, vetor };
}

export function lerAlvo(texto: string): number | null {
  return /^-?\d{1,3}$/.test(texto.trim()) ? Number(texto.trim()) : null;
}

/** Quadros da busca, com um quadro inicial (vetor e alvo ainda sem comparação). */
export function quadrosBusca(vetor: number[], alvo: number): Quadro[] {
  const inicial: Quadro = {
    vetor: [...vetor],
    linha: 0,
    descricao:
      vetor.length === 0
        ? `O vetor está vazio e o alvo é ${alvo}. Não há nada para comparar.`
        : `Vetor com ${vetor.length} números e alvo ${alvo}. A busca linear olha uma posição por vez, da primeira à última.`,
    prontos: [],
    comparacoes: 0,
    trocas: 0,
  };
  return [inicial, ...ALGORITMOS.linear.executar(vetor, alvo)];
}

export const comparacoesDe = (q: Quadro[]): number => (q[q.length - 1] as Quadro).comparacoes;
export const posicaoEncontrada = (q: Quadro[]): number =>
  (q[q.length - 1] as Quadro).encontrado ?? 0;

export function passosBusca(quadros: Quadro[]): PassoInfo[] {
  return quadros.map((q, i) => {
    const antes = quadros[i - 1];
    const mudou: string[] = [];
    if (antes && q.comparacoes !== antes.comparacoes) mudou.push(`comparações: ${q.comparacoes}`);
    if (q.comparando) mudou.push(`olhando a posição ${q.comparando[0]}`);
    if (q.encontrado) mudou.push(`encontrado na posição ${q.encontrado}`);
    const ultimo = i === quadros.length - 1;
    return {
      titulo:
        i === 0
          ? 'Vetor e alvo'
          : q.encontrado
            ? `Achou na posição ${q.encontrado}`
            : ultimo
              ? 'Não encontrou'
              : `Posição ${q.comparando?.[0] ?? i}`,
      etiqueta: i === 0 ? 'Início' : q.encontrado || ultimo ? 'Resultado' : 'Comparar',
      texto: q.descricao,
      mudou,
    };
  });
}

export const PREVISAO_BUSCA = 'Quantas comparações a busca vai fazer?';

export const META_BUSCA =
  'Monte um vetor com pelo menos 5 números e um alvo que seja encontrado só na ÚLTIMA posição: é o pior caso em que a busca acha o valor.';

export const DICAS_BUSCA = [
  'Conceito: a busca linear para assim que acha o alvo; o pior caso em que ele existe é quando está no fim.',
  'Direção: o alvo precisa ser igual ao último número do vetor e diferente de todos os anteriores.',
  'Exemplo parcial: com o vetor 3, 8, 1, 9, 5 o alvo 5 só aparece na posição 5.',
];

export function avaliarDesafioBusca(
  vetor: number[],
  alvo: number,
): { ok: boolean; feedback: string } {
  const q = quadrosBusca(vetor, alvo);
  const achou = posicaoEncontrada(q);
  const n = comparacoesDe(q);
  if (vetor.length < 5)
    return {
      ok: false,
      feedback: `O vetor tem ${vetor.length} número(s); o desafio pede pelo menos 5.`,
    };
  if (!achou)
    return {
      ok: false,
      feedback: `O alvo ${alvo} não está no vetor (foram ${n} comparações). O desafio pede um alvo que exista, só no fim.`,
    };
  if (achou !== vetor.length)
    return {
      ok: false,
      feedback: `O alvo foi achado na posição ${achou} de ${vetor.length}, com ${n} comparações. Ele precisa estar só na última posição.`,
    };
  return {
    ok: true,
    feedback: `Correto: o alvo só aparece na posição ${achou}, então foram ${n} comparações, uma para cada elemento. Esse é o pior caso quando o valor existe, e é por isso que a busca linear cresce junto com o tamanho do vetor.`,
  };
}
