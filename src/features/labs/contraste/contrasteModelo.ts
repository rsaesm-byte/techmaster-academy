/** Contraste de cores segundo a WCAG 2.x (luminância relativa e razão de contraste). */

export function lerHex(texto: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(texto.trim());
  if (!m) return null;
  let h = m[1] as string;
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export function normalizarHex(texto: string): string | null {
  const rgb = lerHex(texto);
  return rgb ? '#' + rgb.map((c) => c.toString(16).padStart(2, '0')).join('') : null;
}

function canal(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function luminancia(rgb: [number, number, number]): number {
  return 0.2126 * canal(rgb[0]) + 0.7152 * canal(rgb[1]) + 0.0722 * canal(rgb[2]);
}

export function contraste(a: string, b: string): number | null {
  const ca = lerHex(a);
  const cb = lerHex(b);
  if (!ca || !cb) return null;
  const la = luminancia(ca);
  const lb = luminancia(cb);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export interface Niveis {
  aaNormal: boolean;
  aaGrande: boolean;
  aaaNormal: boolean;
  aaaGrande: boolean;
  componente: boolean;
}

export function niveis(razao: number): Niveis {
  return {
    aaNormal: razao >= 4.5,
    aaGrande: razao >= 3,
    aaaNormal: razao >= 7,
    aaaGrande: razao >= 4.5,
    componente: razao >= 3,
  };
}

export const FUNDO_DESAFIO = '#f4b400';
export const TEXTO_INICIAL = '#ffffff';
export const META_CONTRASTE = `O fundo é ${FUNDO_DESAFIO} (um amarelo forte). Encontre uma cor de texto que atinja o nível AAA para texto normal (razão 7:1 ou mais), mas que não seja o preto puro (#000000).`;
export const DICAS_CONTRASTE = [
  'Conceito: o contraste compara a luminância (brilho percebido) das duas cores, não o matiz.',
  'Direção: como o fundo é claro, o texto precisa ser bem escuro. Mas não precisa ser preto puro.',
  'Valor de partida: tente um marrom ou azul muito escuro, como #3b2f00 ou #1a1a40.',
];

export function avaliarDesafioContraste(texto: string): { ok: boolean; feedback: string } {
  const hex = normalizarHex(texto);
  if (!hex) return { ok: false, feedback: 'Digite uma cor em hexadecimal, como #3b2f00.' };
  if (hex === '#000000')
    return {
      ok: false,
      feedback: 'O preto puro não vale: procure um escuro que não seja #000000.',
    };
  const r = contraste(hex, FUNDO_DESAFIO) ?? 0;
  const txt = `${r.toFixed(2).replace('.', ',')}:1`;
  if (r < 7)
    return {
      ok: false,
      feedback: `${hex} dá ${txt}. Para AAA normal é preciso 7:1 ou mais: escureça mais.`,
    };
  return {
    ok: true,
    feedback: `${hex} dá ${txt}: atinge o AAA sem usar o preto puro. Texto legível para muito mais gente.`,
  };
}
