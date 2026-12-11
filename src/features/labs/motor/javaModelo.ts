/**
 * Modelo didático de um subconjunto minúsculo de Java — NÃO é uma JVM.
 * Suporta (uma instrução por linha, blocos com chaves): `int x = expr;`, `x = expr;`,
 * `x += expr;`, `x++;`, `System.out.println(expr);`, `if / else if / else`, `for` e `while`,
 * com int de 32 bits, comparações e && || !.
 * Qualquer outra sintaxe vira um erro explícito (nunca é executada "no chute").
 */
import type {
  Decisao,
  ErroLab,
  Evento,
  Laco,
  ResultadoExecucao,
  Snapshot,
  Valor,
  VariavelEstado,
} from './tipos';

export const LIMITES = { linhas: 60, caracteres: 3000, passos: 200 } as const;

type Token =
  | { t: 'num'; v: number }
  | { t: 'id'; v: string }
  | { t: 'str'; v: string }
  | { t: 'op'; v: string };

class ErroInterno extends Error {
  constructor(
    readonly tipo: ErroLab['tipo'],
    mensagem: string,
    readonly linha?: number,
    /** Exceção Java correspondente (pode ser capturada por try/catch). */
    readonly exc?: { tipo: string; msg: string },
  ) {
    super(mensagem);
  }
  anunciado = false;
}

const OPS2 = ['==', '!=', '<=', '>=', '&&', '||'];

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
    } else if (OPS2.includes(src.slice(i, i + 2))) {
      out.push({ t: 'op', v: src.slice(i, i + 2) });
      i += 2;
    } else if (c === '=') {
      throw new ErroInterno(
        'semantico',
        'Um único = guarda um valor numa variável. Para comparar, use == (igual) ou >=, <=, !=.',
      );
    } else if ('+-*/%()<>![]'.includes(c)) {
      out.push({ t: 'op', v: c });
      i++;
    } else {
      throw new ErroInterno('limite', `O símbolo "${c}" ainda não é suportado neste laboratório.`);
    }
  }
  return out;
}

/** Memória com escopos de bloco: o `i` de um for some quando o laço termina. */
class Memoria {
  escopos: Map<string, number>[] = [new Map()];
  arrays = new Map<string, number[]>();
  /** Posições lidas/escritas no passo atual (para realçar). */
  lidos: { nome: string; i: number }[] = [];
  escrito: { nome: string; i: number } | null = null;
  novoArray: string | null = null;
  tem(n: string) {
    return this.escopos.some((e) => e.has(n));
  }
  ler(n: string): number {
    for (let i = this.escopos.length - 1; i >= 0; i--) {
      const v = this.escopos[i]?.get(n);
      if (v !== undefined) return v;
    }
    return 0;
  }
  escrever(n: string, v: number) {
    for (let i = this.escopos.length - 1; i >= 0; i--) {
      const e = this.escopos[i] as Map<string, number>;
      if (e.has(n)) {
        e.set(n, v);
        return;
      }
    }
  }
  declarar(n: string, v: number) {
    (this.escopos[this.escopos.length - 1] as Map<string, number>).set(n, v);
  }
  abrir() {
    this.escopos.push(new Map());
  }
  fechar() {
    this.escopos.pop();
  }
  lista(alterada?: string): VariavelEstado[] {
    return this.escopos.flatMap((e) =>
      [...e].map(([nome, valor]) => ({
        nome,
        tipo: 'int' as const,
        valor,
        alteradaAgora: nome === alterada,
      })),
    );
  }
}

interface Avaliado {
  valor: Valor;
  leituras: string[];
  /** A expressão com as variáveis trocadas pelos valores, para explicar. */
  texto: string;
}

function avaliar(fonte: string, mem: Memoria): Avaliado {
  const tokens = tokenizar(fonte);
  let pos = 0;
  const leituras: string[] = [];
  const op = (...vs: string[]) => {
    const t = tokens[pos];
    return t !== undefined && t.t === 'op' && vs.includes(t.v);
  };
  type R = { v: Valor; s: string };
  const num = (r: R, o: string): number => {
    if (typeof r.v !== 'number') {
      throw new ErroInterno('semantico', `O operador ${o} só funciona com números.`);
    }
    return r.v;
  };

  // `on` = false avalia sem efeito (lado direito de && ou || que foi pulado por curto-circuito).
  function primario(on: boolean): R {
    const t = tokens[pos++];
    if (!t) throw new ErroInterno('sintaxe', 'A expressão está incompleta.');
    if (t.t === 'num') return { v: t.v, s: String(t.v) };
    if (t.t === 'str') return { v: t.v, s: `"${t.v}"` };
    if (t.t === 'id') {
      if (t.v === 'true' || t.v === 'false') return { v: t.v === 'true', s: t.v };
      if (t.v.endsWith('.length') && mem.arrays.has(t.v.slice(0, -7))) {
        const nome = t.v.slice(0, -7);
        const tam = (mem.arrays.get(nome) as number[]).length;
        if (on && !leituras.includes(nome)) leituras.push(nome);
        return { v: tam, s: String(tam) };
      }
      if (mem.arrays.has(t.v)) {
        const prox = tokens[pos];
        if (!(prox && prox.t === 'op' && prox.v === '[')) {
          throw new ErroInterno(
            'limite',
            `"${t.v}" é um array: use ${t.v}[posição] para ler um elemento ou ${t.v}.length para o tamanho.`,
          );
        }
        pos++;
        const idx = ou(on);
        if (!op(']')) throw new ErroInterno('sintaxe', 'Faltou fechar o colchete ].');
        pos++;
        if (typeof idx.v !== 'number') {
          throw new ErroInterno('semantico', 'A posição do array precisa ser um número inteiro.');
        }
        const arr = mem.arrays.get(t.v) as number[];
        if (on) {
          if (idx.v < 0 || idx.v >= arr.length) {
            throw new ErroInterno(
              'semantico',
              `ArrayIndexOutOfBoundsException: a posição ${idx.v} não existe em ${t.v} (tamanho ${arr.length}; posições válidas: 0 a ${arr.length - 1}).`,
              undefined,
              {
                tipo: 'ArrayIndexOutOfBoundsException',
                msg: `Index ${idx.v} out of bounds for length ${arr.length}`,
              },
            );
          }
          mem.lidos.push({ nome: t.v, i: idx.v });
          const rot = `${t.v}[${idx.v}]`;
          if (!leituras.includes(rot)) leituras.push(rot);
        }
        const v = on ? (arr[idx.v] as number) : 0;
        return { v, s: `${t.v}[${idx.s}]${on ? `→${v}` : ''}` };
      }
      if (!mem.tem(t.v)) {
        throw new ErroInterno(
          'semantico',
          `A variável "${t.v}" não foi declarada antes de ser usada (ou já saiu de escopo). Declare com: int ${t.v} = valor;`,
        );
      }
      if (on && !leituras.includes(t.v)) leituras.push(t.v);
      const v = mem.ler(t.v);
      return { v, s: String(v) };
    }
    if (t.v === '(') {
      const r = ou(on);
      if (!op(')')) throw new ErroInterno('sintaxe', 'Faltou fechar o parêntese.');
      pos++;
      return { v: r.v, s: `(${r.s})` };
    }
    throw new ErroInterno('sintaxe', `Símbolo "${t.v}" inesperado na expressão.`);
  }
  function unario(on: boolean): R {
    if (op('-')) {
      pos++;
      const r = unario(on);
      return { v: -num(r, '-') | 0, s: `-${r.s}` };
    }
    if (op('!')) {
      pos++;
      const r = unario(on);
      if (typeof r.v !== 'boolean') {
        throw new ErroInterno('semantico', 'O operador ! só funciona com verdadeiro/falso.');
      }
      return { v: !r.v, s: `!${r.s}` };
    }
    return primario(on);
  }
  function produto(on: boolean): R {
    let a = unario(on);
    while (op('*', '/', '%')) {
      const o = (tokens[pos++] as { v: string }).v;
      const b = unario(on);
      const x = num(a, o);
      const y = num(b, o);
      if (on && (o === '/' || o === '%') && y === 0) {
        throw new ErroInterno(
          'semantico',
          'Divisão por zero: em Java isso lança ArithmeticException.',
          undefined,
          { tipo: 'ArithmeticException', msg: '/ by zero' },
        );
      }
      const v = y === 0 ? 0 : o === '*' ? Math.imul(x, y) : o === '/' ? Math.trunc(x / y) : x % y;
      a = { v, s: `${a.s} ${o} ${b.s}` };
    }
    return a;
  }
  function soma(on: boolean): R {
    let a = produto(on);
    while (op('+', '-')) {
      const o = (tokens[pos++] as { v: string }).v;
      const b = produto(on);
      if (o === '+' && (typeof a.v === 'string' || typeof b.v === 'string')) {
        a = { v: String(a.v) + String(b.v), s: `${a.s} + ${b.s}` };
      } else {
        a = {
          v: (o === '+' ? num(a, o) + num(b, o) : num(a, o) - num(b, o)) | 0,
          s: `${a.s} ${o} ${b.s}`,
        };
      }
    }
    return a;
  }
  function relacional(on: boolean): R {
    let a = soma(on);
    while (op('<', '>', '<=', '>=')) {
      const o = (tokens[pos++] as { v: string }).v;
      const b = soma(on);
      const x = num(a, o);
      const y = num(b, o);
      const v = o === '<' ? x < y : o === '>' ? x > y : o === '<=' ? x <= y : x >= y;
      a = { v, s: `${a.s} ${o} ${b.s}` };
    }
    return a;
  }
  function igualdade(on: boolean): R {
    let a = relacional(on);
    while (op('==', '!=')) {
      const o = (tokens[pos++] as { v: string }).v;
      const b = relacional(on);
      if (typeof a.v === 'string' || typeof b.v === 'string') {
        throw new ErroInterno(
          'limite',
          'Em Java, textos (String) se comparam com .equals(). Este laboratório só compara números e verdadeiro/falso.',
        );
      }
      if (typeof a.v !== typeof b.v) {
        throw new ErroInterno(
          'semantico',
          `Não dá para comparar ${o} um número com verdadeiro/falso.`,
        );
      }
      a = { v: o === '==' ? a.v === b.v : a.v !== b.v, s: `${a.s} ${o} ${b.s}` };
    }
    return a;
  }
  function e(on: boolean): R {
    let a = igualdade(on);
    while (op('&&')) {
      pos++;
      if (typeof a.v !== 'boolean') {
        throw new ErroInterno('semantico', 'O operador && só funciona com verdadeiro/falso.');
      }
      const b = igualdade(on && a.v); // curto-circuito: se já é falso, o lado direito não roda
      if (typeof b.v !== 'boolean') {
        throw new ErroInterno('semantico', 'O operador && só funciona com verdadeiro/falso.');
      }
      a = { v: a.v && b.v, s: `${a.s} && ${b.s}` };
    }
    return a;
  }
  function ou(on: boolean): R {
    let a = e(on);
    while (op('||')) {
      pos++;
      if (typeof a.v !== 'boolean') {
        throw new ErroInterno('semantico', 'O operador || só funciona com verdadeiro/falso.');
      }
      const b = e(on && !a.v); // curto-circuito: se já é verdadeiro, o lado direito não roda
      if (typeof b.v !== 'boolean') {
        throw new ErroInterno('semantico', 'O operador || só funciona com verdadeiro/falso.');
      }
      a = { v: a.v || b.v, s: `${a.s} || ${b.s}` };
    }
    return a;
  }

  const r = ou(true);
  if (pos < tokens.length) {
    throw new ErroInterno('sintaxe', 'Há algo sobrando no fim da expressão.');
  }
  return { valor: r.v, leituras, texto: r.s };
}

// ---------------------------------------------------------------- análise (linhas → blocos)

type Simples =
  | { k: 'decl'; linha: number; nome: string; expr: string }
  | { k: 'atrib'; linha: number; nome: string; op: '=' | '+=' | '-='; expr: string; mais?: 1 | -1 }
  | { k: 'print'; linha: number; expr: string }
  | { k: 'ret'; linha: number; expr: string | null }
  | { k: 'throw'; linha: number; tipo: string; msg: string }
  | { k: 'chamada'; linha: number; expr: string }
  | { k: 'adecl'; linha: number; nome: string; itens: string[] | null; tam: string | null }
  | {
      k: 'aatrib';
      linha: number;
      nome: string;
      idx: string;
      op: '=' | '+=' | '-=';
      expr: string;
      mais?: 1 | -1;
    };

type No =
  | Simples
  | { k: 'if'; linha: number; ramos: { linha: number; cond: string | null; corpo: No[] }[] }
  | {
      k: 'for';
      linha: number;
      init: Simples | null;
      cond: string;
      atualiza: Simples | null;
      corpo: No[];
    }
  | { k: 'while'; linha: number; cond: string; corpo: No[] }
  | {
      k: 'try';
      linha: number;
      corpo: No[];
      catches: { linha: number; tipo: string; nome: string; corpo: No[] }[];
      fin: { linha: number; corpo: No[] } | null;
    };

const ANCESTRAIS: Record<string, string[]> = {
  Exception: [],
  RuntimeException: ['Exception'],
  ArithmeticException: ['RuntimeException', 'Exception'],
  IllegalArgumentException: ['RuntimeException', 'Exception'],
  IllegalStateException: ['RuntimeException', 'Exception'],
  IndexOutOfBoundsException: ['RuntimeException', 'Exception'],
  ArrayIndexOutOfBoundsException: ['IndexOutOfBoundsException', 'RuntimeException', 'Exception'],
};
const casaExcecao = (captura: string, lancada: string) =>
  captura === lancada || (ANCESTRAIS[lancada] ?? []).includes(captura);

interface Metodo {
  nome: string;
  tipo: 'int' | 'void';
  params: string[];
  corpo: No[];
  linha: number;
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
  'true',
  'false',
]);

function parseSimples(instr: string, linha: number): Simples {
  const adecl = /^int\s*\[\s*\]\s*([A-Za-z_]\w*)\s*=\s*(.+)$/.exec(instr);
  if (adecl) {
    const nome = adecl[1] as string;
    if (RESERVADAS.has(nome)) {
      throw new ErroInterno('sintaxe', `"${nome}" não é um nome de variável válido.`, linha);
    }
    const dir = (adecl[2] as string).trim();
    const lista = /^\{(.*)\}$/.exec(dir);
    if (lista) {
      const corpo = (lista[1] as string).trim();
      return {
        k: 'adecl',
        linha,
        nome,
        itens: corpo === '' ? [] : corpo.split(',').map((x) => x.trim()),
        tam: null,
      };
    }
    const novo = /^new\s+int\s*\[(.+)\]$/.exec(dir);
    if (novo) return { k: 'adecl', linha, nome, itens: null, tam: (novo[1] as string).trim() };
    throw new ErroInterno(
      'sintaxe',
      'Crie o array assim: int[] v = {1, 2, 3};  ou  int[] v = new int[3];',
      linha,
    );
  }
  const aat = /^([A-Za-z_]\w*)\s*\[(.+)\]\s*(\+\+|--|\+=|-=|=)\s*(.*)$/.exec(instr);
  if (aat) {
    const o = aat[3] as string;
    if (o === '++' || o === '--') {
      const mais = o === '++' ? 1 : -1;
      return {
        k: 'aatrib',
        linha,
        nome: aat[1] as string,
        idx: aat[2] as string,
        op: '+=',
        expr: String(mais),
        mais,
      };
    }
    if ((aat[4] as string).trim() === '' || (aat[4] as string).startsWith('=')) {
      throw new ErroInterno('sintaxe', 'Faltou o valor depois do sinal.', linha);
    }
    return {
      k: 'aatrib',
      linha,
      nome: aat[1] as string,
      idx: aat[2] as string,
      op: o as '=' | '+=' | '-=',
      expr: aat[4] as string,
    };
  }
  const decl = /^int\s+([^=]+?)\s*=\s*(.+)$/.exec(instr);
  const print = /^System\.out\.println\s*\((.*)\)$/.exec(instr);
  const incdec = /^([A-Za-z_]\w*)\s*(\+\+|--)$/.exec(instr);
  const atrib = /^([A-Za-z_]\w*)\s*(\+=|-=|=)\s*(.+)$/.exec(instr);
  if (decl) {
    const nome = (decl[1] as string).trim();
    if (!ID.test(nome) || RESERVADAS.has(nome)) {
      throw new ErroInterno('sintaxe', `"${nome}" não é um nome de variável válido.`, linha);
    }
    return { k: 'decl', linha, nome, expr: decl[2] as string };
  }
  if (print) {
    if ((print[1] as string).trim() === '') {
      throw new ErroInterno('sintaxe', 'println precisa de algo para imprimir.', linha);
    }
    return { k: 'print', linha, expr: print[1] as string };
  }
  const thr = /^throw\s+new\s+([A-Za-z_]\w*)\s*\(\s*(?:"([^"]*)")?\s*\)$/.exec(instr);
  if (thr) {
    if (!((thr[1] as string) in ANCESTRAIS)) {
      throw new ErroInterno(
        'limite',
        `A exceção ${thr[1]} não existe neste laboratório. Use uma destas: ${Object.keys(ANCESTRAIS).join(', ')}.`,
        linha,
      );
    }
    return { k: 'throw', linha, tipo: thr[1] as string, msg: (thr[2] as string | undefined) ?? '' };
  }
  const ret = /^return\b\s*(.*)$/.exec(instr);
  if (ret)
    return {
      k: 'ret',
      linha,
      expr: (ret[1] as string).trim() === '' ? null : (ret[1] as string).trim(),
    };
  if (/^[A-Za-z_]\w*\s*\(.*\)$/.test(instr)) return { k: 'chamada', linha, expr: instr };
  if (incdec) {
    const mais = incdec[2] === '++' ? 1 : -1;
    return { k: 'atrib', linha, nome: incdec[1] as string, op: '+=', expr: String(mais), mais };
  }
  if (atrib && !(atrib[3] as string).startsWith('=')) {
    return {
      k: 'atrib',
      linha,
      nome: atrib[1] as string,
      op: atrib[2] as '=' | '+=' | '-=',
      expr: atrib[3] as string,
    };
  }
  throw new ErroInterno(
    'limite',
    'Esta instrução ainda não é suportada. O laboratório entende: int x = ...;  x = ...;  x++;  System.out.println(...);  if, for e while com chaves.',
    linha,
  );
}

function tirarParenteses(t: string, linha: number): string {
  const m = /^\((.*)\)$/.exec(t.trim());
  if (!m) throw new ErroInterno('sintaxe', 'A condição precisa ficar entre parênteses ( ).', linha);
  return (m[1] as string).trim();
}

function analisar(linhas: string[], metodos: Map<string, Metodo>): No[] {
  interface Quadro {
    nos: No[];
    abertura: number;
    dono?: Extract<No, { k: 'if' }>;
    donoTry?: Extract<No, { k: 'try' }>;
  }
  const raiz: Quadro = { nos: [], abertura: 0 };
  const pilha: Quadro[] = [raiz];
  const topo = () => pilha[pilha.length - 1] as Quadro;

  for (let n = 0; n < linhas.length; n++) {
    const numero = n + 1;
    const crua = (linhas[n] as string).replace(/\/\/.*$/, '').trim();
    if (crua === '') continue;

    let m: RegExpExecArray | null;
    if ((m = /^\}\s*else\s+if\s*(\(.*\))\s*\{$/.exec(crua)) || /^\}\s*else\s*\{$/.test(crua)) {
      const fechado = pilha.pop();
      if (!fechado || !fechado.dono || pilha.length === 0) {
        throw new ErroInterno('sintaxe', 'Este else não tem um if logo antes dele.', numero);
      }
      const ramo = {
        linha: numero,
        cond: m ? tirarParenteses(m[1] as string, numero) : null,
        corpo: [] as No[],
      };
      fechado.dono.ramos.push(ramo);
      pilha.push({ nos: ramo.corpo, abertura: numero, dono: fechado.dono });
    } else if ((m = /^\}\s*catch\s*\(\s*([A-Za-z_]\w*)\s+([A-Za-z_]\w*)\s*\)\s*\{$/.exec(crua))) {
      const fechado = pilha.pop();
      const t = fechado?.donoTry;
      if (!fechado || !t || t.fin) {
        throw new ErroInterno('sintaxe', 'Este catch não tem um try logo antes dele.', numero);
      }
      if (!((m[1] as string) in ANCESTRAIS)) {
        throw new ErroInterno(
          'limite',
          `A exceção ${m[1]} não existe neste laboratório. Use uma destas: ${Object.keys(ANCESTRAIS).join(', ')}.`,
          numero,
        );
      }
      const c = { linha: numero, tipo: m[1] as string, nome: m[2] as string, corpo: [] as No[] };
      t.catches.push(c);
      pilha.push({ nos: c.corpo, abertura: numero, donoTry: t });
    } else if (/^\}\s*finally\s*\{$/.test(crua)) {
      const fechado = pilha.pop();
      const t = fechado?.donoTry;
      if (!fechado || !t || t.fin) {
        throw new ErroInterno('sintaxe', 'Este finally não tem um try logo antes dele.', numero);
      }
      t.fin = { linha: numero, corpo: [] };
      pilha.push({ nos: t.fin.corpo, abertura: numero, donoTry: t });
    } else if (/^try\s*\{$/.test(crua)) {
      const no: Extract<No, { k: 'try' }> = {
        k: 'try',
        linha: numero,
        corpo: [],
        catches: [],
        fin: null,
      };
      topo().nos.push(no);
      pilha.push({ nos: no.corpo, abertura: numero, donoTry: no });
    } else if (crua === '}') {
      if (pilha.length === 1) {
        throw new ErroInterno('sintaxe', 'Esta chave } não fecha nenhum bloco aberto.', numero);
      }
      const fechado = pilha.pop();
      if (fechado?.donoTry && fechado.donoTry.catches.length === 0 && !fechado.donoTry.fin) {
        throw new ErroInterno(
          'sintaxe',
          'Um try precisa de pelo menos um catch ou um finally.',
          numero,
        );
      }
    } else if ((m = /^static\s+(int|void)\s+([A-Za-z_]\w*)\s*\(\s*(.*?)\s*\)\s*\{$/.exec(crua))) {
      if (pilha.length !== 1) {
        throw new ErroInterno(
          'limite',
          'Os métodos precisam ser declarados fora de qualquer bloco { }.',
          numero,
        );
      }
      const nome = m[2] as string;
      if (metodos.has(nome))
        throw new ErroInterno('semantico', `O método "${nome}" já foi declarado.`, numero);
      const params =
        (m[3] as string) === '' ? [] : (m[3] as string).split(',').map((x) => x.trim());
      const nomes = params.map((x) => {
        const pm = /^int\s+([A-Za-z_]\w*)$/.exec(x);
        if (!pm) {
          throw new ErroInterno('sintaxe', 'Cada parâmetro precisa ser assim: int nome.', numero);
        }
        return pm[1] as string;
      });
      const met: Metodo = {
        nome,
        tipo: m[1] as 'int' | 'void',
        params: nomes,
        corpo: [],
        linha: numero,
      };
      metodos.set(nome, met);
      pilha.push({ nos: met.corpo, abertura: numero });
    } else if ((m = /^if\s*(\(.*\))\s*\{$/.exec(crua))) {
      const no: Extract<No, { k: 'if' }> = {
        k: 'if',
        linha: numero,
        ramos: [{ linha: numero, cond: tirarParenteses(m[1] as string, numero), corpo: [] }],
      };
      topo().nos.push(no);
      pilha.push({ nos: (no.ramos[0] as { corpo: No[] }).corpo, abertura: numero, dono: no });
    } else if ((m = /^while\s*(\(.*\))\s*\{$/.exec(crua))) {
      const no: No = {
        k: 'while',
        linha: numero,
        cond: tirarParenteses(m[1] as string, numero),
        corpo: [],
      };
      topo().nos.push(no);
      pilha.push({ nos: no.corpo, abertura: numero });
    } else if ((m = /^for\s*\((.*)\)\s*\{$/.exec(crua))) {
      const partes = (m[1] as string).split(';');
      if (partes.length !== 3) {
        throw new ErroInterno(
          'sintaxe',
          'O for precisa de três partes separadas por ;  (início; condição; passo).',
          numero,
        );
      }
      const [a, b, c] = partes.map((x) => x.trim()) as [string, string, string];
      const no: No = {
        k: 'for',
        linha: numero,
        init: a === '' ? null : parseSimples(a, numero),
        cond: b === '' ? 'true' : b,
        atualiza: c === '' ? null : parseSimples(c, numero),
        corpo: [],
      };
      topo().nos.push(no);
      pilha.push({ nos: no.corpo, abertura: numero });
    } else if (
      /^(for|while|if|else|do|switch|class|public|static|void|catch|finally)\b/.test(crua) ||
      crua.endsWith('{')
    ) {
      throw new ErroInterno(
        'limite',
        'Esta estrutura não é suportada ou está escrita de forma diferente da esperada. Use: if (cond) {  } else {  }, while (cond) {  } ou for (início; condição; passo) {  } com a chave { no fim da linha.',
        numero,
      );
    } else {
      if (!crua.endsWith(';')) {
        throw new ErroInterno(
          'sintaxe',
          'Faltou o ponto e vírgula (;) no fim da instrução.',
          numero,
        );
      }
      topo().nos.push(parseSimples(crua.slice(0, -1).trim(), numero));
    }
  }
  if (pilha.length > 1) {
    const q = topo();
    throw new ErroInterno('sintaxe', 'Faltou fechar a chave { aberta nesta linha.', q.abertura);
  }
  return raiz.nos;
}

// ---------------------------------------------------------------- execução

function inicial(): Snapshot {
  return {
    passo: 0,
    linha: 0,
    variaveis: [],
    saida: [],
    evento: null,
    explicacao: 'Nada foi executado ainda. A memória está vazia.',
    decisao: null,
    laco: null,
    iteracoes: 0,
  };
}

export function executar(fonte: string): ResultadoExecucao {
  const snaps: Snapshot[] = [inicial()];
  const falha = (linha: number, tipo: ErroLab['tipo'], mensagem: string): ResultadoExecucao => ({
    ok: false,
    erro: { linha, tipo, mensagem },
    snapshots: snaps,
  });
  if (fonte.length > LIMITES.caracteres) {
    return falha(1, 'limite', `O código passou de ${LIMITES.caracteres} caracteres.`);
  }
  const linhas = fonte.split('\n');
  if (linhas.length > LIMITES.linhas) {
    return falha(LIMITES.linhas + 1, 'limite', `O limite é de ${LIMITES.linhas} linhas.`);
  }

  let mem = new Memoria();
  const metodos = new Map<string, Metodo>();
  interface Quadro {
    nome: string;
    args: string;
    mem: Memoria;
    retorno: number | null;
  }
  const pilha: Quadro[] = [{ nome: 'main', args: '', mem, retorno: null }];
  const saida: string[] = [];
  const excVars = new Map<string, { tipo: string; msg: string }>();
  let excAtual: {
    tipo: string;
    mensagem: string;
    fase: 'lancada' | 'capturada' | 'subindo';
  } | null = null;
  const usaTry = /\btry\b/.test(fonte);
  let iteracoes = 0;
  let decisaoAtual: Decisao | null = null;
  let lacoAtual: Laco | null = null;
  let linhaAtual = 1;

  class Retorno {
    constructor(readonly valor: number | null) {}
  }

  const LIMITE_PILHA = 20;

  function anunciar(e: ErroInterno) {
    if (!e.exc || e.anunciado) return;
    e.anunciado = true;
    excAtual = { tipo: e.exc.tipo, mensagem: e.exc.msg, fase: 'lancada' };
    emitir(
      e.linha ?? linhaAtual,
      { tipo: 'lancar', valor: e.exc.tipo, leituras: [] },
      `Lança ${e.exc.tipo}: ${e.exc.msg}. O resto deste bloco NÃO executa; o Java procura um catch que combine, subindo pela pilha.`,
    );
  }

  function chamar(nome: string, valores: number[], linha: number): number | null {
    const met = metodos.get(nome) as Metodo;
    if (valores.length !== met.params.length) {
      throw new ErroInterno(
        'semantico',
        `O método ${nome} espera ${met.params.length} argumento(s), mas recebeu ${valores.length}.`,
        linha,
      );
    }
    if (pilha.length >= LIMITE_PILHA) {
      throw new ErroInterno(
        'semantico',
        `StackOverflowError: a pilha passou de ${LIMITE_PILHA} chamadas. Em recursão, confira se existe um caso base que pare as chamadas.`,
        linha,
      );
    }
    const anterior = mem;
    const nova = new Memoria();
    met.params.forEach((p, i) => nova.declarar(p, valores[i] as number));
    const args = met.params.map((p, i) => `${p}=${valores[i]}`).join(', ');
    pilha.push({ nome, args, mem: nova, retorno: null });
    mem = nova;
    emitir(
      linha,
      { tipo: 'chamar', nome, valor: valores.length ? (valores[0] as number) : 0, leituras: [] },
      `Chama ${nome}(${valores.join(', ')}): cria um quadro novo no topo da pilha${args ? ` com ${args}` : ''}. As variáveis do quadro de baixo ficam escondidas até este terminar.`,
    );
    let ret: number | null = null;
    try {
      for (const no of met.corpo) executarNo(no);
    } catch (e) {
      if (e instanceof ErroInterno && e.exc) {
        anunciar(e);
        pilha.pop();
        mem = anterior;
        excAtual = { tipo: e.exc.tipo, mensagem: e.exc.msg, fase: 'subindo' };
        emitir(
          linha,
          { tipo: 'retornar', nome, valor: e.exc.tipo, leituras: [] },
          `${nome} não tratou a exceção ${e.exc.tipo}: o quadro dele é descartado (sem return) e a exceção sobe para ${(pilha[pilha.length - 1] as Quadro).nome}.`,
        );
        throw e;
      }
      if (!(e instanceof Retorno)) throw e;
      ret = e.valor;
    }
    pilha.pop();
    mem = anterior;
    if (met.tipo === 'int' && ret === null) {
      throw new ErroInterno(
        'semantico',
        `O método int ${nome} precisa terminar com return valor;`,
        linha,
      );
    }
    return ret;
  }

  /** Executa as chamadas de método (de dentro para fora) e devolve a expressão já com os valores. */
  function resolverChamadas(expr: string, linha: number): string {
    let texto = expr;
    for (let guarda = 0; guarda < 50; guarda++) {
      const m = /\b([A-Za-z_]\w*)\s*\(([^()]*)\)/.exec(texto);
      if (!m) return texto;
      const nome = m[1] as string;
      if (nome === 'println') return texto;
      if (!metodos.has(nome)) {
        throw new ErroInterno(
          'semantico',
          `O método "${nome}" não foi declarado. Declare com: static int ${nome}(int x) { ... }`,
          linha,
        );
      }
      const bruto = (m[2] as string).trim();
      const valores =
        bruto === ''
          ? []
          : bruto.split(',').map((a) => {
              const r = avaliar(a.trim(), mem);
              if (typeof r.valor !== 'number') {
                throw new ErroInterno(
                  'semantico',
                  'Os argumentos dos métodos são números inteiros.',
                  linha,
                );
              }
              return r.valor;
            });
      const v = chamar(nome, valores, linha);
      if (v === null) {
        if (m[0] === texto.trim()) return '';
        throw new ErroInterno(
          'semantico',
          `O método void ${nome} não devolve valor para usar numa expressão.`,
          linha,
        );
      }
      texto =
        texto.slice(0, m.index) +
        (v < 0 ? `(${v})` : String(v)) +
        texto.slice(m.index + m[0].length);
    }
    throw new ErroInterno('limite', 'Chamadas demais numa mesma linha.', linha);
  }

  function av(expr: string) {
    const comMsg = expr.replace(/\b([A-Za-z_]\w*)\.getMessage\(\)/g, (m, n: string) => {
      const x = excVars.get(n);
      return x ? `"${x.msg.replace(/"/g, "'")}"` : m;
    });
    return avaliar(resolverChamadas(comMsg, linhaAtual), mem);
  }

  function emitir(
    linha: number,
    evento: Omit<Evento, 'passo' | 'linhaFonte'>,
    explicacao: string,
    alterada?: string,
  ) {
    const passo = snaps.length;
    if (passo > LIMITES.passos) {
      throw new ErroInterno(
        'limite',
        `A simulação passou do limite de ${LIMITES.passos} passos. Se for um laço, confira se a condição algum dia fica falsa.`,
        linha,
      );
    }
    snaps.push({
      passo,
      linha,
      variaveis: mem.lista(alterada),
      saida: [...saida],
      evento: { ...evento, passo, linhaFonte: linha },
      explicacao,
      decisao: decisaoAtual,
      laco: lacoAtual,
      iteracoes,
      ...(excAtual ? { excecao: { ...excAtual } } : {}),
      ...(metodos.size || usaTry
        ? {
            pilha: pilha.map((q, i) => ({
              nome: q.nome,
              args: q.args,
              vars: (i === pilha.length - 1 ? mem : q.mem)
                .lista()
                .map((v) => ({ nome: v.nome, valor: v.valor })),
              retorno: q.retorno,
              ativo: i === pilha.length - 1,
            })),
          }
        : {}),
      ...(mem.arrays.size
        ? {
            arrays: [...mem.arrays].map(([nome, valores]) => ({
              nome,
              valores: [...valores],
              lidos: mem.lidos.filter((l) => l.nome === nome).map((l) => l.i),
              escrito: mem.escrito?.nome === nome ? mem.escrito.i : null,
              novo: mem.novoArray === nome,
            })),
          }
        : {}),
    });
    mem.lidos = [];
    mem.escrito = null;
    mem.novoArray = null;
  }

  function condicao(
    texto: string,
    linha: number,
  ): { ok: boolean; mostrado: string; leituras: string[] } {
    linhaAtual = linha;
    const r = av(texto);
    if (typeof r.valor !== 'boolean') {
      throw new ErroInterno(
        'semantico',
        'A condição precisa dar verdadeiro ou falso (use uma comparação, como nota >= 60).',
        linha,
      );
    }
    return { ok: r.valor, mostrado: r.texto, leituras: r.leituras };
  }

  function inteiro(expr: string, linha: number): { v: number; leituras: string[]; texto: string } {
    const r = av(expr);
    if (typeof r.valor !== 'number') {
      throw new ErroInterno('semantico', 'Um array int só guarda números inteiros.', linha);
    }
    return { v: r.valor, leituras: r.leituras, texto: r.texto };
  }

  function simples(no: Simples) {
    linhaAtual = no.linha;
    if (no.k === 'throw') {
      throw new ErroInterno('semantico', `${no.tipo}${no.msg ? `: ${no.msg}` : ''}`, no.linha, {
        tipo: no.tipo,
        msg: no.msg,
      });
    }
    if (no.k === 'chamada') {
      resolverChamadas(no.expr, no.linha);
      return;
    }
    if (no.k === 'ret') {
      if (pilha.length === 1) {
        throw new ErroInterno('semantico', 'return só faz sentido dentro de um método.', no.linha);
      }
      const metodo = metodos.get((pilha[pilha.length - 1] as Quadro).nome) as Metodo;
      if (no.expr === null) {
        if (metodo.tipo === 'int')
          throw new ErroInterno('semantico', 'Este método é int: faça return valor;', no.linha);
        throw new Retorno(null);
      }
      if (metodo.tipo === 'void')
        throw new ErroInterno(
          'semantico',
          'Um método void não devolve valor: use só return;',
          no.linha,
        );
      const r = av(no.expr);
      if (typeof r.valor !== 'number')
        throw new ErroInterno('semantico', 'O método int só devolve números inteiros.', no.linha);
      (pilha[pilha.length - 1] as Quadro).retorno = r.valor;
      emitir(
        no.linha,
        { tipo: 'retornar', valor: r.valor, leituras: r.leituras },
        `return ${r.texto} → devolve ${r.valor} para quem chamou. Logo depois o quadro deste método sai da pilha.`,
      );
      throw new Retorno(r.valor);
    }
    if (no.k === 'adecl') {
      if (mem.tem(no.nome) || mem.arrays.has(no.nome)) {
        throw new ErroInterno('semantico', `O nome "${no.nome}" já foi declarado.`, no.linha);
      }
      let valores: number[];
      if (no.itens) valores = no.itens.map((e) => inteiro(e, no.linha).v);
      else {
        const t = inteiro(no.tam as string, no.linha).v;
        if (t < 0 || t > 12) {
          throw new ErroInterno(
            'limite',
            'Neste laboratório o array tem entre 0 e 12 posições.',
            no.linha,
          );
        }
        valores = Array.from({ length: t }, () => 0);
      }
      if (valores.length > 12) {
        throw new ErroInterno(
          'limite',
          'Neste laboratório o array tem no máximo 12 posições.',
          no.linha,
        );
      }
      mem.arrays.set(no.nome, valores);
      mem.novoArray = no.nome;
      emitir(
        no.linha,
        { tipo: 'declarar', nome: no.nome, valor: valores.length, leituras: [] },
        `Cria o array "${no.nome}" com ${valores.length} posições, numeradas de 0 a ${Math.max(valores.length - 1, 0)}: [${valores.join(', ')}]. O tamanho de um array não muda depois de criado.`,
      );
      return;
    }
    if (no.k === 'aatrib') {
      const arr = mem.arrays.get(no.nome);
      if (!arr) {
        throw new ErroInterno(
          'semantico',
          `"${no.nome}" não é um array declarado. Crie com: int[] ${no.nome} = {1, 2, 3};`,
          no.linha,
        );
      }
      const ix = inteiro(no.idx, no.linha);
      if (ix.v < 0 || ix.v >= arr.length) {
        throw new ErroInterno(
          'semantico',
          `ArrayIndexOutOfBoundsException: a posição ${ix.v} não existe em ${no.nome} (tamanho ${arr.length}; posições válidas: 0 a ${arr.length - 1}).`,
          no.linha,
          {
            tipo: 'ArrayIndexOutOfBoundsException',
            msg: `Index ${ix.v} out of bounds for length ${arr.length}`,
          },
        );
      }
      const r = inteiro(no.expr, no.linha);
      const antigo = arr[ix.v] as number;
      const novo = no.op === '=' ? r.v : no.op === '+=' ? (antigo + r.v) | 0 : (antigo - r.v) | 0;
      arr[ix.v] = novo;
      mem.escrito = { nome: no.nome, i: ix.v };
      emitir(
        no.linha,
        {
          tipo: no.mais ? 'incrementar' : 'atribuir',
          nome: `${no.nome}[${ix.v}]`,
          valor: novo,
          leituras: [...ix.leituras, ...r.leituras],
        },
        `Troca ${no.nome}[${ix.v}]: era ${antigo}, agora é ${novo}.`,
      );
      return;
    }
    if (no.k === 'decl') {
      const r = av(no.expr);
      if (typeof r.valor !== 'number') {
        throw new ErroInterno(
          'semantico',
          'Uma variável int só guarda números inteiros.',
          no.linha,
        );
      }
      if (mem.tem(no.nome)) {
        throw new ErroInterno(
          'semantico',
          `A variável "${no.nome}" já foi declarada. Para mudar o valor, escreva só: ${no.nome} = valor;`,
          no.linha,
        );
      }
      mem.declarar(no.nome, r.valor);
      emitir(
        no.linha,
        { tipo: 'declarar', nome: no.nome, valor: r.valor, leituras: r.leituras },
        r.leituras.length
          ? `Cria o compartimento "${no.nome}" e guarda ${r.texto} = ${r.valor}.`
          : `Cria o compartimento "${no.nome}" e guarda o valor ${r.valor}.`,
        no.nome,
      );
    } else if (no.k === 'print') {
      const r = av(no.expr);
      saida.push(String(r.valor));
      emitir(
        no.linha,
        { tipo: 'imprimir', valor: r.valor, leituras: r.leituras },
        r.leituras.length
          ? `Calcula ${r.texto} = ${String(r.valor)} e mostra no console.`
          : `Mostra ${String(r.valor)} no console.`,
      );
    } else {
      if (!mem.tem(no.nome)) {
        throw new ErroInterno(
          'semantico',
          `A variável "${no.nome}" não existe. Declare primeiro com: int ${no.nome} = valor;`,
          no.linha,
        );
      }
      const r = av(no.expr);
      if (typeof r.valor !== 'number') {
        throw new ErroInterno(
          'semantico',
          'Uma variável int só guarda números inteiros.',
          no.linha,
        );
      }
      const antigo = mem.ler(no.nome);
      const novo =
        no.op === '=' ? r.valor : no.op === '+=' ? (antigo + r.valor) | 0 : (antigo - r.valor) | 0;
      mem.escrever(no.nome, novo);
      const leituras =
        no.op === '=' ? r.leituras : [no.nome, ...r.leituras.filter((x) => x !== no.nome)];
      emitir(
        no.linha,
        { tipo: no.mais ? 'incrementar' : 'atribuir', nome: no.nome, valor: novo, leituras },
        no.mais
          ? `${no.mais === 1 ? 'Incrementa' : 'Decrementa'} "${no.nome}": era ${antigo}, agora é ${novo}.`
          : `Troca o valor de "${no.nome}": era ${antigo}, agora é ${novo}.`,
        no.nome,
      );
    }
  }

  function bloco(nos: No[]) {
    mem.abrir();
    try {
      for (const no of nos) executarNo(no);
    } finally {
      mem.fechar();
    }
  }

  function executarNo(no: No) {
    if (
      no.k === 'decl' ||
      no.k === 'atrib' ||
      no.k === 'print' ||
      no.k === 'adecl' ||
      no.k === 'aatrib' ||
      no.k === 'ret' ||
      no.k === 'chamada' ||
      no.k === 'throw'
    ) {
      return simples(no);
    }
    if (no.k === 'try') {
      emitir(
        no.linha,
        { tipo: 'iniciar', valor: true, leituras: [] },
        'Entra no try: o código roda normalmente até alguma exceção ser lançada.',
      );
      let pendente: unknown = null;
      try {
        bloco(no.corpo);
      } catch (e) {
        if (e instanceof ErroInterno && e.exc) {
          anunciar(e);
          const exc = e.exc;
          const alvo = no.catches.find((c) => casaExcecao(c.tipo, exc.tipo));
          if (alvo) {
            excAtual = { tipo: exc.tipo, mensagem: exc.msg, fase: 'capturada' };
            emitir(
              alvo.linha,
              { tipo: 'capturar', valor: exc.tipo, leituras: [] },
              `O catch (${alvo.tipo} ${alvo.nome}) combina com ${exc.tipo}: ele captura a exceção e o programa continua.`,
            );
            excVars.set(alvo.nome, exc);
            try {
              bloco(alvo.corpo);
            } catch (e2) {
              pendente = e2;
            } finally {
              excVars.delete(alvo.nome);
            }
            excAtual = null;
          } else {
            pendente = e;
          }
        } else {
          pendente = e;
        }
      }
      if (no.fin) {
        emitir(
          no.fin.linha,
          { tipo: 'iniciar', valor: true, leituras: [] },
          'O bloco finally sempre executa: houve erro, não houve ou o try deu return.',
        );
        try {
          bloco(no.fin.corpo);
        } catch (e3) {
          pendente = e3;
        }
      }
      if (pendente === null) excAtual = null;
      if (pendente) throw pendente;
      return;
    }
    if (no.k === 'if') {
      const rotulos = no.ramos.map((r) =>
        r.cond === null ? 'senão' : `${r.linha === no.linha ? 'se' : 'senão se'} (${r.cond})`,
      );
      for (let i = 0; i < no.ramos.length; i++) {
        const ramo = no.ramos[i] as (typeof no.ramos)[number];
        if (ramo.cond === null) {
          decisaoAtual = {
            rotulos,
            escolhido: i,
            condicao: 'nenhuma condição anterior foi verdadeira',
            resultado: true,
          };
          emitir(
            ramo.linha,
            { tipo: 'condicao', valor: true, leituras: [] },
            'Nenhuma condição anterior foi verdadeira, então o bloco do senão executa.',
          );
          return bloco(ramo.corpo);
        }
        const c = condicao(ramo.cond, ramo.linha);
        decisaoAtual = {
          rotulos,
          escolhido: c.ok ? i : null,
          condicao: c.mostrado,
          resultado: c.ok,
        };
        emitir(
          ramo.linha,
          { tipo: 'condicao', valor: c.ok, leituras: c.leituras },
          `Testa ${c.mostrado} → ${c.ok ? 'verdadeiro: executa este bloco' : 'falso: pula este bloco'}.`,
        );
        if (c.ok) return bloco(ramo.corpo);
      }
      decisaoAtual = { ...(decisaoAtual as Decisao), escolhido: null };
      return;
    }
    // laços
    mem.abrir();
    try {
      let voltas = 0;
      const rotuloCond = no.cond;
      if (no.k === 'for' && no.init) {
        lacoAtual = { fase: 'inicio', condicao: rotuloCond, voltas };
        simples(no.init);
        const ultimo = snaps[snaps.length - 1] as Snapshot;
        ultimo.laco = lacoAtual;
        ultimo.explicacao = `Início do laço (roda uma única vez): ${ultimo.explicacao}`;
      }
      for (;;) {
        const c = condicao(no.cond, no.linha);
        lacoAtual = { fase: c.ok ? 'condicao' : 'fim', condicao: c.mostrado, voltas };
        emitir(
          no.linha,
          { tipo: 'condicao', valor: c.ok, leituras: c.leituras },
          c.ok
            ? `Testa ${c.mostrado} → verdadeiro: executa o corpo do laço (volta ${voltas + 1}).`
            : `Testa ${c.mostrado} → falso: o laço termina.`,
        );
        if (!c.ok) break;
        const antes = snaps.length;
        bloco(no.corpo);
        voltas++;
        iteracoes++;
        const ultimo = snaps[snaps.length - 1] as Snapshot;
        if (snaps.length > antes) ultimo.iteracoes = iteracoes;
        lacoAtual = { fase: 'corpo', condicao: c.mostrado, voltas };
        if (snaps.length > antes) ultimo.laco = lacoAtual;
        if (no.k === 'for' && no.atualiza) {
          lacoAtual = { fase: 'incremento', condicao: c.mostrado, voltas };
          simples(no.atualiza);
          (snaps[snaps.length - 1] as Snapshot).laco = lacoAtual;
        }
      }
    } finally {
      mem.fechar();
    }
  }

  try {
    const arvore = analisar(linhas, metodos);
    for (const no of arvore) executarNo(no);
  } catch (e) {
    if (e instanceof ErroInterno) {
      try {
        anunciar(e);
      } catch {
        /* limite de passos: segue com o erro original */
      }
      return {
        ok: false,
        erro: { linha: e.linha ?? linhaAtual, tipo: e.tipo, mensagem: e.message },
        snapshots: snaps,
      };
    }
    throw e;
  }
  return { ok: true, snapshots: snaps };
}
