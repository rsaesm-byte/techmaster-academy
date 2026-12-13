/** Analisador léxico de um subconjunto de Python: devolve tokens com indentação explícita. */
export type TipoToken = 'num' | 'str' | 'fstr' | 'nome' | 'op' | 'nl' | 'indent' | 'dedent' | 'fim';

export interface Token {
  t: TipoToken;
  v: string;
  linha: number;
}

export class ErroSintaxe extends Error {
  constructor(
    mensagem: string,
    public linha: number,
  ) {
    super(`SyntaxError (linha ${linha}): ${mensagem}`);
  }
}

const OPS3 = ['**=', '//=', '...'];
const OPS2 = ['**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '->'];
const OPS1 = '+-*/%<>=()[]{},:.;@~&|^';

const ESCAPES: Record<string, string> = {
  n: '\n',
  t: '\t',
  r: '\r',
  '\\': '\\',
  "'": "'",
  '"': '"',
  '0': '\0',
};

export function tokenizar(entrada: string): Token[] {
  const texto = entrada.replace(/\r\n?/g, '\n');
  const n = texto.length;
  const saida: Token[] = [];
  const indentacoes = [0];
  let i = 0;
  let linha = 1;
  let profundidade = 0;
  let inicioLinha = true;
  const ch = (k: number) => texto.charAt(k);

  while (i < n) {
    if (inicioLinha && profundidade === 0) {
      let col = 0;
      let j = i;
      while (ch(j) === ' ' || ch(j) === '\t') {
        col += ch(j) === '\t' ? 4 : 1;
        j++;
      }
      if (j >= n || ch(j) === '\n' || ch(j) === '#') {
        while (j < n && ch(j) !== '\n') j++;
        i = j + 1;
        linha++;
        continue;
      }
      i = j;
      inicioLinha = false;
      const atual = indentacoes[indentacoes.length - 1] ?? 0;
      if (col > atual) {
        indentacoes.push(col);
        saida.push({ t: 'indent', v: '', linha });
      } else if (col < atual) {
        while ((indentacoes[indentacoes.length - 1] ?? 0) > col) {
          indentacoes.pop();
          saida.push({ t: 'dedent', v: '', linha });
        }
        if ((indentacoes[indentacoes.length - 1] ?? 0) !== col)
          throw new ErroSintaxe('a indentação não bate com nenhum bloco anterior', linha);
      }
    }
    const c = ch(i);
    if (c === '\n') {
      if (profundidade === 0) {
        saida.push({ t: 'nl', v: '', linha });
        inicioLinha = true;
      }
      i++;
      linha++;
      continue;
    }
    if (c === ' ' || c === '\t') {
      i++;
      continue;
    }
    if (c === '#') {
      while (i < n && ch(i) !== '\n') i++;
      continue;
    }
    if (c === '\\' && ch(i + 1) === '\n') {
      i += 2;
      linha++;
      continue;
    }
    // Strings (com prefixos f, r, b, u e aspas triplas)
    const prefixo = /^[fFrRbBuU]{0,2}(?=['"])/.exec(texto.slice(i, i + 3))?.[0] ?? null;
    if (prefixo !== null && (prefixo.length > 0 || c === "'" || c === '"')) {
      const inicio = i + prefixo.length;
      const aspa = ch(inicio);
      const triplo = ch(inicio + 1) === aspa && ch(inicio + 2) === aspa;
      const delim = triplo ? aspa.repeat(3) : aspa;
      const bruta = /r/i.test(prefixo);
      const formatada = /f/i.test(prefixo);
      let k = inicio + delim.length;
      let valor = '';
      const linhaInicial = linha;
      for (;;) {
        if (k >= n) throw new ErroSintaxe('texto sem aspas de fechamento', linhaInicial);
        if (texto.startsWith(delim, k)) {
          k += delim.length;
          break;
        }
        const d = ch(k);
        if (d === '\n') {
          if (!triplo) throw new ErroSintaxe('texto sem aspas de fechamento', linhaInicial);
          linha++;
        }
        if (d === '\\' && !bruta) {
          const prox = ch(k + 1);
          if (prox === '\n') {
            k += 2;
            linha++;
            continue;
          }
          // Em f-strings, mantemos "\\{" intacto não é necessário; só trocamos os escapes comuns.
          valor += ESCAPES[prox] ?? '\\' + prox;
          k += 2;
          continue;
        }
        valor += d;
        k++;
      }
      saida.push({ t: formatada ? 'fstr' : 'str', v: valor, linha: linhaInicial });
      i = k;
      continue;
    }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(ch(i + 1)))) {
      const m = /^(?:\d[\d_]*)?(?:\.\d*)?(?:[eE][+-]?\d+)?/.exec(texto.slice(i));
      const num = m?.[0] ?? c;
      saida.push({ t: 'num', v: num.replace(/_/g, ''), linha });
      i += num.length;
      continue;
    }
    if (/[\p{L}_]/u.test(c)) {
      const m = /^[\p{L}\p{N}_]+/u.exec(texto.slice(i));
      const nome = m?.[0] ?? c;
      saida.push({ t: 'nome', v: nome, linha });
      i += nome.length;
      continue;
    }
    const tres = texto.slice(i, i + 3);
    const dois = texto.slice(i, i + 2);
    let op = '';
    if (OPS3.includes(tres)) op = tres;
    else if (OPS2.includes(dois)) op = dois;
    else if (OPS1.includes(c)) op = c;
    else throw new ErroSintaxe(`caractere inesperado "${c}"`, linha);
    if ('([{'.includes(op)) profundidade++;
    if (')]}'.includes(op)) profundidade = Math.max(0, profundidade - 1);
    saida.push({ t: 'op', v: op, linha });
    i += op.length;
  }
  if (saida.length > 0 && saida[saida.length - 1]?.t !== 'nl')
    saida.push({ t: 'nl', v: '', linha });
  while (indentacoes.length > 1) {
    indentacoes.pop();
    saida.push({ t: 'dedent', v: '', linha });
  }
  saida.push({ t: 'fim', v: '', linha });
  return saida;
}
