/**
 * Versão do app: o build grava um identificador (AAAAMMDD.HHMM) no código e em versao.json.
 * Se o versao.json publicado for diferente do instalado, há versão nova para o aluno.
 */
export const APP_BUILD: string = __APP_BUILD__;

const CHAVE_ADIAR = 'techmaster.atualizacao.adiar';

/** "20261229.1512" vira "29/12 às 15:12". Valores fora do padrão voltam como estão. */
export function formatarVersao(v: string, comAno = false): string {
  const m = /^(\d{4})(\d{2})(\d{2})\.(\d{2})(\d{2})$/.exec(v);
  if (!m) return v || '—';
  return `${m[3]}/${m[2]}${comAno ? `/${m[1]}` : ''} às ${m[4]}:${m[5]}`;
}

/** Pergunta ao servidor qual é a versão publicada. null = não deu para saber. */
export async function versaoPublicada(): Promise<string | null> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;
  try {
    const r = await fetch(`${import.meta.env.BASE_URL}versao.json?t=${Date.now()}`, {
      cache: 'no-store',
    });
    if (!r.ok) return null;
    const j = (await r.json()) as { versao?: unknown };
    return typeof j.versao === 'string' && j.versao ? j.versao : null;
  } catch {
    return null;
  }
}

/** Há versão nova se o servidor informa uma versão diferente da instalada (e não é o modo dev). */
export function haVersaoNova(publicada: string | null, instalada: string = APP_BUILD): boolean {
  return publicada !== null && instalada !== 'dev' && publicada !== instalada;
}

export type Adiamento = '1h' | '4h' | 'amanha';

/** Quando o adiamento termina (timestamp). "amanhã" = 8h do dia seguinte. */
export function fimDoAdiamento(tipo: Adiamento, agora = new Date()): number {
  if (tipo === 'amanha') {
    const d = new Date(agora);
    d.setDate(d.getDate() + 1);
    d.setHours(8, 0, 0, 0);
    return d.getTime();
  }
  return agora.getTime() + (tipo === '1h' ? 1 : 4) * 3_600_000;
}

export function adiarAviso(versao: string, tipo: Adiamento): void {
  try {
    localStorage.setItem(CHAVE_ADIAR, JSON.stringify({ versao, ate: fimDoAdiamento(tipo) }));
  } catch {
    // Sem armazenamento: o aviso volta na próxima checagem, sem problema.
  }
}

/** Esse aviso está adiado? Só vale para a mesma versão: uma versão ainda mais nova avisa de novo. */
export function avisoAdiado(versao: string, agora = Date.now()): boolean {
  try {
    const bruto = localStorage.getItem(CHAVE_ADIAR);
    if (!bruto) return false;
    const a = JSON.parse(bruto) as { versao?: string; ate?: number };
    return a.versao === versao && typeof a.ate === 'number' && a.ate > agora;
  } catch {
    return false;
  }
}
