import type { Disciplina } from '@/domain/conteudo';
import { ESCOLAS, type Escola } from '@/content/escolas';
import { nivelDe, posicaoNaJornada, rotuloNivel } from '@/content/jornada';
import { CENAS } from './cenas';

/**
 * Contrato de apresentação de uma matéria no seletor radial.
 * É a ÚNICA forma de o seletor enxergar o catálogo: `catalogo.disciplinas → adaptar() → itens`.
 */
export type Motivo =
  | 'circuito'
  | 'codigo'
  | 'web'
  | 'ux'
  | 'camadas'
  | 'dados'
  | 'rede'
  | 'ia'
  | 'seguranca'
  | 'institucional';

export interface SubjectPresentation {
  /** Identificador estável (o id da disciplina). */
  id: string;
  title: string;
  description: string;
  /** Rota real da matéria (hash routing). */
  route: string;
  /** Rótulo pequeno acima do título (ex.: "Escola I · Redes"). */
  eyebrow: string;
  hero: {
    /** Imagem própria (opcional). Sem ela, o fundo é a arte temática gerada. */
    src?: string;
    alt: string;
    poster?: string;
    /** Tema visual do fallback gerado. */
    motivo: Motivo;
    /** Semente do desenho: a mesma matéria sempre gera a mesma arte. */
    semente: string;
  };
  /** Matiz (0–360) usado pela paleta da matéria. */
  matiz: number;
  order?: number;
  enabled?: boolean;
  /** Posição do recorte da imagem, ex.: "70% 50%". */
  focalPoint?: string;
}

/** Direção de arte por escola (dados, não lógica): escola nova sem entrada cai em "institucional". */
export const MOTIVO_POR_ESCOLA: Partial<Record<string, Motivo>> = {
  A: 'circuito',
  B: 'codigo',
  C: 'codigo',
  D: 'web',
  E: 'ux',
  F: 'camadas',
  G: 'camadas',
  H: 'dados',
  I: 'rede',
  J: 'camadas',
  K: 'ia',
  L: 'seguranca',
};

const MAX_DESCRICAO = 170;

function resumir(texto: string): string {
  const limpo = texto.replace(/\s+/g, ' ').trim();
  if (limpo.length <= MAX_DESCRICAO) return limpo;
  const corte = limpo.slice(0, MAX_DESCRICAO);
  return corte.slice(0, corte.lastIndexOf(' ') > 80 ? corte.lastIndexOf(' ') : MAX_DESCRICAO) + '…';
}

/** Converte uma disciplina do catálogo no contrato de apresentação, validando e aplicando fallbacks. */
export function toPresentation(
  d: Pick<Disciplina, 'id' | 'escola' | 'titulo' | 'descricao'>,
  escolas: readonly Escola[] = ESCOLAS,
): SubjectPresentation {
  const escola = escolas.find((e) => e.letra === d.escola);
  const indice = escola ? escolas.indexOf(escola) : 0;
  const title = d.titulo.trim() || d.id;
  const nivel = nivelDe(d.id);
  const ordem = posicaoNaJornada(d.id);
  return {
    id: d.id,
    title,
    description: resumir(d.descricao) || 'Aulas, exercícios e laboratórios desta matéria.',
    route: `/trilha/${d.id}`,
    eyebrow: nivel
      ? `${rotuloNivel(nivel)} · Escola ${escola?.letra ?? ''} · ${escola?.nome ?? ''}`
      : escola
        ? `Escola ${escola.letra} · ${escola.nome}`
        : 'Matéria',
    hero: {
      alt: `Ilustração temática da matéria ${title}`,
      motivo: MOTIVO_POR_ESCOLA[d.escola] ?? 'institucional',
      semente: d.id,
    },
    matiz: CENAS[d.id]?.matiz ?? (indice * 31 + 205) % 360,
    ...(ordem !== undefined ? { order: ordem } : {}),
    enabled: true,
  };
}

const visivel = (p: SubjectPresentation) => p.enabled !== false;

/** Catálogo → lista de apresentação (filtra desativadas, respeita `order`, mantém a ordem do catálogo no empate). */
export function adaptar(
  disciplinas: readonly Pick<Disciplina, 'id' | 'escola' | 'titulo' | 'descricao'>[],
  escolas: readonly Escola[] = ESCOLAS,
): SubjectPresentation[] {
  return disciplinas
    .map((d, i) => ({ p: toPresentation(d, escolas), i }))
    .filter(({ p }) => visivel(p))
    .sort((a, b) => (a.p.order ?? a.i) - (b.p.order ?? b.i) || a.i - b.i)
    .map(({ p }) => p);
}
