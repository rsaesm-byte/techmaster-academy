/** Um passo narrado de um laboratório (inspirado em lições passo a passo animadas). */
export interface PassoInfo {
  /** Nome curto do passo (aparece na trilha e no botão "Próximo"). */
  titulo: string;
  /** Etiqueta da técnica ou da fase: "Declarar", "Rede", "Pilha"… */
  etiqueta: string;
  /** Narração: o que está acontecendo e por quê. */
  texto: string;
  /** O que mudou em relação ao passo anterior. */
  mudou: string[];
}

export const rotuloCurto = (t: string, max = 22): string =>
  t.length > max ? `${t.slice(0, max - 1)}…` : t;

/** Primeira frase da explicação, para virar título quando o motor não dá um. */
export const primeiraFrase = (t: string, max = 56): string => {
  const f = (t.split(/(?<=[.!?:])\s/)[0] ?? t).replace(/[.:]$/, '');
  return rotuloCurto(f, max);
};
