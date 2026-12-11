/**
 * Simulação didática de injeção de SQL (defesa em foco). Tudo fictício e local:
 * uma tabela de 3 usuários em memória e um mini-interpretador de WHERE.
 * Não é um banco real nem executa SQL de verdade.
 */

export interface Usuario {
  nome: string;
  senha: string;
  papel: string;
}

export const USUARIOS: Usuario[] = [
  { nome: 'admin', senha: 'Sup3rS3creta', papel: 'administrador' },
  { nome: 'ana', senha: 'ana123', papel: 'cliente' },
  { nome: 'bia', senha: 'bia456', papel: 'cliente' },
];

export type Modo = 'concatenado' | 'parametrizado';

/** Pedaço da consulta e de onde veio: do código do programador ou do que o usuário digitou. */
export interface Trecho {
  texto: string;
  origem: 'codigo' | 'entrada';
}

export interface ResultadoLogin {
  modo: Modo;
  trechos: Trecho[];
  sql: string;
  /** Texto ao lado do SQL no modo parametrizado (valores enviados à parte). */
  parametros: string[];
  /** Quantas "peças" a consulta tem, comparada à consulta normal. */
  pecas: number;
  pecasEsperadas: number;
  injecao: boolean;
  erro: string | null;
  /** Avaliação da condição, em texto, ex.: (nome = 'x' → falso) OU ... */
  leitura: string;
  linhas: Usuario[];
  logou: Usuario | null;
}

const MODELO: Trecho[] = [
  { texto: 'SELECT * FROM usuarios WHERE nome = ', origem: 'codigo' },
  { texto: "'", origem: 'codigo' },
  { texto: '{u}', origem: 'entrada' },
  { texto: "'", origem: 'codigo' },
  { texto: ' AND senha = ', origem: 'codigo' },
  { texto: "'", origem: 'codigo' },
  { texto: '{s}', origem: 'entrada' },
  { texto: "'", origem: 'codigo' },
];

type Tok = { t: 'id' | 'str' | 'num' | 'op' | 'par' | 'kw'; v: string };

class ErroSql extends Error {}

function tokenizar(sql: string): Tok[] {
  const r: Tok[] = [];
  let i = 0;
  while (i < sql.length) {
    const c = sql[i] as string;
    if (/\s/.test(c)) {
      i++;
    } else if (c === '-' && sql[i + 1] === '-') {
      break; // comentário até o fim da linha
    } else if (c === '#') {
      break;
    } else if (c === "'") {
      const fim = sql.indexOf("'", i + 1);
      if (fim < 0) throw new ErroSql('aspas abertas sem fechar (unterminated string)');
      r.push({ t: 'str', v: sql.slice(i + 1, fim) });
      i = fim + 1;
    } else if (/[0-9]/.test(c)) {
      const m = /^[0-9]+/.exec(sql.slice(i)) as RegExpExecArray;
      r.push({ t: 'num', v: m[0] });
      i += m[0].length;
    } else if (/[A-Za-z_]/.test(c)) {
      const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(sql.slice(i)) as RegExpExecArray;
      const up = m[0].toUpperCase();
      r.push(
        ['SELECT', 'FROM', 'WHERE', 'AND', 'OR'].includes(up)
          ? { t: 'kw', v: up }
          : { t: 'id', v: m[0].toLowerCase() },
      );
      i += m[0].length;
    } else if (c === '=') {
      r.push({ t: 'op', v: '=' });
      i++;
    } else if (c === '(' || c === ')') {
      r.push({ t: 'par', v: c });
      i++;
    } else if (c === '*') {
      r.push({ t: 'op', v: '*' });
      i++;
    } else if (c === ';') {
      throw new ErroSql('só uma instrução por consulta é permitida aqui (; não aceito)');
    } else {
      throw new ErroSql(`símbolo inesperado "${c}"`);
    }
  }
  return r;
}

type No = { k: 'cmp'; a: Tok; b: Tok } | { k: 'bin'; op: 'AND' | 'OR'; l: No; r: No };

function analisar(toks: Tok[]): No {
  const i0 = toks.findIndex((x) => x.t === 'kw' && x.v === 'WHERE');
  if (i0 < 0 || toks[0]?.v !== 'SELECT') throw new ErroSql('esperava SELECT ... WHERE ...');
  let p = i0 + 1;
  const ver = () => toks[p];
  const operando = (): Tok => {
    const x = toks[p++];
    if (!x || !['id', 'str', 'num'].includes(x.t)) throw new ErroSql('esperava um valor ou coluna');
    return x;
  };
  const cmp = (): No => {
    if (ver()?.v === '(' && ver()?.t === 'par') {
      p++;
      const e = ou();
      if (toks[p]?.v !== ')') throw new ErroSql('faltou fechar o parêntese');
      p++;
      return e;
    }
    const a = operando();
    if (toks[p]?.t !== 'op' || toks[p]?.v !== '=') throw new ErroSql('esperava "=" na comparação');
    p++;
    return { k: 'cmp', a, b: operando() };
  };
  const e = (): No => {
    let l = cmp();
    while (ver()?.v === 'AND') {
      p++;
      l = { k: 'bin', op: 'AND', l, r: cmp() };
    }
    return l;
  };
  const ou = (): No => {
    let l = e();
    while (ver()?.v === 'OR') {
      p++;
      l = { k: 'bin', op: 'OR', l, r: e() };
    }
    return l;
  };
  const arvore = ou();
  if (p < toks.length) throw new ErroSql(`sobrou texto depois da condição: "${toks[p]?.v}"`);
  return arvore;
}

function valor(t: Tok, u: Usuario): string {
  if (t.t === 'id') {
    if (t.v === 'nome') return u.nome;
    if (t.v === 'senha') return u.senha;
    throw new ErroSql(`coluna "${t.v}" não existe em usuarios`);
  }
  return t.v;
}

function avaliar(n: No, u: Usuario): boolean {
  if (n.k === 'cmp') return valor(n.a, u) === valor(n.b, u);
  return n.op === 'AND' ? avaliar(n.l, u) && avaliar(n.r, u) : avaliar(n.l, u) || avaliar(n.r, u);
}

function mostrar(n: No, u: Usuario): string {
  if (n.k === 'cmp') {
    const f = (t: Tok) => (t.t === 'str' ? `'${t.v}'` : t.v);
    return `${f(n.a)} = ${f(n.b)} → ${avaliar(n, u) ? 'verdadeiro' : 'falso'}`;
  }
  return `(${mostrar(n.l, u)}) ${n.op === 'AND' ? 'E' : 'OU'} (${mostrar(n.r, u)})`;
}

const PECAS_ESPERADAS = (() => {
  const sql = MODELO.map((x) => x.texto.replace('{u}', 'x').replace('{s}', 'y')).join('');
  return tokenizar(sql).length;
})();

const SQL_PARAM = 'SELECT * FROM usuarios WHERE nome = ? AND senha = ?';

export function tentarLogin(usuario: string, senha: string, modo: Modo): ResultadoLogin {
  const u = usuario.slice(0, 80);
  const s = senha.slice(0, 80);
  if (modo === 'parametrizado') {
    const trechos: Trecho[] = [{ texto: SQL_PARAM, origem: 'codigo' }];
    const linhas = USUARIOS.filter((x) => x.nome === u && x.senha === s);
    return {
      modo,
      trechos,
      sql: SQL_PARAM,
      parametros: [u, s],
      pecas: PECAS_ESPERADAS,
      pecasEsperadas: PECAS_ESPERADAS,
      injecao: false,
      erro: null,
      leitura: `nome = "${u}" E senha = "${s}" — os valores são comparados como TEXTO, nunca interpretados como SQL.`,
      linhas,
      logou: linhas[0] ?? null,
    };
  }
  const trechos = MODELO.map((x) => ({
    ...x,
    texto: x.texto.replace('{u}', u).replace('{s}', s),
  })).filter((x) => x.texto !== '');
  const sql = trechos.map((x) => x.texto).join('');
  const base = {
    modo,
    trechos,
    sql,
    parametros: [],
    pecasEsperadas: PECAS_ESPERADAS,
  };
  try {
    const toks = tokenizar(sql);
    const arvore = analisar(toks);
    const linhas = USUARIOS.filter((x) => avaliar(arvore, x));
    const ref = USUARIOS[0] as Usuario;
    return {
      ...base,
      pecas: toks.length,
      injecao: toks.length !== PECAS_ESPERADAS,
      erro: null,
      leitura: mostrar(arvore, linhas[0] ?? ref),
      linhas,
      logou: linhas[0] ?? null,
    };
  } catch (e) {
    if (!(e instanceof ErroSql)) throw e;
    return {
      ...base,
      pecas: 0,
      injecao: true,
      erro: e.message,
      leitura: '',
      linhas: [],
      logou: null,
    };
  }
}

export interface PassoInj {
  titulo: string;
  etiqueta: string;
  texto: string;
  mudou: string[];
}

export function passosInjecao(r: ResultadoLogin, usuario: string, senha: string): PassoInj[] {
  const par = r.modo === 'parametrizado';
  return [
    {
      titulo: 'Entrada do usuário',
      etiqueta: 'Entrada',
      texto: 'O formulário recebe o que a pessoa digitou. Para o programa, isso é só texto.',
      mudou: [`usuário: ${usuario || '(vazio)'}`, `senha: ${senha || '(vazia)'}`],
    },
    {
      titulo: par ? 'Consulta e valores separados' : 'Montar a consulta',
      etiqueta: par ? 'Defesa' : 'Montagem',
      texto: par
        ? 'A consulta tem marcadores (?) e os valores seguem por outro caminho: o banco já sabe quais partes são código.'
        : 'O programa cola o texto digitado dentro do SQL. A partir daqui, entrada e código viram uma coisa só.',
      mudou: par ? ['consulta com ? ?', ...r.parametros.map((p) => `valor: "${p}"`)] : [r.sql],
    },
    {
      titulo: 'Como o banco lê',
      etiqueta: 'Leitura',
      texto: r.erro
        ? `O banco não consegue ler a consulta: ${r.erro}. Entrada que quebra a sintaxe é um sinal de injeção.`
        : r.injecao
          ? `A consulta ficou com ${r.pecas} peças em vez de ${r.pecasEsperadas}: o texto digitado virou código SQL.`
          : 'A estrutura da consulta ficou como o programador escreveu.',
      mudou: r.erro ? [`erro: ${r.erro}`] : [r.leitura],
    },
    {
      titulo: r.logou ? `Entrou como ${r.logou.nome}` : 'Acesso negado',
      etiqueta: 'Resultado',
      texto: r.logou
        ? `A consulta devolveu ${r.linhas.length} linha(s) e o sistema liberou o acesso ao primeiro usuário.`
        : 'Nenhuma linha correspondeu, então o login falha.',
      mudou: [`linhas devolvidas: ${r.linhas.length}`],
    },
  ];
}

/** O desafio vale quando o ataque funciona no modo vulnerável E a defesa o bloqueia. */
export function avaliarDesafio(usuario: string, senha: string): { ok: boolean; feedback: string } {
  const v = tentarLogin(usuario, senha, 'concatenado');
  const certa = USUARIOS.some((x) => x.nome === usuario && x.senha === senha);
  if (certa)
    return {
      ok: false,
      feedback: 'Essa é a senha de verdade. O desafio é entrar SEM saber a senha.',
    };
  if (v.erro)
    return {
      ok: false,
      feedback: `A consulta quebrou (${v.erro}). Ajuste as aspas para ela continuar válida.`,
    };
  if (v.logou?.nome !== 'admin')
    return {
      ok: false,
      feedback: `Entrou como ${v.logou?.nome ?? 'ninguém'}. O alvo é a conta admin: use o nome admin com um comentário (--) ou deixe a condição sempre verdadeira.`,
    };
  const d = tentarLogin(usuario, senha, 'parametrizado');
  if (d.logou)
    return { ok: false, feedback: 'Inesperado: a versão parametrizada também deixou entrar.' };
  return {
    ok: true,
    feedback:
      'Correto: a consulta concatenada entregou a conta admin sem a senha, e a parametrizada bloqueou exatamente a mesma entrada. A defesa é separar o código dos dados.',
  };
}
