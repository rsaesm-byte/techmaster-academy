/**
 * Modelo didático de classes e objetos (Prompt Master v2, lab 04).
 * Subconjunto: class com campos, `T x = new T();`, `T x = y;` (mesma referência),
 * `x.campo = valor;`, int/atribuição simples e System.out.println.
 * Não é uma JVM: não há métodos, construtores com argumentos, herança nem coleta de lixo.
 */
import type {
  CampoEstado,
  ErroLab,
  ObjetoEstado,
  ReferenciaEstado,
  ResultadoExecucao,
  Snapshot,
  Valor,
  VariavelEstado,
} from './tipos';

export const LIMITES_OBJ = { linhas: 60, caracteres: 3000 } as const;

class Erro extends Error {
  constructor(
    readonly tipo: ErroLab['tipo'],
    msg: string,
  ) {
    super(msg);
  }
}

const ID = '[A-Za-z_][A-Za-z0-9_]*';
type TipoCampo = 'int' | 'String' | 'boolean';
const RESERVADAS = new Set([
  'class',
  'new',
  'null',
  'int',
  'String',
  'boolean',
  'true',
  'false',
  'System',
]);

interface Classe {
  nome: string;
  campos: { nome: string; tipo: TipoCampo }[];
}
interface Obj {
  id: number;
  classe: string;
  valores: Map<string, Valor | null>;
}

function padrao(t: TipoCampo): Valor | null {
  return t === 'int' ? 0 : t === 'boolean' ? false : null;
}

function mostrar(v: Valor | null): string {
  return v === null ? 'null' : typeof v === 'string' ? `"${v}"` : String(v);
}

type Estado = {
  classes: Map<string, Classe>;
  prims: Map<string, number>;
  refs: Map<string, { classe: string; alvo: number | null }>;
  heap: Obj[];
  saida: string[];
};

/** Lê `a.campo` ou `a` ou literal; devolve valor e o que foi lido. */
function operando(txt: string, st: Estado, lidas: string[]): Valor | null {
  const t = txt.trim();
  if (/^-?\d+$/.test(t)) return Number(t);
  if (/^"[^"]*"$/.test(t)) return t.slice(1, -1);
  if (t === 'true') return true;
  if (t === 'false') return false;
  if (t === 'null') return null;
  const m = new RegExp(`^(${ID})\\.(${ID})$`).exec(t);
  if (m) {
    const [, r, c] = m as unknown as [string, string, string];
    const ref = st.refs.get(r);
    if (!ref)
      throw new Erro(
        'semantico',
        `"${r}" não é uma referência a objeto. Declare com: Classe ${r} = new Classe();`,
      );
    if (ref.alvo === null) {
      throw new Erro(
        'semantico',
        `NullPointerException: "${r}" é null, então não existe "${r}.${c}". Crie o objeto com new antes de usar.`,
      );
    }
    const o = st.heap.find((x) => x.id === ref.alvo) as Obj;
    if (!o.valores.has(c))
      throw new Erro('semantico', `A classe ${o.classe} não tem o campo "${c}".`);
    lidas.push(t);
    return o.valores.get(c) ?? null;
  }
  if (new RegExp(`^${ID}$`).test(t)) {
    if (st.prims.has(t)) {
      lidas.push(t);
      return st.prims.get(t) as number;
    }
    if (st.refs.has(t))
      throw new Erro(
        'limite',
        `"${t}" é uma referência; use ${t}.campo para ler um valor dentro do objeto.`,
      );
    throw new Erro('semantico', `A variável "${t}" não foi declarada antes de ser usada.`);
  }
  throw new Erro(
    'limite',
    `Expressão "${t}" fora do que este laboratório entende. Use um número, texto, true/false, variavel ou ref.campo.`,
  );
}

/** Expressão: operando ( (+|-|*) operando )* com números ou texto concatenado. */
function expressao(txt: string, st: Estado, lidas: string[]): Valor | null {
  const partes = txt.split(/\s*([+\-*])\s+/);
  if (partes.length === 1) return operando(txt, st, lidas);
  let acc = operando(partes[0] as string, st, lidas);
  for (let i = 1; i < partes.length; i += 2) {
    const o = partes[i] as string;
    const b = operando(partes[i + 1] as string, st, lidas);
    if (o === '+' && (typeof acc === 'string' || typeof b === 'string'))
      acc = String(acc) + String(b);
    else if (typeof acc === 'number' && typeof b === 'number')
      acc = o === '+' ? acc + b : o === '-' ? acc - b : acc * b;
    else throw new Erro('semantico', `O operador ${o} só funciona com números (ou + com texto).`);
  }
  return acc;
}

function aceita(tipo: TipoCampo, v: Valor | null, alvo: string): void {
  const ok =
    tipo === 'int'
      ? typeof v === 'number'
      : tipo === 'boolean'
        ? typeof v === 'boolean'
        : typeof v === 'string' || v === null;
  if (!ok) {
    throw new Erro(
      'semantico',
      `${alvo} é ${tipo}, mas o valor ${mostrar(v)} não é ${tipo === 'int' ? 'um número inteiro' : tipo === 'boolean' ? 'true/false' : 'um texto'}.`,
    );
  }
}

function foto(
  st: Estado,
  passo: number,
  linha: number,
  explicacao: string,
  ev: Snapshot['evento'],
  marcas: { ref?: string; obj?: number; campo?: string; prim?: string; novo?: number },
): Snapshot {
  const variaveis: VariavelEstado[] = [...st.prims].map(([nome, valor]) => ({
    nome,
    tipo: 'int',
    valor,
    alteradaAgora: nome === marcas.prim,
  }));
  const refs: ReferenciaEstado[] = [...st.refs].map(([nome, r]) => ({
    nome,
    classe: r.classe,
    alvo: r.alvo,
    alteradaAgora: nome === marcas.ref,
  }));
  const heap: ObjetoEstado[] = st.heap.map((o) => ({
    id: o.id,
    classe: o.classe,
    criadoAgora: o.id === marcas.novo,
    campos: [...o.valores].map(([nome, valor]) => {
      const tipo = (st.classes.get(o.classe)?.campos.find((c) => c.nome === nome)?.tipo ??
        'int') as string;
      return {
        nome,
        tipo,
        valor,
        alteradoAgora: o.id === marcas.obj && nome === marcas.campo,
      } satisfies CampoEstado;
    }),
  }));
  return {
    passo,
    linha,
    variaveis,
    saida: [...st.saida],
    evento: ev,
    explicacao,
    decisao: null,
    laco: null,
    iteracoes: 0,
    refs,
    heap,
  };
}

export function executarObjetos(fonte: string): ResultadoExecucao {
  const inicialSnap = (): Snapshot =>
    foto(
      { classes: new Map(), prims: new Map(), refs: new Map(), heap: [], saida: [] },
      0,
      0,
      'Nada foi executado ainda. Pilha e heap estão vazios.',
      null,
      {},
    );
  const snaps: Snapshot[] = [inicialSnap()];
  const falha = (linha: number, tipo: ErroLab['tipo'], mensagem: string): ResultadoExecucao => ({
    ok: false,
    erro: { linha, tipo, mensagem },
    snapshots: snaps,
  });
  if (fonte.length > LIMITES_OBJ.caracteres)
    return falha(1, 'limite', `O código passou de ${LIMITES_OBJ.caracteres} caracteres.`);
  const linhas = fonte.split('\n');
  if (linhas.length > LIMITES_OBJ.linhas)
    return falha(
      LIMITES_OBJ.linhas + 1,
      'limite',
      `O código passou de ${LIMITES_OBJ.linhas} linhas.`,
    );

  const st: Estado = { classes: new Map(), prims: new Map(), refs: new Map(), heap: [], saida: [] };
  let proximoId = 1;
  let passo = 0;
  let emClasse: Classe | null = null;
  let linhaClasse = 0;

  for (let i = 0; i < linhas.length; i++) {
    const n = i + 1;
    const l = (linhas[i] as string).trim();
    if (l === '' || l.startsWith('//')) continue;
    try {
      if (emClasse) {
        if (l === '}') {
          st.classes.set(emClasse.nome, emClasse);
          emClasse = null;
          continue;
        }
        const m = new RegExp(`^(int|String|boolean)\\s+(${ID})\\s*;$`).exec(l);
        if (!m) {
          if (!l.endsWith(';'))
            throw new Erro('sintaxe', 'Faltou o ponto e vírgula (;) no fim da linha.');
          throw new Erro(
            'limite',
            'Dentro da classe, este laboratório só entende campos: int idade; String nome; boolean ativo;',
          );
        }
        const [, t, nome] = m as unknown as [string, TipoCampo, string];
        if (RESERVADAS.has(nome))
          throw new Erro('sintaxe', `"${nome}" é palavra reservada do Java.`);
        if (emClasse.campos.some((c) => c.nome === nome))
          throw new Erro('semantico', `O campo "${nome}" já existe nesta classe.`);
        emClasse.campos.push({ nome, tipo: t });
        continue;
      }
      const cl = new RegExp(`^class\\s+(${ID})\\s*\\{$`).exec(l);
      if (cl) {
        const nome = (cl as unknown as [string, string])[1];
        if (st.classes.has(nome)) throw new Erro('semantico', `A classe ${nome} já foi declarada.`);
        emClasse = { nome, campos: [] };
        linhaClasse = n;
        continue;
      }
      if (/^class\b/.test(l)) throw new Erro('sintaxe', 'Declare a classe assim: class Nome {');
      if (l === '}') throw new Erro('sintaxe', 'Esta chave } fecha algo que nunca foi aberto.');
      if (!l.endsWith(';'))
        throw new Erro('sintaxe', 'Faltou o ponto e vírgula (;) no fim da linha.');
      const corpo = l.slice(0, -1).trim();
      passo++;
      const lidas: string[] = [];

      // new
      let m = new RegExp(`^(${ID})\\s+(${ID})\\s*=\\s*new\\s+(${ID})\\s*\\(\\s*\\)$`).exec(corpo);
      if (m) {
        const [, tipo, nome, cons] = m as unknown as [string, string, string, string];
        if (tipo !== cons)
          throw new Erro('semantico', `A variável é do tipo ${tipo}, mas new cria ${cons}.`);
        const c = st.classes.get(tipo);
        if (!c)
          throw new Erro(
            'semantico',
            `A classe ${tipo} não foi declarada. Escreva class ${tipo} { ... } antes.`,
          );
        if (st.refs.has(nome) || st.prims.has(nome))
          throw new Erro('semantico', `A variável "${nome}" já foi declarada.`);
        if (RESERVADAS.has(nome))
          throw new Erro('sintaxe', `"${nome}" é palavra reservada do Java.`);
        const obj: Obj = {
          id: proximoId++,
          classe: tipo,
          valores: new Map(c.campos.map((f) => [f.nome, padrao(f.tipo)])),
        };
        st.heap.push(obj);
        st.refs.set(nome, { classe: tipo, alvo: obj.id });
        snaps.push(
          foto(
            st,
            passo,
            n,
            `new ${tipo}() cria o objeto #${obj.id} no heap com valores padrão (0, false ou null). A variável ${nome} guarda só a referência (a "seta") para #${obj.id}.`,
            { tipo: 'declarar', passo, linhaFonte: n, nome, valor: `#${obj.id}`, leituras: [] },
            { ref: nome, obj: obj.id, novo: obj.id },
          ),
        );
        continue;
      }
      // T x = y;  | T x = null;
      m = new RegExp(`^(${ID})\\s+(${ID})\\s*=\\s*(${ID})$`).exec(corpo);
      if (m && m[1] !== 'int' && m[1] !== 'String' && m[1] !== 'boolean') {
        const [, tipo, nome, origem] = m as unknown as [string, string, string, string];
        if (!st.classes.has(tipo))
          throw new Erro('semantico', `A classe ${tipo} não foi declarada.`);
        if (st.refs.has(nome) || st.prims.has(nome))
          throw new Erro('semantico', `A variável "${nome}" já foi declarada.`);
        let alvo: number | null = null;
        if (origem !== 'null') {
          const o = st.refs.get(origem);
          if (!o) throw new Erro('semantico', `"${origem}" não é uma referência declarada.`);
          if (o.classe !== tipo)
            throw new Erro(
              'semantico',
              `Não dá para guardar um ${o.classe} numa variável ${tipo}.`,
            );
          alvo = o.alvo;
        }
        st.refs.set(nome, { classe: tipo, alvo });
        snaps.push(
          foto(
            st,
            passo,
            n,
            alvo === null
              ? `${nome} nasce null: não aponta para nenhum objeto.`
              : `${nome} = ${origem} copia a REFERÊNCIA, não o objeto: agora ${nome} e ${origem} apontam para o mesmo objeto #${alvo}. Nenhum objeto novo foi criado.`,
            {
              tipo: 'declarar',
              passo,
              linhaFonte: n,
              nome,
              valor: alvo === null ? 'null' : `#${alvo}`,
              leituras: origem === 'null' ? [] : [origem],
            },
            { ref: nome },
          ),
        );
        continue;
      }
      // int x = expr;
      m = new RegExp(`^int\\s+(${ID})\\s*=\\s*(.+)$`).exec(corpo);
      if (m) {
        const [, nome, ex] = m as unknown as [string, string, string];
        if (st.refs.has(nome) || st.prims.has(nome))
          throw new Erro('semantico', `A variável "${nome}" já foi declarada.`);
        if (RESERVADAS.has(nome))
          throw new Erro('sintaxe', `"${nome}" é palavra reservada do Java.`);
        const v = expressao(ex, st, lidas);
        aceita('int', v, nome);
        st.prims.set(nome, v as number);
        snaps.push(
          foto(
            st,
            passo,
            n,
            `int ${nome} guarda o valor ${v} diretamente. Tipos primitivos são copiados por valor.`,
            { tipo: 'declarar', passo, linhaFonte: n, nome, valor: v as number, leituras: lidas },
            { prim: nome },
          ),
        );
        continue;
      }
      // x.campo = expr;
      m = new RegExp(`^(${ID})\\.(${ID})\\s*=\\s*(.+)$`).exec(corpo);
      if (m) {
        const [, r, c, ex] = m as unknown as [string, string, string, string];
        const ref = st.refs.get(r);
        if (!ref) throw new Erro('semantico', `"${r}" não é uma referência a objeto.`);
        if (ref.alvo === null)
          throw new Erro(
            'semantico',
            `NullPointerException: "${r}" é null, então não dá para escrever em ${r}.${c}.`,
          );
        const o = st.heap.find((x) => x.id === ref.alvo) as Obj;
        const campo = st.classes.get(o.classe)?.campos.find((f) => f.nome === c);
        if (!campo) throw new Erro('semantico', `A classe ${o.classe} não tem o campo "${c}".`);
        const v = expressao(ex, st, lidas);
        aceita(campo.tipo, v, `${r}.${c}`);
        o.valores.set(c, v);
        const outros = [...st.refs].filter(([k, x]) => k !== r && x.alvo === o.id).map(([k]) => k);
        snaps.push(
          foto(
            st,
            passo,
            n,
            `Segue a seta de ${r} até o objeto #${o.id} e grava ${mostrar(v)} no campo ${c}.${outros.length ? ` Atenção: ${outros.join(', ')} também aponta(m) para #${o.id}, então vê(em) a mudança.` : ''}`,
            {
              tipo: 'atribuir',
              passo,
              linhaFonte: n,
              nome: `${r}.${c}`,
              valor: v ?? 'null',
              leituras: lidas,
            },
            { obj: o.id, campo: c },
          ),
        );
        continue;
      }
      // x = y; (ref) ou x = expr (int)
      m = new RegExp(`^(${ID})\\s*=\\s*(.+)$`).exec(corpo);
      if (m) {
        const [, nome, ex] = m as unknown as [string, string, string];
        if (st.refs.has(nome)) {
          const ref = st.refs.get(nome) as { classe: string; alvo: number | null };
          const e = ex.trim();
          let alvo: number | null;
          if (e === 'null') alvo = null;
          else {
            const o = st.refs.get(e);
            if (!o) throw new Erro('semantico', `"${e}" não é uma referência declarada.`);
            if (o.classe !== ref.classe)
              throw new Erro(
                'semantico',
                `Não dá para guardar um ${o.classe} numa variável ${ref.classe}.`,
              );
            alvo = o.alvo;
          }
          ref.alvo = alvo;
          snaps.push(
            foto(
              st,
              passo,
              n,
              alvo === null
                ? `${nome} passa a ser null: a seta é removida.`
                : `${nome} agora aponta para o objeto #${alvo}. Os objetos em si não mudaram.`,
              {
                tipo: 'atribuir',
                passo,
                linhaFonte: n,
                nome,
                valor: alvo === null ? 'null' : `#${alvo}`,
                leituras: [],
              },
              { ref: nome },
            ),
          );
          continue;
        }
        if (!st.prims.has(nome))
          throw new Erro(
            'semantico',
            `A variável "${nome}" não existe. Declare antes (ex.: int ${nome} = 0;).`,
          );
        const v = expressao(ex, st, lidas);
        aceita('int', v, nome);
        st.prims.set(nome, v as number);
        snaps.push(
          foto(
            st,
            passo,
            n,
            `${nome} passa a valer ${v}. Variáveis primitivas guardam o valor, não setas.`,
            { tipo: 'atribuir', passo, linhaFonte: n, nome, valor: v as number, leituras: lidas },
            { prim: nome },
          ),
        );
        continue;
      }
      // println
      m = /^System\.out\.println\((.*)\)$/.exec(corpo);
      if (m) {
        const ex = (m[1] as string).trim();
        const cmp = new RegExp(`^(${ID})\\s*(==|!=)\\s*(${ID})$`).exec(ex);
        let v: Valor | null;
        if (
          cmp &&
          st.refs.has(cmp[1] as string) &&
          (st.refs.has(cmp[3] as string) || cmp[3] === 'null')
        ) {
          const a = (st.refs.get(cmp[1] as string) as { alvo: number | null }).alvo;
          const b =
            cmp[3] === 'null'
              ? null
              : (st.refs.get(cmp[3] as string) as { alvo: number | null }).alvo;
          v = cmp[2] === '==' ? a === b : a !== b;
          lidas.push(cmp[1] as string);
        } else v = expressao(ex, st, lidas);
        st.saida.push(String(v));
        snaps.push(
          foto(
            st,
            passo,
            n,
            `Mostra ${mostrar(v)} no console.${cmp && typeof v === 'boolean' ? ' Com == em referências, Java compara se apontam para o MESMO objeto.' : ''}`,
            { tipo: 'imprimir', passo, linhaFonte: n, valor: v ?? 'null', leituras: lidas },
            {},
          ),
        );
        continue;
      }
      if (/\(/.test(corpo))
        throw new Erro(
          'limite',
          'Métodos e construtores com argumentos ainda não existem neste laboratório. Use new Classe(); e atribua os campos.',
        );
      throw new Erro(
        'sintaxe',
        'Não entendi esta linha. Exemplos: Pessoa a = new Pessoa();  a.idade = 20;  Pessoa b = a;',
      );
    } catch (e) {
      if (e instanceof Erro) return falha(n, e.tipo, e.message);
      throw e;
    }
  }
  if (emClasse)
    return falha(linhaClasse, 'sintaxe', 'A chave { desta classe nunca foi fechada com }.');
  return { ok: true, snapshots: snaps };
}
