/** Valores, operadores e funções embutidas do subconjunto de Python. */
export type Valor = unknown;
export type Nativa = (args: Valor[], kw: Map<string, Valor>) => Valor;

export class ErroPython extends Error {
  linha = 0;
  constructor(
    public tipo: string,
    mensagem: string,
  ) {
    super(`${tipo}: ${mensagem}`);
  }
}

const LIMITE_PASSOS = 3_000_000;
let passos = 0;
let profundidade = 0;
export const saida: string[] = [];

export function reiniciarExecucao(): void {
  passos = 0;
  profundidade = 0;
  saida.length = 0;
}
export function contar(): void {
  if (++passos > LIMITE_PASSOS)
    throw new ErroPython(
      'RuntimeError',
      'o programa fez operações demais; há um laço que nunca termina?',
    );
}

export const NAO_ACHADO = Symbol('nao-achado');

export class Escopo {
  vars = new Map<string, Valor>();
  constructor(public pai?: Escopo) {}
  ler(nome: string): Valor | typeof NAO_ACHADO {
    if (this.vars.has(nome)) return this.vars.get(nome);
    return this.pai ? this.pai.ler(nome) : NAO_ACHADO;
  }
}

export interface Parametro {
  nome: string;
  padrao: Valor | typeof NAO_ACHADO;
}

export class Funcao {
  constructor(
    public nome: string,
    public params: Parametro[],
    public corpo: (e: Escopo) => Valor,
    public escopo: Escopo,
  ) {}
}

/** Dicionário com chaves hashable (números, textos, None, tuplas). */
function chaveDe(k: Valor): unknown {
  if (Array.isArray(k)) return 'T:' + repr(k);
  if (typeof k === 'boolean') return Number(k);
  return k;
}
export class Dic {
  entradas = new Map<unknown, [Valor, Valor]>();
  get tamanho() {
    return this.entradas.size;
  }
  tem(k: Valor) {
    return this.entradas.has(chaveDe(k));
  }
  pegar(k: Valor) {
    return this.entradas.get(chaveDe(k))?.[1];
  }
  por(k: Valor, v: Valor) {
    const ch = chaveDe(k);
    const atual = this.entradas.get(ch);
    if (atual) atual[1] = v;
    else this.entradas.set(ch, [k, v]);
  }
  tirar(k: Valor) {
    return this.entradas.delete(chaveDe(k));
  }
  chaves(): Valor[] {
    return [...this.entradas.values()].map((e) => e[0]);
  }
  valores(): Valor[] {
    return [...this.entradas.values()].map((e) => e[1]);
  }
  itens(): Valor[] {
    return [...this.entradas.values()].map((e) => [e[0], e[1]]);
  }
}
export class Conj {
  d = new Dic();
  add(v: Valor) {
    this.d.por(v, true);
  }
  tem(v: Valor) {
    return this.d.tem(v);
  }
  itens(): Valor[] {
    return this.d.chaves();
  }
  get tamanho() {
    return this.d.tamanho;
  }
}

export function nomeDoTipo(v: Valor): string {
  if (v === null || v === undefined) return 'NoneType';
  if (typeof v === 'boolean') return 'bool';
  if (typeof v === 'number') return Number.isInteger(v) ? 'int' : 'float';
  if (typeof v === 'string') return 'str';
  if (Array.isArray(v)) return 'list';
  if (v instanceof Dic) return 'dict';
  if (v instanceof Conj) return 'set';
  return 'function';
}

function fmtNum(n: number): string {
  if (Number.isNaN(n)) return 'nan';
  if (n === Infinity) return 'inf';
  if (n === -Infinity) return '-inf';
  return String(n);
}

export function repr(v: Valor): string {
  if (v === null || v === undefined) return 'None';
  if (typeof v === 'boolean') return v ? 'True' : 'False';
  if (typeof v === 'number') return fmtNum(v);
  if (typeof v === 'string') {
    const aspa = v.includes("'") && !v.includes('"') ? '"' : "'";
    const corpo = v
      .replace(/\\/g, '\\\\')
      .replace(/\n/g, '\\n')
      .replace(/\t/g, '\\t')
      .replace(new RegExp(aspa, 'g'), '\\' + aspa);
    return aspa + corpo + aspa;
  }
  if (Array.isArray(v)) return '[' + v.map(repr).join(', ') + ']';
  if (v instanceof Dic)
    return (
      '{' +
      v
        .itens()
        .map((p) => `${repr((p as Valor[])[0])}: ${repr((p as Valor[])[1])}`)
        .join(', ') +
      '}'
    );
  if (v instanceof Conj)
    return v.tamanho === 0 ? 'set()' : '{' + v.itens().map(repr).join(', ') + '}';
  if (v instanceof Funcao) return `<function ${v.nome}>`;
  return '<função embutida>';
}
export const str = (v: Valor): string => (typeof v === 'string' ? v : repr(v));

export function verdadeiro(v: Valor): boolean {
  if (v === null || v === undefined || v === false || v === 0 || v === '') return false;
  if (Array.isArray(v)) return v.length > 0;
  if (v instanceof Dic || v instanceof Conj) return v.tamanho > 0;
  return true;
}

export function igual(a: Valor, b: Valor): boolean {
  if (a === b) return true;
  if (typeof a === 'boolean' && typeof b === 'number') return Number(a) === b;
  if (typeof a === 'number' && typeof b === 'boolean') return a === Number(b);
  if (Array.isArray(a) && Array.isArray(b))
    return a.length === b.length && a.every((x, i) => igual(x, b[i]));
  if (a instanceof Dic && b instanceof Dic)
    return (
      a.tamanho === b.tamanho &&
      a
        .itens()
        .every(
          (p) => b.tem((p as Valor[])[0]) && igual(b.pegar((p as Valor[])[0]), (p as Valor[])[1]),
        )
    );
  if (a instanceof Conj && b instanceof Conj)
    return a.tamanho === b.tamanho && a.itens().every((x) => b.tem(x));
  return false;
}

function comparavel(a: Valor): a is number | string | boolean | Valor[] {
  return (
    typeof a === 'number' || typeof a === 'string' || typeof a === 'boolean' || Array.isArray(a)
  );
}

/** Devolve negativo, zero ou positivo, como o "cmp" clássico. */
export function comparar(a: Valor, b: Valor, op = '<'): number {
  if (
    (typeof a === 'number' || typeof a === 'boolean') &&
    (typeof b === 'number' || typeof b === 'boolean')
  )
    return Number(a) - Number(b);
  if (typeof a === 'string' && typeof b === 'string') return a < b ? -1 : a > b ? 1 : 0;
  if (Array.isArray(a) && Array.isArray(b)) {
    for (let i = 0; i < Math.min(a.length, b.length); i++) {
      const c = comparar(a[i], b[i], op);
      if (c !== 0) return c;
    }
    return a.length - b.length;
  }
  void comparavel;
  throw new ErroPython(
    'TypeError',
    `'${op}' não é suportado entre instâncias de '${nomeDoTipo(a)}' e '${nomeDoTipo(b)}'`,
  );
}

function tipoOperando(op: string, a: Valor, b: Valor): ErroPython {
  return new ErroPython(
    'TypeError',
    `operandos incompatíveis para ${op}: '${nomeDoTipo(a)}' e '${nomeDoTipo(b)}'`,
  );
}
const ehNum = (v: Valor): v is number | boolean => typeof v === 'number' || typeof v === 'boolean';

export function somar(a: Valor, b: Valor): Valor {
  if (ehNum(a) && ehNum(b)) return Number(a) + Number(b);
  if (typeof a === 'string' && typeof b === 'string') return a + b;
  if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b];
  throw tipoOperando('+', a, b);
}
export function subtrair(a: Valor, b: Valor): Valor {
  if (ehNum(a) && ehNum(b)) return Number(a) - Number(b);
  if (a instanceof Conj && b instanceof Conj) {
    const r = new Conj();
    for (const x of a.itens()) if (!b.tem(x)) r.add(x);
    return r;
  }
  throw tipoOperando('-', a, b);
}
export function multiplicar(a: Valor, b: Valor): Valor {
  if (ehNum(a) && ehNum(b)) return Number(a) * Number(b);
  if (typeof a === 'string' && ehNum(b)) return a.repeat(Math.max(0, Number(b)));
  if (ehNum(a) && typeof b === 'string') return b.repeat(Math.max(0, Number(a)));
  if (Array.isArray(a) && ehNum(b)) {
    const r: Valor[] = [];
    for (let i = 0; i < Number(b); i++) r.push(...a);
    return r;
  }
  throw tipoOperando('*', a, b);
}
export function dividir(a: Valor, b: Valor): Valor {
  if (!ehNum(a) || !ehNum(b)) throw tipoOperando('/', a, b);
  if (Number(b) === 0) throw new ErroPython('ZeroDivisionError', 'divisão por zero');
  return Number(a) / Number(b);
}
export function divisaoInteira(a: Valor, b: Valor): Valor {
  if (!ehNum(a) || !ehNum(b)) throw tipoOperando('//', a, b);
  if (Number(b) === 0) throw new ErroPython('ZeroDivisionError', 'divisão inteira por zero');
  return Math.floor(Number(a) / Number(b));
}
export function resto(a: Valor, b: Valor): Valor {
  if (!ehNum(a) || !ehNum(b)) throw tipoOperando('%', a, b);
  const x = Number(a);
  const y = Number(b);
  if (y === 0) throw new ErroPython('ZeroDivisionError', 'módulo por zero');
  const r = x % y;
  return r !== 0 && r < 0 !== y < 0 ? r + y : r;
}
export function potencia(a: Valor, b: Valor): Valor {
  if (!ehNum(a) || !ehNum(b)) throw tipoOperando('**', a, b);
  return Number(a) ** Number(b);
}

export function contem(cont: Valor, item: Valor): boolean {
  if (typeof cont === 'string') {
    if (typeof item !== 'string')
      throw new ErroPython('TypeError', "'in <str>' exige um texto à esquerda");
    return cont.includes(item);
  }
  if (Array.isArray(cont)) return cont.some((x) => igual(x, item));
  if (cont instanceof Dic || cont instanceof Conj) return cont.tem(item);
  throw new ErroPython('TypeError', `o objeto do tipo '${nomeDoTipo(cont)}' não aceita 'in'`);
}

export function iterar(v: Valor): Valor[] {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string') return [...v];
  if (v instanceof Dic) return v.chaves();
  if (v instanceof Conj) return v.itens();
  throw new ErroPython('TypeError', `o objeto do tipo '${nomeDoTipo(v)}' não é iterável`);
}

function indiceValido(n: number, tam: number, nome: string): number {
  const i = n < 0 ? n + tam : n;
  if (i < 0 || i >= tam) throw new ErroPython('IndexError', `índice de ${nome} fora do intervalo`);
  return i;
}

export function pegarItem(obj: Valor, idx: Valor): Valor {
  if (Array.isArray(obj) || typeof obj === 'string') {
    if (!ehNum(idx)) throw new ErroPython('TypeError', 'os índices precisam ser inteiros');
    const i = indiceValido(Number(idx), obj.length, typeof obj === 'string' ? 'texto' : 'lista');
    return Array.isArray(obj) ? obj[i] : obj.charAt(i);
  }
  if (obj instanceof Dic) {
    if (!obj.tem(idx)) throw new ErroPython('KeyError', repr(idx));
    return obj.pegar(idx);
  }
  throw new ErroPython('TypeError', `o objeto do tipo '${nomeDoTipo(obj)}' não aceita índices`);
}

export function porItem(obj: Valor, idx: Valor, v: Valor): void {
  if (Array.isArray(obj)) {
    if (!ehNum(idx)) throw new ErroPython('TypeError', 'os índices precisam ser inteiros');
    obj[indiceValido(Number(idx), obj.length, 'lista')] = v;
    return;
  }
  if (obj instanceof Dic) {
    obj.por(idx, v);
    return;
  }
  throw new ErroPython(
    'TypeError',
    `o objeto do tipo '${nomeDoTipo(obj)}' não aceita atribuição por índice`,
  );
}

export function fatia(obj: Valor, a: Valor, b: Valor, passo: Valor): Valor {
  if (!Array.isArray(obj) && typeof obj !== 'string')
    throw new ErroPython('TypeError', `o objeto do tipo '${nomeDoTipo(obj)}' não aceita fatias`);
  const n = obj.length;
  const p = passo === null || passo === undefined ? 1 : Number(passo);
  if (p === 0) throw new ErroPython('ValueError', 'o passo da fatia não pode ser zero');
  const aj = (v: Valor, min: number, max: number) => {
    const x = Number(v);
    return Math.min(Math.max(x < 0 ? x + n : x, min), max);
  };
  const nulo = (v: Valor) => v === null || v === undefined;
  const ini = p > 0 ? (nulo(a) ? 0 : aj(a, 0, n)) : nulo(a) ? n - 1 : aj(a, -1, n - 1);
  const fim = p > 0 ? (nulo(b) ? n : aj(b, 0, n)) : nulo(b) ? -1 : aj(b, -1, n - 1);
  const idx: number[] = [];
  for (let i = ini; p > 0 ? i < fim : i > fim; i += p) idx.push(i);
  return Array.isArray(obj) ? idx.map((i) => obj[i]) : idx.map((i) => obj.charAt(i)).join('');
}

// ---------- formatação ----------

export function formatar(v: Valor, spec: string): string {
  if (spec === '') return str(v);
  const m = /^(?:(.)?([<>^=]))?([+-])?(0)?(\d+)?(,)?(?:\.(\d+))?([dfsx%e]?)$/.exec(spec);
  if (!m) throw new ErroPython('ValueError', `formato inválido: "${spec}"`);
  const [, preench, alinha, sinal, zero, larg, virgula, prec, tipo] = m;
  let corpo: string;
  let numerico = false;
  if (tipo === 'f' || tipo === '%' || tipo === 'e') {
    if (!ehNum(v)) throw new ErroPython('ValueError', `formato "${tipo}" exige um número`);
    const x = Number(v) * (tipo === '%' ? 100 : 1);
    corpo = tipo === 'e' ? x.toExponential(Number(prec ?? 6)) : x.toFixed(Number(prec ?? 6));
    if (tipo === '%') corpo += '%';
    numerico = true;
  } else if (tipo === 'd' || tipo === 'x') {
    if (!ehNum(v)) throw new ErroPython('ValueError', `formato "${tipo}" exige um número`);
    corpo = Math.trunc(Number(v)).toString(tipo === 'x' ? 16 : 10);
    numerico = true;
  } else if (ehNum(v) && typeof v !== 'boolean') {
    corpo = prec !== undefined ? Number(v).toFixed(Number(prec)) : str(v);
    numerico = true;
  } else {
    corpo = str(v);
    if (prec !== undefined) corpo = corpo.slice(0, Number(prec));
  }
  if (numerico && virgula) {
    const [inteiro = '', dec] = corpo.replace('-', '').split('.');
    const grupo = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    corpo = (corpo.startsWith('-') ? '-' : '') + grupo + (dec !== undefined ? '.' + dec : '');
  }
  if (numerico && sinal === '+' && !corpo.startsWith('-')) corpo = '+' + corpo;
  const largura = Number(larg ?? 0);
  if (corpo.length >= largura) return corpo;
  const falta = largura - corpo.length;
  if (zero && numerico && !alinha) {
    const s = /^[+-]/.test(corpo) ? corpo.charAt(0) : '';
    return s + '0'.repeat(falta) + corpo.slice(s.length);
  }
  const f = preench ?? (zero ? '0' : ' ');
  const a = alinha ?? (numerico ? '>' : '<');
  if (a === '<') return corpo + f.repeat(falta);
  if (a === '^') return f.repeat(Math.floor(falta / 2)) + corpo + f.repeat(Math.ceil(falta / 2));
  return f.repeat(falta) + corpo;
}

// ---------- chamadas ----------

export function chamar(f: Valor, args: Valor[], kw: Map<string, Valor> = new Map()): Valor {
  contar();
  if (f instanceof Funcao) {
    if (++profundidade > 150) {
      profundidade = 0;
      throw new ErroPython('RecursionError', 'recursão profunda demais; falta o caso-base?');
    }
    try {
      const e = new Escopo(f.escopo);
      if (args.length > f.params.length)
        throw new ErroPython('TypeError', `${f.nome}() recebeu argumentos demais`);
      f.params.forEach((p, i) => {
        if (i < args.length) e.vars.set(p.nome, args[i]);
        else if (kw.has(p.nome)) e.vars.set(p.nome, kw.get(p.nome));
        else if (p.padrao !== NAO_ACHADO) e.vars.set(p.nome, p.padrao);
        else throw new ErroPython('TypeError', `${f.nome}() precisa do argumento '${p.nome}'`);
      });
      return f.corpo(e);
    } finally {
      if (profundidade > 0) profundidade--;
    }
  }
  if (typeof f === 'function') return (f as Nativa)(args, kw);
  throw new ErroPython('TypeError', `o objeto do tipo '${nomeDoTipo(f)}' não pode ser chamado`);
}

function numero(v: Valor, nome: string): number {
  if (!ehNum(v))
    throw new ErroPython('TypeError', `${nome}() exige um número, recebeu '${nomeDoTipo(v)}'`);
  return Number(v);
}

function arredondar(x: number, casas: number): number {
  const f = 10 ** casas;
  const y = x * f;
  const r = Math.round(y);
  const exato = Math.abs(y % 1) === 0.5;
  const par = exato ? 2 * Math.round(y / 2) : r;
  return par / f;
}

function chaveOrdem(kw: Map<string, Valor>): ((v: Valor) => Valor) | null {
  const k = kw.get('key');
  return k === undefined || k === null ? null : (v) => chamar(k, [v]);
}
function ordenar(itens: Valor[], kw: Map<string, Valor>): Valor[] {
  const key = chaveOrdem(kw);
  const rev = verdadeiro(kw.get('reverse'));
  const pares = itens.map((v) => ({ v, k: key ? key(v) : v }));
  pares.sort((x, y) => (rev ? comparar(y.k, x.k) : comparar(x.k, y.k)));
  return pares.map((p) => p.v);
}

function paraInt(v: Valor): number {
  if (typeof v === 'string') {
    const t = v.trim();
    if (!/^[+-]?\d+$/.test(t))
      throw new ErroPython('ValueError', `literal inválido para int() na base 10: ${repr(v)}`);
    return Number(t);
  }
  return Math.trunc(numero(v, 'int'));
}
function paraFloat(v: Valor): number {
  if (typeof v === 'string') {
    const t = v.trim();
    if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t))
      throw new ErroPython('ValueError', `não foi possível converter o texto em float: ${repr(v)}`);
    return Number(t);
  }
  return numero(v, 'float');
}

export const EMBUTIDAS: Record<string, Nativa> = {
  print: (args, kw) => {
    const sep = kw.has('sep') ? str(kw.get('sep')) : ' ';
    const fim = kw.has('end') ? str(kw.get('end')) : '\n';
    const linha = args.map(str).join(sep) + fim;
    if (saida.length < 200) saida.push(linha.endsWith('\n') ? linha.slice(0, -1) : linha);
    return null;
  },
  len: ([x]) => {
    if (typeof x === 'string' || Array.isArray(x)) return x.length;
    if (x instanceof Dic || x instanceof Conj) return x.tamanho;
    throw new ErroPython('TypeError', `o objeto do tipo '${nomeDoTipo(x)}' não tem len()`);
  },
  range: (args) => {
    const [a, b, c] = args.map((x) => numero(x, 'range'));
    const ini = args.length >= 2 ? (a ?? 0) : 0;
    const fim = args.length >= 2 ? (b ?? 0) : (a ?? 0);
    const passo = args.length >= 3 ? (c ?? 1) : 1;
    if (passo === 0) throw new ErroPython('ValueError', 'o passo de range() não pode ser zero');
    const r: number[] = [];
    for (let i = ini; passo > 0 ? i < fim : i > fim; i += passo) {
      r.push(i);
      if (r.length > 2_000_000) throw new ErroPython('MemoryError', 'range() grande demais');
    }
    return r;
  },
  int: ([x]) => (x === undefined ? 0 : paraInt(x)),
  float: ([x]) => (x === undefined ? 0 : paraFloat(x)),
  str: ([x]) => (x === undefined ? '' : str(x)),
  bool: ([x]) => verdadeiro(x),
  abs: ([x]) => Math.abs(numero(x, 'abs')),
  repr: ([x]) => repr(x),
  list: ([x]) => (x === undefined ? [] : [...iterar(x)]),
  tuple: ([x]) => (x === undefined ? [] : [...iterar(x)]),
  set: ([x]) => {
    const s = new Conj();
    if (x !== undefined) for (const v of iterar(x)) s.add(v);
    return s;
  },
  dict: ([x], kw) => {
    const d = new Dic();
    if (x !== undefined) for (const p of iterar(x)) d.por((p as Valor[])[0], (p as Valor[])[1]);
    for (const [k, v] of kw) d.por(k, v);
    return d;
  },
  sorted: ([x], kw) => ordenar([...iterar(x)], kw),
  reversed: ([x]) => [...iterar(x)].reverse(),
  sum: ([x, ini]) => iterar(x).reduce((s: Valor, v) => somar(s, v), ini ?? 0),
  min: (args, kw) => extremo(args, kw, -1, 'min'),
  max: (args, kw) => extremo(args, kw, 1, 'max'),
  enumerate: ([x, ini]) => iterar(x).map((v, i) => [i + (ini === undefined ? 0 : Number(ini)), v]),
  zip: (args) => {
    const listas = args.map(iterar);
    const n = Math.min(...listas.map((l) => l.length));
    return Array.from({ length: listas.length === 0 ? 0 : n }, (_, i) => listas.map((l) => l[i]));
  },
  round: ([x, n]) => {
    const v = numero(x, 'round');
    return n === undefined || n === null ? arredondar(v, 0) : arredondar(v, Number(n));
  },
  any: ([x]) => iterar(x).some(verdadeiro),
  all: ([x]) => iterar(x).every(verdadeiro),
  map: ([f, x]) => iterar(x).map((v) => chamar(f, [v])),
  filter: ([f, x]) => iterar(x).filter((v) => verdadeiro(f === null ? v : chamar(f, [v]))),
  chr: ([x]) => String.fromCodePoint(numero(x, 'chr')),
  ord: ([x]) => {
    if (typeof x !== 'string' || [...x].length !== 1)
      throw new ErroPython('TypeError', 'ord() espera um único caractere');
    return x.codePointAt(0) ?? 0;
  },
  divmod: ([a, b]) => [divisaoInteira(a, b), resto(a, b)],
  pow: ([a, b]) => potencia(a, b),
  isinstance: ([x, t]) => {
    const tipos = Array.isArray(t) ? t : [t];
    return tipos.some((tp) => {
      const nome = Object.entries(EMBUTIDAS).find(([, f]) => f === tp)?.[0];
      if (nome === 'int') return typeof x === 'number' && Number.isInteger(x);
      if (nome === 'float') return typeof x === 'number';
      if (nome === 'str') return typeof x === 'string';
      if (nome === 'bool') return typeof x === 'boolean';
      if (nome === 'list' || nome === 'tuple') return Array.isArray(x);
      if (nome === 'dict') return x instanceof Dic;
      if (nome === 'set') return x instanceof Conj;
      return false;
    });
  },
};

function extremo(args: Valor[], kw: Map<string, Valor>, sinal: 1 | -1, nome: string): Valor {
  const itens = args.length === 1 ? iterar(args[0]) : args;
  if (itens.length === 0) {
    if (kw.has('default')) return kw.get('default');
    throw new ErroPython('ValueError', `${nome}() recebeu uma sequência vazia`);
  }
  const key = chaveOrdem(kw);
  let melhor = itens[0];
  let kMelhor = key ? key(melhor) : melhor;
  for (const v of itens.slice(1)) {
    const k = key ? key(v) : v;
    if (comparar(k, kMelhor) * sinal > 0) {
      melhor = v;
      kMelhor = k;
    }
  }
  return melhor;
}

// ---------- métodos ----------

function aplicarFormato(modelo: string, args: Valor[], kw: Map<string, Valor>): string {
  let auto = 0;
  return modelo.replace(
    /\{\{|\}\}|\{([^{}:!]*)(?:![rs])?(?::([^{}]*))?\}/g,
    (m, campo: string, spec: string) => {
      if (m === '{{') return '{';
      if (m === '}}') return '}';
      const nome = campo ?? '';
      const v = nome === '' ? args[auto++] : /^\d+$/.test(nome) ? args[Number(nome)] : kw.get(nome);
      return formatar(v, spec ?? '');
    },
  );
}

function metodoTexto(s: string, nome: string): Nativa | undefined {
  const apara = (args: Valor[]) => (typeof args[0] === 'string' ? args[0] : null);
  const tira = (args: Valor[], esq: boolean, dir: boolean) => {
    const cs = apara(args);
    let i = 0;
    let j = s.length;
    const alvo = (c: string) => (cs === null ? /\s/.test(c) : cs.includes(c));
    while (esq && i < j && alvo(s.charAt(i))) i++;
    while (dir && j > i && alvo(s.charAt(j - 1))) j--;
    return s.slice(i, j);
  };
  const t: Record<string, Nativa> = {
    upper: () => s.toUpperCase(),
    lower: () => s.toLowerCase(),
    strip: (a) => tira(a, true, true),
    lstrip: (a) => tira(a, true, false),
    rstrip: (a) => tira(a, false, true),
    capitalize: () => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(),
    title: () =>
      s
        .toLowerCase()
        .replace(/(^|[^\p{L}])(\p{L})/gu, (_m, a: string, b: string) => a + b.toUpperCase()),
    split: ([sep, max]) => {
      if (sep === undefined || sep === null) return s.trim() === '' ? [] : s.trim().split(/\s+/);
      if (sep === '') throw new ErroPython('ValueError', 'separador vazio');
      const partes = s.split(String(sep));
      if (max === undefined || Number(max) < 0 || partes.length - 1 <= Number(max)) return partes;
      return [...partes.slice(0, Number(max)), partes.slice(Number(max)).join(String(sep))];
    },
    splitlines: () => (s === '' ? [] : s.split(/\r?\n/)),
    join: ([x]) =>
      iterar(x)
        .map((v) => {
          if (typeof v !== 'string') throw new ErroPython('TypeError', 'join() exige textos');
          return v;
        })
        .join(s),
    replace: ([a, b, n]) => {
      const de = String(a);
      if (n === undefined) return s.split(de).join(String(b));
      let r = s;
      let feitos = 0;
      let pos = 0;
      let saidaTxt = '';
      while (feitos < Number(n)) {
        const k = r.indexOf(de, pos);
        if (k < 0) break;
        saidaTxt += r.slice(pos, k) + String(b);
        pos = k + de.length;
        feitos++;
      }
      r = saidaTxt + r.slice(pos);
      return r;
    },
    startswith: ([p]) =>
      Array.isArray(p) ? p.some((x) => s.startsWith(String(x))) : s.startsWith(String(p)),
    endswith: ([p]) =>
      Array.isArray(p) ? p.some((x) => s.endsWith(String(x))) : s.endsWith(String(p)),
    find: ([x]) => s.indexOf(String(x)),
    index: ([x]) => {
      const k = s.indexOf(String(x));
      if (k < 0) throw new ErroPython('ValueError', 'substring não encontrada');
      return k;
    },
    count: ([x]) => (String(x) === '' ? s.length + 1 : s.split(String(x)).length - 1),
    isdigit: () => /^\d+$/.test(s),
    isalpha: () => /^\p{L}+$/u.test(s),
    isalnum: () => /^[\p{L}\p{N}]+$/u.test(s),
    isupper: () => s !== s.toLowerCase() && s === s.toUpperCase(),
    islower: () => s !== s.toUpperCase() && s === s.toLowerCase(),
    isspace: () => /^\s+$/.test(s),
    zfill: ([n]) => {
      const sinal = /^[+-]/.test(s) ? s.charAt(0) : '';
      return sinal + s.slice(sinal.length).padStart(Number(n) - sinal.length, '0');
    },
    ljust: ([n, f]) => s.padEnd(Number(n), f === undefined ? ' ' : String(f)),
    rjust: ([n, f]) => s.padStart(Number(n), f === undefined ? ' ' : String(f)),
    center: ([n, f]) => formatar(s, `${f === undefined ? '' : String(f)}^${Number(n)}`),
    format: (a, kw) => aplicarFormato(s, a, kw),
  };
  return t[nome];
}

function metodoLista(l: Valor[], nome: string): Nativa | undefined {
  const t: Record<string, Nativa> = {
    append: ([x]) => {
      l.push(x);
      return null;
    },
    extend: ([x]) => {
      l.push(...iterar(x));
      return null;
    },
    pop: ([i]) => {
      if (l.length === 0) throw new ErroPython('IndexError', 'pop de lista vazia');
      const k = i === undefined ? l.length - 1 : indiceValido(Number(i), l.length, 'lista');
      return l.splice(k, 1)[0];
    },
    insert: ([i, x]) => {
      let k = Number(i);
      if (k < 0) k = Math.max(0, k + l.length);
      l.splice(Math.min(k, l.length), 0, x);
      return null;
    },
    remove: ([x]) => {
      const k = l.findIndex((v) => igual(v, x));
      if (k < 0) throw new ErroPython('ValueError', 'valor não está na lista');
      l.splice(k, 1);
      return null;
    },
    index: ([x]) => {
      const k = l.findIndex((v) => igual(v, x));
      if (k < 0) throw new ErroPython('ValueError', 'valor não está na lista');
      return k;
    },
    count: ([x]) => l.filter((v) => igual(v, x)).length,
    sort: (_a, kw) => {
      const o = ordenar([...l], kw);
      l.splice(0, l.length, ...o);
      return null;
    },
    reverse: () => {
      l.reverse();
      return null;
    },
    copy: () => [...l],
    clear: () => {
      l.length = 0;
      return null;
    },
  };
  return t[nome];
}

function metodoDic(d: Dic, nome: string): Nativa | undefined {
  const t: Record<string, Nativa> = {
    get: ([k, padrao]) => (d.tem(k) ? d.pegar(k) : (padrao ?? null)),
    keys: () => d.chaves(),
    values: () => d.valores(),
    items: () => d.itens(),
    pop: ([k, padrao]) => {
      if (!d.tem(k)) {
        if (padrao !== undefined) return padrao;
        throw new ErroPython('KeyError', repr(k));
      }
      const v = d.pegar(k);
      d.tirar(k);
      return v;
    },
    update: ([o]) => {
      if (o instanceof Dic) for (const p of o.itens()) d.por((p as Valor[])[0], (p as Valor[])[1]);
      return null;
    },
    setdefault: ([k, padrao]) => {
      if (!d.tem(k)) d.por(k, padrao ?? null);
      return d.pegar(k);
    },
    copy: () => {
      const n = new Dic();
      for (const p of d.itens()) n.por((p as Valor[])[0], (p as Valor[])[1]);
      return n;
    },
    clear: () => {
      d.entradas.clear();
      return null;
    },
  };
  return t[nome];
}

function metodoConj(c: Conj, nome: string): Nativa | undefined {
  const t: Record<string, Nativa> = {
    add: ([x]) => {
      c.add(x);
      return null;
    },
    discard: ([x]) => {
      c.d.tirar(x);
      return null;
    },
    remove: ([x]) => {
      if (!c.d.tirar(x)) throw new ErroPython('KeyError', repr(x));
      return null;
    },
    union: ([o]) => {
      const r = new Conj();
      for (const x of [...c.itens(), ...iterar(o)]) r.add(x);
      return r;
    },
    intersection: ([o]) => {
      const r = new Conj();
      const outro = [...iterar(o)];
      for (const x of c.itens()) if (outro.some((y) => igual(x, y))) r.add(x);
      return r;
    },
    difference: ([o]) => {
      const r = new Conj();
      const outro = [...iterar(o)];
      for (const x of c.itens()) if (!outro.some((y) => igual(x, y))) r.add(x);
      return r;
    },
  };
  return t[nome];
}

export function atributo(obj: Valor, nome: string): Valor {
  let m: Nativa | undefined;
  if (typeof obj === 'string') m = metodoTexto(obj, nome);
  else if (Array.isArray(obj)) m = metodoLista(obj, nome);
  else if (obj instanceof Dic) m = metodoDic(obj, nome);
  else if (obj instanceof Conj) m = metodoConj(obj, nome);
  if (!m)
    throw new ErroPython(
      'AttributeError',
      `o objeto do tipo '${nomeDoTipo(obj)}' não tem o método '${nome}'`,
    );
  return m;
}
