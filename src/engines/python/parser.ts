/** Compila um subconjunto de Python em funções JavaScript (sem eval): expressões e comandos. */
import { ErroSintaxe, tokenizar, type Token } from './lexer';
import {
  atributo,
  chamar,
  comparar,
  Conj,
  contar,
  contem,
  dividir,
  divisaoInteira,
  Dic,
  EMBUTIDAS,
  ErroPython,
  Escopo,
  fatia,
  formatar,
  Funcao,
  igual,
  iterar,
  multiplicar,
  NAO_ACHADO,
  type Parametro,
  pegarItem,
  porItem,
  potencia,
  repr,
  resto,
  somar,
  str,
  subtrair,
  type Valor,
  verdadeiro,
} from './valores';

type Expr = (s: Escopo) => Valor;
interface Sinal {
  tipo: 'break' | 'continue' | 'return';
  valor?: Valor;
}
type Comando = (s: Escopo) => Sinal | undefined;
interface Nodo {
  ev: Expr;
  atribuir?: (s: Escopo, v: Valor) => void;
  nome?: string;
}

const PALAVRAS = new Set([
  'if',
  'elif',
  'else',
  'for',
  'while',
  'in',
  'not',
  'and',
  'or',
  'is',
  'def',
  'return',
  'pass',
  'break',
  'continue',
  'lambda',
  'True',
  'False',
  'None',
  'assert',
  'global',
  'nonlocal',
]);
const NAO_SUPORTADAS = new Set([
  'class',
  'try',
  'except',
  'raise',
  'import',
  'from',
  'with',
  'yield',
  'del',
  'async',
  'await',
  'finally',
]);
const BREAK: Sinal = { tipo: 'break' };
const CONTINUE: Sinal = { tipo: 'continue' };

const OPS_ARIT: Record<string, (a: Valor, b: Valor) => Valor> = {
  '+': somar,
  '-': subtrair,
  '*': multiplicar,
  '/': dividir,
  '//': divisaoInteira,
  '%': resto,
  '**': potencia,
};

class Parser {
  private p = 0;
  constructor(private tokens: Token[]) {}

  private get atual(): Token {
    return this.tokens[this.p] ?? { t: 'fim', v: '', linha: 0 };
  }
  private erro(msg: string): never {
    throw new ErroSintaxe(msg, this.atual.linha);
  }
  private tp(): string {
    return this.tokens[this.p]?.t ?? 'fim';
  }
  private ehOp(v: string): boolean {
    return this.atual.t === 'op' && this.atual.v === v;
  }
  private ehNome(v: string): boolean {
    return this.atual.t === 'nome' && this.atual.v === v;
  }
  private comerOp(v: string): boolean {
    if (this.ehOp(v)) {
      this.p++;
      return true;
    }
    return false;
  }
  private comerNome(v: string): boolean {
    if (this.ehNome(v)) {
      this.p++;
      return true;
    }
    return false;
  }
  private exigirOp(v: string): void {
    if (!this.comerOp(v)) this.erro(`esperava "${v}"`);
  }
  private exigirNome(): string {
    if (this.atual.t !== 'nome' || PALAVRAS.has(this.atual.v)) this.erro('esperava um nome');
    return this.tokens[this.p++]?.v ?? '';
  }

  // ---------- programa e blocos ----------
  programa(): Comando {
    const cmds: Comando[] = [];
    while (this.atual.t !== 'fim') {
      if (this.atual.t === 'nl') {
        this.p++;
        continue;
      }
      cmds.push(...this.comando());
    }
    return bloco(cmds);
  }

  private bloco(): Comando {
    this.exigirOp(':');
    if (this.atual.t !== 'nl') return bloco(this.linhaSimples());
    this.p++;
    if (this.tokens[this.p]?.t !== 'indent') this.erro('esperava um bloco indentado');
    this.p++;
    const cmds: Comando[] = [];
    while (this.tp() !== 'dedent' && this.tp() !== 'fim') {
      if (this.tp() === 'nl') {
        this.p++;
        continue;
      }
      cmds.push(...this.comando());
    }
    if (this.tp() === 'dedent') this.p++;
    return bloco(cmds);
  }

  private comando(): Comando[] {
    const t = this.atual;
    if (t.t === 'nome' && NAO_SUPORTADAS.has(t.v))
      throw new ErroSintaxe(
        `"${t.v}" ainda não é suportado neste interpretador de Python`,
        t.linha,
      );
    if (t.t === 'nome') {
      if (t.v === 'if') return [comLinha(this.se(), t.linha)];
      if (t.v === 'while') return [comLinha(this.enquanto(), t.linha)];
      if (t.v === 'for') return [comLinha(this.para(), t.linha)];
      if (t.v === 'def') return [comLinha(this.definir(), t.linha)];
    }
    return this.linhaSimples();
  }

  private linhaSimples(): Comando[] {
    const cmds: Comando[] = [];
    for (;;) {
      const linha = this.atual.linha;
      cmds.push(comLinha(this.simples(), linha));
      if (!this.comerOp(';')) break;
      if (this.tp() === 'nl') break;
    }
    if (this.tp() === 'nl') this.p++;
    else if (this.tp() !== 'fim' && this.tp() !== 'dedent') this.erro('comando inesperado');
    return cmds;
  }

  private se(): Comando {
    this.p++;
    const cond = this.expr().ev;
    const entao = this.bloco();
    let senao: Comando | undefined;
    if (this.ehNome('elif')) senao = this.se();
    else if (this.comerNome('else')) senao = this.bloco();
    return (s) => (verdadeiro(cond(s)) ? entao(s) : senao?.(s));
  }

  private enquanto(): Comando {
    this.p++;
    const cond = this.expr().ev;
    const corpo = this.bloco();
    return (s) => {
      while (verdadeiro(cond(s))) {
        contar();
        const r = corpo(s);
        if (r?.tipo === 'break') break;
        if (r?.tipo === 'return') return r;
      }
      return undefined;
    };
  }

  private para(): Comando {
    this.p++;
    const alvo = this.alvosFor();
    if (!this.comerNome('in')) this.erro('esperava "in"');
    const fonte = this.listaExpr().ev;
    const corpo = this.bloco();
    return (s) => {
      for (const item of iterar(fonte(s))) {
        contar();
        alvo(s, item);
        const r = corpo(s);
        if (r?.tipo === 'break') break;
        if (r?.tipo === 'return') return r;
      }
      return undefined;
    };
  }

  private alvosFor(): (s: Escopo, v: Valor) => void {
    const nodos: Nodo[] = [this.posfixo()];
    let virgula = false;
    while (this.comerOp(',')) {
      virgula = true;
      if (this.ehNome('in')) break;
      nodos.push(this.posfixo());
    }
    return virgula || nodos.length > 1 ? desempacotar(nodos) : atribuidor(nodos[0]);
  }

  private definir(): Comando {
    this.p++;
    const nome = this.exigirNome();
    this.exigirOp('(');
    const params: { nome: string; padrao?: Expr }[] = [];
    while (!this.ehOp(')')) {
      const n = this.exigirNome();
      if (this.comerOp(':')) this.expr();
      let padrao: Expr | undefined;
      if (this.comerOp('=')) padrao = this.expr().ev;
      params.push(padrao ? { nome: n, padrao } : { nome: n });
      if (!this.comerOp(',')) break;
    }
    this.exigirOp(')');
    if (this.comerOp('->')) this.expr();
    const corpo = this.bloco();
    return (s) => {
      const ps: Parametro[] = params.map((q) => ({
        nome: q.nome,
        padrao: q.padrao ? q.padrao(s) : NAO_ACHADO,
      }));
      s.vars.set(
        nome,
        new Funcao(
          nome,
          ps,
          (e) => {
            const r = corpo(e);
            return r?.tipo === 'return' ? r.valor : null;
          },
          s,
        ),
      );
      return undefined;
    };
  }

  private simples(): Comando {
    const t = this.atual;
    if (t.t === 'nome') {
      switch (t.v) {
        case 'pass':
          this.p++;
          return () => undefined;
        case 'break':
          this.p++;
          return () => BREAK;
        case 'continue':
          this.p++;
          return () => CONTINUE;
        case 'return': {
          this.p++;
          if (this.atual.t === 'nl' || this.ehOp(';') || this.atual.t === 'fim')
            return () => ({ tipo: 'return', valor: null });
          const e = this.listaExpr().ev;
          return (s) => ({ tipo: 'return', valor: e(s) });
        }
        case 'global':
        case 'nonlocal':
          this.p++;
          this.exigirNome();
          while (this.comerOp(',')) this.exigirNome();
          return () => undefined;
        case 'assert': {
          this.p++;
          const c = this.expr().ev;
          const m = this.comerOp(',') ? this.expr().ev : null;
          return (s) => {
            if (!verdadeiro(c(s))) throw new ErroPython('AssertionError', m ? str(m(s)) : '');
            return undefined;
          };
        }
      }
    }
    const primeiro = this.listaExpr();
    if (this.ehOp(':') && primeiro.nome) {
      this.p++;
      this.expr();
      if (!this.comerOp('=')) return () => undefined;
      const v = this.listaExpr().ev;
      const at = atribuidor(primeiro);
      return (s) => {
        at(s, v(s));
        return undefined;
      };
    }
    if (this.ehOp('=')) {
      const alvos: Nodo[] = [primeiro];
      let valor = primeiro;
      while (this.comerOp('=')) {
        valor = this.listaExpr();
        alvos.push(valor);
      }
      alvos.pop();
      const ats = alvos.map(atribuidor);
      const ev = valor.ev;
      return (s) => {
        const v = ev(s);
        for (const a of ats) a(s, v);
        return undefined;
      };
    }
    const aug = this.atual.t === 'op' ? /^(\*\*|\/\/|[-+*/%])=$/.exec(this.atual.v) : null;
    if (aug) {
      this.p++;
      const f = OPS_ARIT[aug[1] ?? '+'];
      const dir = this.listaExpr().ev;
      const at = atribuidor(primeiro);
      if (!f) this.erro('operador inválido');
      return (s) => {
        at(s, f(primeiro.ev(s), dir(s)));
        return undefined;
      };
    }
    const e = primeiro.ev;
    return (s) => {
      e(s);
      return undefined;
    };
  }

  // ---------- expressões ----------
  /** Uma ou mais expressões separadas por vírgula (vira tupla). */
  private listaExpr(): Nodo {
    const primeiro = this.expr();
    if (!this.ehOp(',')) return primeiro;
    const itens = [primeiro];
    while (this.comerOp(',')) {
      if (this.fimDeLista()) break;
      itens.push(this.expr());
    }
    return tuplaNodo(itens);
  }
  private fimDeLista(): boolean {
    return (
      this.atual.t === 'nl' ||
      this.atual.t === 'fim' ||
      (this.atual.t === 'op' && [')', ']', '}', '=', ':'].includes(this.atual.v))
    );
  }

  expr(): Nodo {
    if (this.ehNome('lambda')) return this.lambda();
    const e = this.ou();
    if (this.ehNome('if')) {
      this.p++;
      const cond = this.ou().ev;
      if (!this.comerNome('else')) this.erro('esperava "else" na expressão condicional');
      const senao = this.expr().ev;
      return { ev: (s) => (verdadeiro(cond(s)) ? e.ev(s) : senao(s)) };
    }
    return e;
  }

  private lambda(): Nodo {
    this.p++;
    const nomes: string[] = [];
    while (!this.ehOp(':')) {
      nomes.push(this.exigirNome());
      if (!this.comerOp(',')) break;
    }
    this.exigirOp(':');
    const corpo = this.expr().ev;
    return {
      ev: (s) =>
        new Funcao(
          '<lambda>',
          nomes.map((n) => ({ nome: n, padrao: NAO_ACHADO })),
          corpo,
          s,
        ),
    };
  }

  private ou(): Nodo {
    let e = this.e();
    while (this.ehNome('or')) {
      this.p++;
      const a = e.ev;
      const b = this.e().ev;
      e = {
        ev: (s) => {
          const x = a(s);
          return verdadeiro(x) ? x : b(s);
        },
      };
    }
    return e;
  }
  private e(): Nodo {
    let e = this.nao();
    while (this.ehNome('and')) {
      this.p++;
      const a = e.ev;
      const b = this.nao().ev;
      e = {
        ev: (s) => {
          const x = a(s);
          return verdadeiro(x) ? b(s) : x;
        },
      };
    }
    return e;
  }
  private nao(): Nodo {
    if (this.ehNome('not')) {
      this.p++;
      const a = this.nao().ev;
      return { ev: (s) => !verdadeiro(a(s)) };
    }
    return this.comparacao();
  }

  private comparacao(): Nodo {
    const primeiro = this.soma();
    const ops: { op: string; dir: Expr }[] = [];
    for (;;) {
      let op = '';
      if (this.atual.t === 'op' && ['==', '!=', '<', '>', '<=', '>='].includes(this.atual.v)) {
        op = this.atual.v;
        this.p++;
      } else if (this.ehNome('in')) {
        op = 'in';
        this.p++;
      } else if (this.ehNome('not') && this.tokens[this.p + 1]?.v === 'in') {
        op = 'not in';
        this.p += 2;
      } else if (this.ehNome('is')) {
        this.p++;
        op = this.comerNome('not') ? 'is not' : 'is';
      } else break;
      ops.push({ op, dir: this.soma().ev });
    }
    if (ops.length === 0) return primeiro;
    return {
      ev: (s) => {
        let esq = primeiro.ev(s);
        for (const { op, dir } of ops) {
          const d = dir(s);
          let ok: boolean;
          switch (op) {
            case '==':
              ok = igual(esq, d);
              break;
            case '!=':
              ok = !igual(esq, d);
              break;
            case '<':
              ok = comparar(esq, d, '<') < 0;
              break;
            case '>':
              ok = comparar(esq, d, '>') > 0;
              break;
            case '<=':
              ok = comparar(esq, d, '<=') <= 0;
              break;
            case '>=':
              ok = comparar(esq, d, '>=') >= 0;
              break;
            case 'in':
              ok = contem(d, esq);
              break;
            case 'not in':
              ok = !contem(d, esq);
              break;
            case 'is':
              ok = esq === d || (esq == null && d == null);
              break;
            default:
              ok = !(esq === d || (esq == null && d == null));
          }
          if (!ok) return false;
          esq = d;
        }
        return true;
      },
    };
  }

  private soma(): Nodo {
    let e = this.termo();
    while (this.ehOp('+') || this.ehOp('-')) {
      const op = this.tokens[this.p++]?.v ?? '+';
      const a = e.ev;
      const b = this.termo().ev;
      const f = OPS_ARIT[op] ?? somar;
      e = { ev: (s) => f(a(s), b(s)) };
    }
    return e;
  }
  private termo(): Nodo {
    let e = this.fator();
    while (this.ehOp('*') || this.ehOp('/') || this.ehOp('//') || this.ehOp('%')) {
      const op = this.tokens[this.p++]?.v ?? '*';
      const a = e.ev;
      const b = this.fator().ev;
      const f = OPS_ARIT[op] ?? multiplicar;
      e = { ev: (s) => f(a(s), b(s)) };
    }
    return e;
  }
  private fator(): Nodo {
    if (this.ehOp('-') || this.ehOp('+')) {
      const neg = this.tokens[this.p++]?.v === '-';
      const a = this.fator().ev;
      return {
        ev: (s) => {
          const v = a(s);
          if (typeof v !== 'number' && typeof v !== 'boolean')
            throw new ErroPython('TypeError', 'operando inválido para o sinal unário');
          return neg ? -Number(v) : Number(v);
        },
      };
    }
    return this.potencia();
  }
  private potencia(): Nodo {
    const base = this.posfixo();
    if (this.comerOp('**')) {
      const exp = this.fator().ev;
      const a = base.ev;
      return { ev: (s) => potencia(a(s), exp(s)) };
    }
    return base;
  }

  private posfixo(): Nodo {
    let n = this.atomo();
    for (;;) {
      if (this.ehOp('(')) {
        this.p++;
        const { pos, kw } = this.argumentos();
        const f = n.ev;
        n = {
          ev: (s) => {
            const fn = f(s);
            const args: Valor[] = [];
            for (const a of pos) {
              if (a.espalhar) args.push(...iterar(a.ev(s)));
              else args.push(a.ev(s));
            }
            const kws = new Map<string, Valor>();
            for (const [k, v] of kw) kws.set(k, v(s));
            return chamar(fn, args, kws);
          },
        };
      } else if (this.ehOp('[')) {
        this.p++;
        const obj = n.ev;
        const sub = this.subscrito();
        n = {
          ev: (s) => sub.ler(obj(s), s),
          atribuir: (s, v) => porItem(obj(s), sub.indice(s), v),
        };
      } else if (this.ehOp('.')) {
        this.p++;
        const nome = this.exigirNome();
        const obj = n.ev;
        n = { ev: (s) => atributo(obj(s), nome) };
      } else break;
    }
    return n;
  }

  private argumentos(): { pos: { ev: Expr; espalhar: boolean }[]; kw: [string, Expr][] } {
    const pos: { ev: Expr; espalhar: boolean }[] = [];
    const kw: [string, Expr][] = [];
    while (!this.ehOp(')')) {
      if (this.comerOp('*')) pos.push({ ev: this.expr().ev, espalhar: true });
      else if (
        this.atual.t === 'nome' &&
        this.tokens[this.p + 1]?.t === 'op' &&
        this.tokens[this.p + 1]?.v === '=' &&
        !PALAVRAS.has(this.atual.v)
      ) {
        const nome = this.tokens[this.p]?.v ?? '';
        this.p += 2;
        kw.push([nome, this.expr().ev]);
      } else {
        const primeiro = this.expr();
        if (this.ehNome('for'))
          pos.push({ ev: this.compreensao(primeiro.ev, 'lista'), espalhar: false });
        else pos.push({ ev: primeiro.ev, espalhar: false });
      }
      if (!this.comerOp(',')) break;
    }
    this.exigirOp(')');
    return { pos, kw };
  }

  private subscrito(): { ler: (o: Valor, s: Escopo) => Valor; indice: (s: Escopo) => Valor } {
    const parte = (): Expr | null => (this.ehOp(':') || this.ehOp(']') ? null : this.expr().ev);
    const a = parte();
    if (!this.ehOp(':')) {
      this.exigirOp(']');
      const idx = a ?? (() => null);
      return { ler: (o, s) => pegarItem(o, idx(s)), indice: (s) => idx(s) };
    }
    this.p++;
    const b = parte();
    let passo: Expr | null = null;
    if (this.comerOp(':')) passo = parte();
    this.exigirOp(']');
    return {
      ler: (o, s) => fatia(o, a ? a(s) : null, b ? b(s) : null, passo ? passo(s) : null),
      indice: () => {
        throw new ErroPython('TypeError', 'atribuição por fatia não é suportada');
      },
    };
  }

  private atomo(): Nodo {
    const t = this.atual;
    switch (t.t) {
      case 'num': {
        this.p++;
        const v = Number(t.v);
        return { ev: () => v };
      }
      case 'str':
      case 'fstr': {
        let partes: Expr[] = [];
        while (this.atual.t === 'str' || this.atual.t === 'fstr') {
          const tk = this.tokens[this.p++];
          if (!tk) break;
          partes.push(
            tk.t === 'fstr'
              ? this.formatada(tk.v, tk.linha)
              : (
                  (x) => () =>
                    x
                )(tk.v),
          );
        }
        if (partes.length === 1 && t.t === 'str') {
          const v = t.v;
          partes = [];
          return { ev: () => v };
        }
        const ps = partes;
        return { ev: (s) => ps.map((p) => str(p(s))).join('') };
      }
      case 'nome': {
        if (t.v === 'True') return this.constante(true);
        if (t.v === 'False') return this.constante(false);
        if (t.v === 'None') return this.constante(null);
        if (PALAVRAS.has(t.v)) this.erro(`uso inesperado de "${t.v}"`);
        this.p++;
        const nome = t.v;
        return {
          nome,
          ev: (s) => {
            const v = s.ler(nome);
            if (v !== NAO_ACHADO) return v;
            const nat = Object.prototype.hasOwnProperty.call(EMBUTIDAS, nome)
              ? EMBUTIDAS[nome]
              : undefined;
            if (nat) return nat;
            throw new ErroPython('NameError', `o nome '${nome}' não está definido`);
          },
          atribuir: (s, v) => {
            s.vars.set(nome, v);
          },
        };
      }
      case 'op':
        if (t.v === '(') return this.parenteses();
        if (t.v === '[') return this.listaLiteral();
        if (t.v === '{') return this.chaves();
        break;
    }
    return this.erro(`símbolo inesperado "${t.v}"`);
  }

  private constante(v: Valor): Nodo {
    this.p++;
    return { ev: () => v };
  }

  private parenteses(): Nodo {
    this.p++;
    if (this.comerOp(')')) return { ev: () => [] };
    const primeiro = this.expr();
    if (this.ehNome('for')) {
      const ev = this.compreensao(primeiro.ev, 'lista');
      this.exigirOp(')');
      return { ev };
    }
    if (this.ehOp(',')) {
      const itens = [primeiro];
      while (this.comerOp(',')) {
        if (this.ehOp(')')) break;
        itens.push(this.expr());
      }
      this.exigirOp(')');
      return tuplaNodo(itens);
    }
    this.exigirOp(')');
    return primeiro;
  }

  private listaLiteral(): Nodo {
    this.p++;
    if (this.comerOp(']')) return { ev: () => [] };
    const primeiro = this.expr();
    if (this.ehNome('for')) {
      const ev = this.compreensao(primeiro.ev, 'lista');
      this.exigirOp(']');
      return { ev };
    }
    const itens = [primeiro];
    while (this.comerOp(',')) {
      if (this.ehOp(']')) break;
      itens.push(this.expr());
    }
    this.exigirOp(']');
    return { ...tuplaNodo(itens) };
  }

  private chaves(): Nodo {
    this.p++;
    if (this.comerOp('}')) return { ev: () => new Dic() };
    const primeiro = this.expr();
    if (this.comerOp(':')) {
      const valor = this.expr();
      if (this.ehNome('for')) {
        const ev = this.compreensao((s) => [primeiro.ev(s), valor.ev(s)], 'dic');
        this.exigirOp('}');
        return { ev };
      }
      const pares: [Expr, Expr][] = [[primeiro.ev, valor.ev]];
      while (this.comerOp(',')) {
        if (this.ehOp('}')) break;
        const k = this.expr().ev;
        this.exigirOp(':');
        pares.push([k, this.expr().ev]);
      }
      this.exigirOp('}');
      return {
        ev: (s) => {
          const d = new Dic();
          for (const [k, v] of pares) d.por(k(s), v(s));
          return d;
        },
      };
    }
    if (this.ehNome('for')) {
      const ev = this.compreensao(primeiro.ev, 'conj');
      this.exigirOp('}');
      return { ev };
    }
    const itens = [primeiro.ev];
    while (this.comerOp(',')) {
      if (this.ehOp('}')) break;
      itens.push(this.expr().ev);
    }
    this.exigirOp('}');
    return {
      ev: (s) => {
        const c = new Conj();
        for (const i of itens) c.add(i(s));
        return c;
      },
    };
  }

  private compreensao(elem: Expr, tipo: 'lista' | 'dic' | 'conj'): Expr {
    const clausulas: { alvo: (s: Escopo, v: Valor) => void; fonte: Expr; conds: Expr[] }[] = [];
    while (this.comerNome('for')) {
      const alvo = this.alvosFor();
      if (!this.comerNome('in')) this.erro('esperava "in" na compreensão');
      const fonte = this.ou().ev;
      const conds: Expr[] = [];
      while (this.ehNome('if')) {
        this.p++;
        conds.push(this.ou().ev);
      }
      clausulas.push({ alvo, fonte, conds });
    }
    return (s) => {
      const filho = new Escopo(s);
      const saida: Valor[] = [];
      const rodar = (i: number): void => {
        const c = clausulas[i];
        if (!c) {
          saida.push(elem(filho));
          return;
        }
        for (const item of iterar(c.fonte(filho))) {
          contar();
          c.alvo(filho, item);
          if (c.conds.every((q) => verdadeiro(q(filho)))) rodar(i + 1);
        }
      };
      rodar(0);
      if (tipo === 'lista') return saida;
      if (tipo === 'conj') {
        const cj = new Conj();
        for (const v of saida) cj.add(v);
        return cj;
      }
      const d = new Dic();
      for (const par of saida) d.por((par as Valor[])[0], (par as Valor[])[1]);
      return d;
    };
  }

  private formatada(texto: string, linha: number): Expr {
    const partes: (string | { e: Expr; spec: string; conv: string })[] = [];
    let lit = '';
    for (let i = 0; i < texto.length; i++) {
      const c = texto.charAt(i);
      if (c === '{' && texto.charAt(i + 1) === '{') {
        lit += '{';
        i++;
      } else if (c === '}' && texto.charAt(i + 1) === '}') {
        lit += '}';
        i++;
      } else if (c === '{') {
        let nivel = 1;
        let j = i + 1;
        let aspa = '';
        while (j < texto.length && nivel > 0) {
          const d = texto.charAt(j);
          if (aspa) {
            if (d === aspa) aspa = '';
          } else if (d === '"' || d === "'") aspa = d;
          else if ('([{'.includes(d)) nivel++;
          else if (')]}'.includes(d)) nivel--;
          j++;
        }
        if (nivel !== 0) throw new ErroSintaxe('f-string com "{" sem fechamento', linha);
        const interno = texto.slice(i + 1, j - 1);
        let corpo = interno;
        let spec = '';
        let n = 0;
        let q = '';
        for (let k = 0; k < interno.length; k++) {
          const d = interno.charAt(k);
          if (q) {
            if (d === q) q = '';
          } else if (d === '"' || d === "'") q = d;
          else if ('([{'.includes(d)) n++;
          else if (')]}'.includes(d)) n--;
          else if (d === ':' && n === 0) {
            corpo = interno.slice(0, k);
            spec = interno.slice(k + 1);
            break;
          }
        }
        let conv = '';
        const m = /!([rs])$/.exec(corpo);
        if (m) {
          conv = m[1] ?? '';
          corpo = corpo.slice(0, -2);
        }
        if (lit) partes.push(lit);
        lit = '';
        partes.push({ e: compilarExpressao(corpo, linha), spec, conv });
        i = j - 1;
      } else lit += c;
    }
    if (lit) partes.push(lit);
    return (s) =>
      partes
        .map((p) => {
          if (typeof p === 'string') return p;
          const v = p.e(s);
          return formatar(p.conv === 'r' ? repr(v) : v, p.spec);
        })
        .join('');
  }
}

function compilarExpressao(texto: string, linha: number): Expr {
  const tokens = tokenizar(texto.trim() === '' ? 'None' : '(' + texto + ')').map((t) => ({
    ...t,
    linha,
  }));
  return new Parser(tokens).expr().ev;
}

function tuplaNodo(itens: Nodo[]): Nodo {
  return {
    ev: (s) => itens.map((i) => i.ev(s)),
    ...(itens.every((i) => i.atribuir) ? { atribuir: desempacotar(itens) } : {}),
  };
}

function desempacotar(nodos: Nodo[]): (s: Escopo, v: Valor) => void {
  return (s, v) => {
    const itens = iterar(v);
    if (itens.length !== nodos.length)
      throw new ErroPython(
        'ValueError',
        `esperava ${nodos.length} valores para desempacotar, recebeu ${itens.length}`,
      );
    nodos.forEach((n, i) => atribuidor(n)(s, itens[i]));
  };
}

function atribuidor(n: Nodo | undefined): (s: Escopo, v: Valor) => void {
  const a = n?.atribuir;
  if (!a) throw new ErroPython('SyntaxError', 'o lado esquerdo da atribuição não é válido');
  return a;
}

function bloco(cmds: Comando[]): Comando {
  return (s) => {
    for (const c of cmds) {
      const r = c(s);
      if (r) return r;
    }
    return undefined;
  };
}

function comLinha(c: Comando, linha: number): Comando {
  return (s) => {
    try {
      return c(s);
    } catch (e) {
      if (e instanceof ErroPython && e.linha === 0) e.linha = linha;
      throw e;
    }
  };
}

export function compilar(codigo: string): Comando {
  return new Parser(tokenizar(codigo)).programa();
}
