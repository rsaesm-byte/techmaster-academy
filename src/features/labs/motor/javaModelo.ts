/**
 * Modelo didático de um subconjunto minúsculo de Java — NÃO é uma JVM.
 * Suporta, uma instrução por linha: `int x = expr;`, `x = expr;` e
 * `System.out.println(expr);`, com + - * / % e parênteses, em int de 32 bits.
 * Qualquer outra sintaxe vira um erro explícito (nunca é executada "no chute").
 */
import type { ErroLab, Evento, ResultadoExecucao, Snapshot, Valor, VariavelEstado } from './tipos';

export const LIMITES = { linhas: 40, caracteres: 2000, passos: 60 } as const;

type Token =
  | { t: 'num'; v: number }
  | { t: 'id'; v: string }
  | { t: 'str'; v: string }
  | { t: 'op'; v: string };

class ErroInterno extends Error {
  constructor(
    readonly tipo: ErroLab['tipo'],
    mensagem: string,
  ) {
    super(mensagem);
  }
}

function tokenizar(src: string): Token[] {
  const out: Token[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i] as string;
    if (/\s/.test(c)) {
      i++;
    } else if (/\d/.test(c)) {
      let j = i;
      while (j < src.length && /\d/.test(src[j] as string)) j++;
      if (src[j] === '.' || /[A-Za-z_]/.test(src[j] ?? '')) {
        throw new ErroInterno(
          'limite',
          'Neste laboratório só existem números inteiros (int), sem decimais nem sufixos.',
        );
      }
      const n = Number(src.slice(i, j));
      if (n > 2147483647) {
        throw new ErroInterno('semantico', `O número ${n} não cabe em um int (máximo 2147483647).`);
      }
      out.push({ t: 'num', v: n });
      i = j;
    } else if (/[A-Za-z_]/.test(c)) {
      let j = i;
      while (j < src.length && /[A-Za-z0-9_.]/.test(src[j] as string)) j++;
      out.push({ t: 'id', v: src.slice(i, j) });
      i = j;
    } else if (c === '"') {
      const j = src.indexOf('"', i + 1);
      if (j < 0) throw new ErroInterno('sintaxe', 'Faltou fechar as aspas do texto.');
      out.push({ t: 'str', v: src.slice(i + 1, j) });
      i = j + 1;
    } else if ('+-*/%()'.includes(c)) {
      out.push({ t: 'op', v: c });
      i++;
    } else {
      throw new ErroInterno('limite', `O símbolo "${c}" ainda não é suportado neste laboratório.`);
    }
  }
  return out;
}

interface Contexto {
  vars: Map<string, number>;
}

interface Avaliado {
  valor: Valor;
  leituras: string[];
  /** A expressão com as variáveis trocadas pelos valores, para explicar. */
  texto: string;
}

function avaliar(tokens: Token[], ctx: Contexto): Avaliado {
  let pos = 0;
  const leituras: string[] = [];
  const peek = () => tokens[pos];
  const op = (v: string) => {
    const t = peek();
    return t !== undefined && t.t === 'op' && t.v === v;
  };

  function primario(): { v: Valor; s: string } {
    const t = tokens[pos++];
    if (!t) throw new ErroInterno('sintaxe', 'A expressão está incompleta.');
    if (t.t === 'num') return { v: t.v, s: String(t.v) };
    if (t.t === 'str') return { v: t.v, s: `"${t.v}"` };
    if (t.t === 'id') {
      if (!ctx.vars.has(t.v)) {
        throw new ErroInterno(
          'semantico',
          `A variável "${t.v}" não foi declarada antes de ser usada. Declare com: int ${t.v} = valor;`,
        );
      }
      if (!leituras.includes(t.v)) leituras.push(t.v);
      const v = ctx.vars.get(t.v) as number;
      return { v, s: String(v) };
    }
    if (t.v === '(') {
      const r = soma();
      if (!op(')')) throw new ErroInterno('sintaxe', 'Faltou fechar o parêntese.');
      pos++;
      return { v: r.v, s: `(${r.s})` };
    }
    if (t.v === '-') {
      const r = primario();
      if (typeof r.v !== 'number') throw new ErroInterno('semantico', 'Só dá para negar números.');
      return { v: -r.v | 0, s: `-${r.s}` };
    }
    throw new ErroInterno('sintaxe', `Símbolo "${t.v}" inesperado na expressão.`);
  }

  function produto(): { v: Valor; s: string } {
    let a = primario();
    while (op('*') || op('/') || op('%')) {
      const o = (tokens[pos++] as { v: string }).v;
      const b = primario();
      if (typeof a.v !== 'number' || typeof b.v !== 'number') {
        throw new ErroInterno('semantico', `O operador ${o} só funciona com números.`);
      }
      if ((o === '/' || o === '%') && b.v === 0) {
        throw new ErroInterno('semantico', 'Divisão por zero: em Java isso lança uma exceção.');
      }
      const v = o === '*' ? Math.imul(a.v, b.v) : o === '/' ? Math.trunc(a.v / b.v) : a.v % b.v;
      a = { v, s: `${a.s} ${o} ${b.s}` };
    }
    return a;
  }

  function soma(): { v: Valor; s: string } {
    let a = produto();
    while (op('+') || op('-')) {
      const o = (tokens[pos++] as { v: string }).v;
      const b = produto();
      if (o === '+' && (typeof a.v === 'string' || typeof b.v === 'string')) {
        a = { v: String(a.v) + String(b.v), s: `${a.s} + ${b.s}` };
      } else if (typeof a.v === 'number' && typeof b.v === 'number') {
        a = { v: (o === '+' ? a.v + b.v : a.v - b.v) | 0, s: `${a.s} ${o} ${b.s}` };
      } else {
        throw new ErroInterno('semantico', 'O operador - só funciona com números.');
      }
    }
    return a;
  }

  const r = soma();
  if (pos < tokens.length) {
    throw new ErroInterno('sintaxe', 'Há algo sobrando no fim da expressão.');
  }
  return { valor: r.v, leituras, texto: r.s };
}

const ID = /^[A-Za-z_][A-Za-z0-9_]*$/;
const RESERVADAS = new Set([
  'int',
  'if',
  'else',
  'for',
  'while',
  'class',
  'new',
  'return',
  'System',
]);

function inicial(): Snapshot {
  return {
    passo: 0,
    linha: 0,
    variaveis: [],
    saida: [],
    evento: null,
    explicacao: 'Nada foi executado ainda. A memória está vazia.',
  };
}

export function executar(fonte: string): ResultadoExecucao {
  const snaps: Snapshot[] = [inicial()];
  if (fonte.length > LIMITES.caracteres) {
    return {
      ok: false,
      erro: {
        linha: 1,
        tipo: 'limite',
        mensagem: `O código passou de ${LIMITES.caracteres} caracteres.`,
      },
      snapshots: snaps,
    };
  }
  const linhas = fonte.split('\n');
  if (linhas.length > LIMITES.linhas) {
    return {
      ok: false,
      erro: {
        linha: LIMITES.linhas + 1,
        tipo: 'limite',
        mensagem: `O limite é de ${LIMITES.linhas} linhas.`,
      },
      snapshots: snaps,
    };
  }
  const ctx: Contexto = { vars: new Map() };
  const ordem: string[] = [];
  const saida: string[] = [];
  let passo = 0;

  for (let n = 0; n < linhas.length; n++) {
    const numero = n + 1;
    const crua = (linhas[n] as string).replace(/\/\/.*$/, '').trim();
    if (crua === '') continue;
    try {
      if (++passo > LIMITES.passos) {
        throw new ErroInterno('limite', `O limite é de ${LIMITES.passos} passos.`);
      }
      if (
        /^(for|while|do|if|else|switch|class|public|static|void|return|\}|\{)\b|^[{}]/.test(crua)
      ) {
        throw new ErroInterno(
          'limite',
          'Esta estrutura ainda não é suportada neste laboratório (ele só entende declarações, atribuições e println).',
        );
      }
      if (!crua.endsWith(';')) {
        throw new ErroInterno('sintaxe', 'Faltou o ponto e vírgula (;) no fim da instrução.');
      }
      const instr = crua.slice(0, -1).trim();
      let evento: Evento;
      let explicacao: string;

      const m = /^int\s+([^=]+?)\s*=\s*(.+)$/.exec(instr);
      const m2 = /^System\.out\.println\s*\((.*)\)$/.exec(instr);
      const m3 = /^([^=\s]+)\s*=\s*(.+)$/.exec(instr);
      if (m) {
        const nome = (m[1] as string).trim();
        if (!ID.test(nome) || RESERVADAS.has(nome)) {
          throw new ErroInterno('sintaxe', `"${nome}" não é um nome de variável válido.`);
        }
        if (ctx.vars.has(nome)) {
          throw new ErroInterno(
            'semantico',
            `A variável "${nome}" já foi declarada. Para mudar o valor, escreva só: ${nome} = valor;`,
          );
        }
        const r = avaliar(tokenizar(m[2] as string), ctx);
        if (typeof r.valor !== 'number') {
          throw new ErroInterno(
            'semantico',
            'Uma variável int só guarda números inteiros, não texto.',
          );
        }
        ctx.vars.set(nome, r.valor);
        ordem.push(nome);
        evento = {
          tipo: 'declarar',
          passo,
          linhaFonte: numero,
          nome,
          valor: r.valor,
          leituras: r.leituras,
        };
        explicacao = r.leituras.length
          ? `Cria o compartimento "${nome}" e guarda ${r.texto} = ${r.valor}.`
          : `Cria o compartimento "${nome}" e guarda o valor ${r.valor}.`;
      } else if (m2) {
        const arg = (m2[1] as string).trim();
        if (arg === '') throw new ErroInterno('sintaxe', 'println precisa de algo para imprimir.');
        const r = avaliar(tokenizar(arg), ctx);
        saida.push(String(r.valor));
        evento = {
          tipo: 'imprimir',
          passo,
          linhaFonte: numero,
          valor: r.valor,
          leituras: r.leituras,
        };
        explicacao = r.leituras.length
          ? `Calcula ${r.texto} = ${r.valor} e mostra no console.`
          : `Mostra ${r.valor} no console.`;
      } else if (m3 && ID.test(m3[1] as string) && !(m3[2] as string).startsWith('=')) {
        const nome = m3[1] as string;
        if (!ctx.vars.has(nome)) {
          throw new ErroInterno(
            'semantico',
            `A variável "${nome}" não existe. Declare primeiro com: int ${nome} = valor;`,
          );
        }
        const r = avaliar(tokenizar(m3[2] as string), ctx);
        if (typeof r.valor !== 'number') {
          throw new ErroInterno(
            'semantico',
            'Uma variável int só guarda números inteiros, não texto.',
          );
        }
        const antigo = ctx.vars.get(nome) as number;
        ctx.vars.set(nome, r.valor);
        evento = {
          tipo: 'atribuir',
          passo,
          linhaFonte: numero,
          nome,
          valor: r.valor,
          leituras: r.leituras,
        };
        explicacao = `Troca o valor de "${nome}": era ${antigo}, agora é ${r.valor}.`;
      } else {
        throw new ErroInterno(
          'limite',
          'Esta instrução ainda não é suportada. O laboratório entende: int x = ...;  x = ...;  System.out.println(...);',
        );
      }

      const variaveis: VariavelEstado[] = ordem.map((nome) => ({
        nome,
        tipo: 'int',
        valor: ctx.vars.get(nome) as number,
        alteradaAgora: evento.nome === nome,
      }));
      snaps.push({ passo, linha: numero, variaveis, saida: [...saida], evento, explicacao });
    } catch (e) {
      if (e instanceof ErroInterno) {
        return {
          ok: false,
          erro: { linha: numero, tipo: e.tipo, mensagem: e.message },
          snapshots: snaps,
        };
      }
      throw e;
    }
  }
  return { ok: true, snapshots: snaps };
}
