import { embaralhar } from '@/engines/grading/corrigir';
import type { Capitulo, Nivel, QuestaoBanco } from './bancoCtfl';

/** Regras do exame CTFL 4.0 (confira sempre no BSTQB). */
export const TOTAL_QUESTOES = 40;
export const TEMPO_MINUTOS = 60;
export const ACERTOS_MINIMOS = 26; // 65% de 40

export const NOMES_CAPITULOS: Record<Capitulo, string> = {
  1: 'Fundamentos de teste',
  2: 'Testes no ciclo de desenvolvimento',
  3: 'Testes estáticos',
  4: 'Análise e técnicas de teste',
  5: 'Gerenciamento de testes',
  6: 'Ferramentas de teste',
};

export interface OpcaoProva {
  id: string;
  texto: string;
}

export interface QuestaoProva {
  id: string;
  cap: Capitulo;
  k: Nivel;
  aula: string;
  enunciado: string;
  opcoes: OpcaoProva[];
  correta: string;
  explicacao: string;
}

export interface ResumoCapitulo {
  cap: Capitulo;
  nome: string;
  acertos: number;
  total: number;
}

export interface Resultado {
  acertos: number;
  total: number;
  percentual: number;
  aprovado: boolean;
  porCapitulo: ResumoCapitulo[];
}

/** Embaralha a ordem das questões e das alternativas, de forma repetível para uma mesma semente. */
export function montarProva(banco: readonly QuestaoBanco[], semente: string): QuestaoProva[] {
  return embaralhar(banco, semente).map((b) => {
    const textos = embaralhar([b.certa, ...b.erradas], `${semente}:${b.id}`);
    const opcoes = textos.map((texto, i) => ({ id: String.fromCharCode(97 + i), texto }));
    const correta = opcoes.find((o) => o.texto === b.certa)?.id ?? 'a';
    return {
      id: b.id,
      cap: b.cap,
      k: b.k,
      aula: b.aula,
      enunciado: b.enunciado,
      opcoes,
      correta,
      explicacao: b.explicacao,
    };
  });
}

export function corrigirProva(
  prova: readonly QuestaoProva[],
  respostas: Readonly<Record<string, string | undefined>>,
): Resultado {
  const mapa = new Map<Capitulo, ResumoCapitulo>();
  let acertos = 0;
  for (const q of prova) {
    const atual = mapa.get(q.cap) ?? {
      cap: q.cap,
      nome: NOMES_CAPITULOS[q.cap],
      acertos: 0,
      total: 0,
    };
    atual.total += 1;
    if (respostas[q.id] === q.correta) {
      atual.acertos += 1;
      acertos += 1;
    }
    mapa.set(q.cap, atual);
  }
  const total = prova.length;
  return {
    acertos,
    total,
    percentual: total === 0 ? 0 : Math.round((acertos / total) * 100),
    aprovado: acertos >= ACERTOS_MINIMOS,
    porCapitulo: [...mapa.values()].sort((a, b) => a.cap - b.cap),
  };
}

/** "59:07" a partir de segundos restantes. */
export function formatarTempo(segundos: number): string {
  const s = Math.max(0, Math.floor(segundos));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
