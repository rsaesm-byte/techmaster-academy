/**
 * Modelo didático de classes e objetos (Prompt Master v2, lab 04).
 * Subconjunto: class com campos, `T x = new T();`, `T x = y;` (mesma referência),
 * `x.campo = valor;`, int/atribuição simples e System.out.println.
 * Não é uma JVM: não há métodos, construtores com argumentos, herança nem coleta de lixo.
 */
import type {
  CampoEstado,
  ChamadaEstado,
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
    readonly linha?: number,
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

interface Metodo {
  abstrato?: boolean;
  linha: number;
  corpo: { linha: number; texto: string }[];
}
interface Classe {
  nome: string;
  pai: string | null;
  ehInterface: boolean;
  interfaces: string[];
  campos: { nome: string; tipo: TipoCampo }[];
  metodos: Map<string, Metodo>;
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
  /** Objeto `this` enquanto um método executa. */
  ctx: Obj | null;
  chamada: ChamadaEstado | null;
};

const cadeia = (st: Estado, nome: string): string[] => {
  const r: string[] = [];
  let c: string | null = nome;
  while (c) {
    r.push(c);
    c = st.classes.get(c)?.pai ?? null;
  }
  return r;
};
/** Cadeia de classes + todas as interfaces implementadas (para exibir e checar tipos). */
const supertipos = (st: Estado, nome: string): string[] => {
  const r = cadeia(st, nome);
  for (const c of cadeia(st, nome)) {
    for (const i of st.classes.get(c)?.interfaces ?? []) if (!r.includes(i)) r.push(i);
  }
  return r;
};
const ehSub = (st: Estado, filho: string, pai: string) => supertipos(st, filho).includes(pai);
const camposTodos = (st: Estado, nome: string) =>
  cadeia(st, nome)
    .reverse()
    .flatMap((c) => st.classes.get(c)?.campos ?? []);
function procurar(
  st: Estado,
  classe: string,
  m: string,
  concreto = false,
): { classe: string; mt: Metodo } | null {
  for (const c of cadeia(st, classe)) {
    const mt = st.classes.get(c)?.metodos.get(m);
    if (mt && !(concreto && mt.abstrato)) return { classe: c, mt };
  }
  return null;
}

/** Lê `a.campo` ou `a` ou literal; devolve valor e o que foi lido. */
function operando(txt: string, st: Estado, lidas: string[]): Valor | null {
  const t = txt.trim();
  if (/^-?\d+$/.test(t)) return Number(t);
  if (/^"[^"]*"$/.test(t)) return t.slice(1, -1);
  if (t === 'true') return true;
  if (t === 'false') return false;
  if (t === 'null') return null;
  if (st.ctx) {
    const nome = /^this\.([A-Za-z_]\w*)$/.exec(t)?.[1] ?? t;
    if (st.ctx.valores.has(nome)) {
      lidas.push(`this.${nome}`);
      return st.ctx.valores.get(nome) ?? null;
    }
  }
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
    if (!camposTodos(st, ref.classe).some((f) => f.nome === c)) {
      throw new Erro(
        'semantico',
        o.valores.has(c)
          ? `O tipo da variável (${ref.classe}) não tem o campo "${c}". O objeto real é um ${o.classe}, mas o compilador só enxerga o que o TIPO DA VARIÁVEL declara.`
          : `A classe ${ref.classe} não tem o campo "${c}".`,
      );
    }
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
  const alcancados = new Set([...st.refs.values()].map((r) => r.alvo));
  const heap: ObjetoEstado[] = st.heap.map((o) => ({
    id: o.id,
    ...(alcancados.has(o.id) ? {} : { inalcancavel: true }),
    classe: o.classe,
    criadoAgora: o.id === marcas.novo,
    cadeia: supertipos(st, o.classe),
    campos: [...o.valores].map(([nome, valor]) => {
      const tipo = (camposTodos(st, o.classe).find((c) => c.nome === nome)?.tipo ??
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
    ...(st.chamada ? { chamada: { ...st.chamada } } : {}),
  };
}

export function executarObjetos(fonte: string): ResultadoExecucao {
  const inicialSnap = (): Snapshot =>
    foto(
      {
        classes: new Map(),
        prims: new Map(),
        refs: new Map(),
        heap: [],
        saida: [],
        ctx: null,
        chamada: null,
      },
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

  const st: Estado = {
    classes: new Map(),
    prims: new Map(),
    refs: new Map(),
    heap: [],
    saida: [],
    ctx: null,
    chamada: null,
  };
  let proximoId = 1;
  let passo = 0;
  let emClasse: Classe | null = null;
  let emMetodo: { nome: string; linha: number; corpo: Metodo['corpo'] } | null = null;
  let linhaClasse = 0;

  function executarCorpo(definidoEm: string, mt: Metodo, o: Obj) {
    for (const s of mt.corpo) {
      passo++;
      const sup = new RegExp(`^super\\.(${ID})\\(\\s*\\)$`).exec(s.texto);
      if (sup) {
        const mn = sup[1] as string;
        const pai = st.classes.get(definidoEm)?.pai ?? null;
        const ach = pai ? procurar(st, pai, mn) : null;
        if (!ach) throw new Erro('semantico', `A superclasse não tem o método ${mn}().`, s.linha);
        const cham = st.chamada as ChamadaEstado;
        st.chamada = { ...cham, definidoEm: ach.classe };
        snaps.push(
          foto(
            st,
            passo,
            s.linha,
            `super.${mn}() sobe um nível na hierarquia: executa ${ach.classe}.${mn}() no MESMO objeto #${o.id}.`,
            {
              tipo: 'chamar',
              passo,
              linhaFonte: s.linha,
              nome: `super.${mn}`,
              valor: ach.classe,
              leituras: [],
            },
            { obj: o.id },
          ),
        );
        executarCorpo(ach.classe, ach.mt, o);
        st.chamada = { ...cham, definidoEm };
        continue;
      }
      const ex = (/^System\.out\.println\((.*)\)$/.exec(s.texto) as RegExpExecArray)[1] as string;
      const lidas: string[] = [];
      const v = expressao(ex.trim(), st, lidas);
      st.saida.push(String(v));
      snaps.push(
        foto(
          st,
          passo,
          s.linha,
          `Dentro de ${definidoEm}: mostra ${mostrar(v)} no console.`,
          { tipo: 'imprimir', passo, linhaFonte: s.linha, valor: v ?? 'null', leituras: lidas },
          { obj: o.id },
        ),
      );
    }
  }

  function chamarMetodo(r: string, mnome: string, n: number) {
    const ref = st.refs.get(r);
    if (!ref) throw new Erro('semantico', `"${r}" não é uma referência a objeto.`);
    if (ref.alvo === null)
      throw new Erro(
        'semantico',
        `NullPointerException: "${r}" é null, então não dá para chamar ${r}.${mnome}().`,
      );
    const o = st.heap.find((x) => x.id === ref.alvo) as Obj;
    const doTipo = procurar(st, ref.classe, mnome);
    const doReal = procurar(st, o.classe, mnome, true);
    if (!doTipo) {
      throw new Erro(
        'semantico',
        doReal
          ? `O tipo da variável (${ref.classe}) não tem o método ${mnome}(). O objeto real é um ${o.classe} e tem, mas o compilador só olha o TIPO DA VARIÁVEL.`
          : `O método ${mnome}() não existe em ${ref.classe}.`,
      );
    }
    const ach = doReal as { classe: string; mt: Metodo };
    st.chamada = {
      ref: r,
      estatico: ref.classe,
      real: o.classe,
      metodo: mnome,
      definidoEm: ach.classe,
      cadeia: supertipos(st, o.classe),
    };
    const anterior = st.ctx;
    st.ctx = o;
    snaps.push(
      foto(
        st,
        passo,
        n,
        `${r}.${mnome}(): o compilador só confere que ${ref.classe} tem ${mnome}(). Na execução o Java olha o objeto REAL (#${o.id}, um ${o.classe}) e procura ${mnome}() subindo a hierarquia (${supertipos(st, o.classe).join(' → ')}): achou em ${ach.classe}. Isso é polimorfismo (ligação dinâmica).`,
        {
          tipo: 'chamar',
          passo,
          linhaFonte: n,
          nome: `${r}.${mnome}`,
          valor: ach.classe,
          leituras: [r],
        },
        { obj: o.id },
      ),
    );
    try {
      executarCorpo(ach.classe, ach.mt, o);
    } finally {
      st.ctx = anterior;
      st.chamada = null;
    }
  }

  for (let i = 0; i < linhas.length; i++) {
    const n = i + 1;
    const l = (linhas[i] as string).trim();
    if (l === '' || l.startsWith('//')) continue;
    try {
      if (emClasse && emMetodo) {
        if (l === '}') {
          emClasse.metodos.set(emMetodo.nome, { linha: emMetodo.linha, corpo: emMetodo.corpo });
          emMetodo = null;
          continue;
        }
        if (!l.endsWith(';'))
          throw new Erro('sintaxe', 'Faltou o ponto e vírgula (;) no fim da linha.');
        const sup = new RegExp(`^super\\.(${ID})\\(\\s*\\);$`).test(l);
        if (!sup && !/^System\.out\.println\(.*\);$/.test(l)) {
          throw new Erro(
            'limite',
            'Dentro de um método, este laboratório só entende System.out.println(...); e super.metodo();',
          );
        }
        emMetodo.corpo.push({ linha: n, texto: l.slice(0, -1) });
        continue;
      }
      if (emClasse) {
        if (l === '@Override') continue;
        const ab = new RegExp(`^void\\s+(${ID})\\s*\\(\\s*\\)\\s*;$`).exec(l);
        if (ab) {
          const nome = (ab as unknown as [string, string])[1];
          if (!emClasse.ehInterface)
            throw new Erro(
              'limite',
              `Numa classe comum, o método ${nome}() precisa de corpo { ... }. Só interfaces declaram métodos sem corpo.`,
            );
          if (emClasse.metodos.has(nome))
            throw new Erro('semantico', `O método "${nome}" já existe nesta interface.`);
          emClasse.metodos.set(nome, { linha: n, corpo: [], abstrato: true });
          continue;
        }
        const mm = new RegExp(`^void\\s+(${ID})\\s*\\(\\s*\\)\\s*\\{$`).exec(l);
        if (mm) {
          const nome = (mm as unknown as [string, string])[1];
          if (emClasse.ehInterface)
            throw new Erro(
              'semantico',
              `Numa interface, ${nome}() é só uma assinatura: escreva void ${nome}(); sem corpo. Quem implementa é a classe.`,
            );
          if (emClasse.metodos.has(nome))
            throw new Erro('semantico', `O método "${nome}" já existe nesta classe.`);
          emMetodo = { nome, linha: n, corpo: [] };
          continue;
        }
        if (l === '}') {
          const fechada = emClasse;
          if (!fechada.ehInterface) {
            for (const i of supertipos(st, fechada.nome)) {
              for (const [mn, mt] of st.classes.get(i)?.metodos ?? []) {
                if (mt.abstrato && !procurar(st, fechada.nome, mn, true))
                  throw new Erro(
                    'semantico',
                    `${fechada.nome} não implementa o método ${mn}() da interface ${i}. Toda classe que implements uma interface precisa escrever todos os métodos dela.`,
                    linhaClasse,
                  );
              }
            }
          }
          emClasse = null;
          continue;
        }
        if (emClasse.ehInterface)
          throw new Erro(
            'limite',
            'Numa interface, este laboratório só entende assinaturas: void falar();',
          );
        const m = new RegExp(`^(int|String|boolean)\\s+(${ID})\\s*;$`).exec(l);
        if (!m) {
          if (!l.endsWith(';'))
            throw new Erro('sintaxe', 'Faltou o ponto e vírgula (;) no fim da linha.');
          throw new Erro(
            'limite',
            'Dentro da classe, este laboratório só entende campos (int idade;) e métodos (void falar() { ... }).',
          );
        }
        const [, t, nome] = m as unknown as [string, TipoCampo, string];
        if (RESERVADAS.has(nome))
          throw new Erro('sintaxe', `"${nome}" é palavra reservada do Java.`);
        if (camposTodos(st, emClasse.nome).some((c) => c.nome === nome))
          throw new Erro('semantico', `O campo "${nome}" já existe nesta classe.`);
        emClasse.campos.push({ nome, tipo: t });
        continue;
      }
      const it = new RegExp(`^interface\\s+(${ID})\\s*\\{$`).exec(l);
      if (it) {
        const nome = (it as unknown as [string, string])[1];
        if (st.classes.has(nome)) throw new Erro('semantico', `O tipo ${nome} já foi declarado.`);
        emClasse = {
          nome,
          pai: null,
          ehInterface: true,
          interfaces: [],
          campos: [],
          metodos: new Map(),
        };
        st.classes.set(nome, emClasse);
        linhaClasse = n;
        continue;
      }
      if (/^interface\b/.test(l))
        throw new Erro('sintaxe', 'Declare a interface assim: interface Nome {');
      const cl = new RegExp(
        `^class\\s+(${ID})(?:\\s+extends\\s+(${ID}))?(?:\\s+implements\\s+(${ID}(?:\\s*,\\s*${ID})*))?\\s*\\{$`,
      ).exec(l);
      if (cl) {
        const [, nome, pai, impl] = cl as unknown as [
          string,
          string,
          string | undefined,
          string | undefined,
        ];
        const ifs = impl ? impl.split(',').map((x) => x.trim()) : [];
        for (const i of ifs) {
          if (!st.classes.get(i))
            throw new Erro('semantico', `A interface ${i} precisa ser declarada ANTES de ${nome}.`);
          if (!st.classes.get(i)?.ehInterface)
            throw new Erro(
              'semantico',
              `${i} é uma classe, não uma interface: use extends para classes e implements para interfaces.`,
            );
        }
        if (pai && st.classes.get(pai)?.ehInterface)
          throw new Erro(
            'semantico',
            `${pai} é uma interface: uma classe a IMPLEMENTA (implements), não a estende.`,
          );
        if (st.classes.has(nome)) throw new Erro('semantico', `A classe ${nome} já foi declarada.`);
        if (pai && !st.classes.has(pai))
          throw new Erro(
            'semantico',
            `A classe pai ${pai} precisa ser declarada ANTES de ${nome}.`,
          );
        emClasse = {
          nome,
          pai: pai ?? null,
          ehInterface: false,
          interfaces: ifs,
          campos: [],
          metodos: new Map(),
        };
        st.classes.set(nome, emClasse);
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
        if (!st.classes.has(tipo))
          throw new Erro(
            'semantico',
            `A classe ${tipo} não foi declarada. Escreva class ${tipo} { ... } antes.`,
          );
        if (!st.classes.has(cons))
          throw new Erro('semantico', `A classe ${cons} não foi declarada.`);
        if (st.classes.get(cons)?.ehInterface)
          throw new Erro(
            'semantico',
            `${cons} é uma interface e não pode ser instanciada com new. Crie um objeto de uma classe que a implemente e guarde-o numa variável do tipo ${cons}.`,
          );
        if (!ehSub(st, cons, tipo))
          throw new Erro(
            'semantico',
            `Incompatible types: ${cons} não é um ${tipo}. Uma variável ${tipo} só aceita objetos de ${tipo} ou de subclasses dele (class ${cons} ${st.classes.get(tipo)?.ehInterface ? 'implements' : 'extends'} ${tipo}).`,
          );
        if (st.refs.has(nome) || st.prims.has(nome))
          throw new Erro('semantico', `A variável "${nome}" já foi declarada.`);
        if (RESERVADAS.has(nome))
          throw new Erro('sintaxe', `"${nome}" é palavra reservada do Java.`);
        const obj: Obj = {
          id: proximoId++,
          classe: cons,
          valores: new Map(camposTodos(st, cons).map((f) => [f.nome, padrao(f.tipo)])),
        };
        st.heap.push(obj);
        st.refs.set(nome, { classe: tipo, alvo: obj.id });
        snaps.push(
          foto(
            st,
            passo,
            n,
            `new ${cons}() cria o objeto #${obj.id} no heap com valores padrão (0, false ou null), incluindo os campos herdados. A variável ${nome} guarda só a referência (a "seta") para #${obj.id}.${tipo !== cons ? ` Atenção: o tipo da VARIÁVEL é ${tipo}, mas o objeto real é um ${cons}; o tipo real fica guardado no heap.` : ''}`,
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
          if (!ehSub(st, o.classe, tipo))
            throw new Erro(
              ehSub(st, tipo, o.classe) ? 'limite' : 'semantico',
              ehSub(st, tipo, o.classe)
                ? `Guardar um ${o.classe} numa variável ${tipo} (descer na hierarquia) exige um cast, que este laboratório não tem.`
                : `Não dá para guardar um ${o.classe} numa variável ${tipo}.`,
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
        const campo = camposTodos(st, ref.classe).find((f) => f.nome === c);
        if (!campo)
          throw new Erro(
            'semantico',
            o.valores.has(c)
              ? `O tipo da variável (${ref.classe}) não tem o campo "${c}". O objeto real é um ${o.classe}, mas o compilador só enxerga o que o TIPO DA VARIÁVEL declara.`
              : `A classe ${ref.classe} não tem o campo "${c}".`,
          );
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
          const nw = new RegExp(`^new\\s+(${ID})\\s*\\(\\s*\\)$`).exec(e);
          if (e === 'null') alvo = null;
          else if (nw) {
            const cons = (nw as unknown as [string, string])[1];
            if (!st.classes.has(cons))
              throw new Erro('semantico', `A classe ${cons} não foi declarada.`);
            if (st.classes.get(cons)?.ehInterface)
              throw new Erro(
                'semantico',
                `${cons} é uma interface e não pode ser instanciada com new.`,
              );
            if (!ehSub(st, cons, ref.classe))
              throw new Erro(
                'semantico',
                `Incompatible types: ${cons} não é um ${ref.classe}. A variável ${nome} só aceita ${ref.classe} ou quem o estende/implementa.`,
              );
            const obj: Obj = {
              id: proximoId++,
              classe: cons,
              valores: new Map(camposTodos(st, cons).map((f) => [f.nome, padrao(f.tipo)])),
            };
            st.heap.push(obj);
            alvo = obj.id;
          } else {
            const o = st.refs.get(e);
            if (!o) throw new Erro('semantico', `"${e}" não é uma referência declarada.`);
            if (!ehSub(st, o.classe, ref.classe))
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
      // System.gc();  (só um pedido: a JVM decide se e quando coleta)
      if (/^System\.gc\(\s*\)$/.test(corpo)) {
        const alc = new Set([...st.refs.values()].map((r) => r.alvo));
        const lixo = st.heap.filter((o) => !alc.has(o.id));
        snaps.push(
          foto(
            st,
            passo,
            n,
            lixo.length === 0
              ? 'System.gc() é só um pedido de coleta. Aqui todos os objetos ainda são alcançáveis por alguma variável, então nenhum é elegível.'
              : `System.gc() é só um pedido de coleta; a JVM decide se e quando libera. O que dá para afirmar: ${lixo.length === 1 ? 'o objeto' : 'os objetos'} ${lixo.map((o) => `#${o.id}`).join(', ')} ${lixo.length === 1 ? 'está' : 'estão'} sem nenhuma referência, ou seja, ${lixo.length === 1 ? 'é elegível' : 'são elegíveis'} para coleta. Ninguém consegue mais usá-${lixo.length === 1 ? 'lo' : 'los'}. Quando a memória for liberada não dá para prever (por isso ${lixo.length === 1 ? 'ele continua' : 'eles continuam'} desenhado${lixo.length === 1 ? '' : 's'} em cinza).`,
            {
              tipo: 'chamar',
              passo,
              linhaFonte: n,
              nome: 'System.gc',
              valor: lixo.length,
              leituras: [],
            },
            {},
          ),
        );
        continue;
      }
      // x.metodo();
      m = new RegExp(`^(${ID})\\.(${ID})\\s*\\(\\s*\\)$`).exec(corpo);
      if (m) {
        const [, r, mnome] = m as unknown as [string, string, string];
        chamarMetodo(r, mnome, n);
        continue;
      }
      // println
      m = /^System\.out\.println\((.*)\)$/.exec(corpo);
      if (m) {
        const ex = (m[1] as string).trim();
        const cmp = new RegExp(`^(${ID})\\s*(==|!=)\\s*(${ID})$`).exec(ex);
        const io = new RegExp(`^(${ID})\\s+instanceof\\s+(${ID})$`).exec(ex);
        let v: Valor | null;
        if (io) {
          const rf = st.refs.get(io[1] as string);
          if (!rf) throw new Erro('semantico', `"${io[1]}" não é uma referência a objeto.`);
          if (!st.classes.has(io[2] as string))
            throw new Erro('semantico', `A classe ${io[2]} não foi declarada.`);
          const real =
            rf.alvo === null ? null : (st.heap.find((x) => x.id === rf.alvo) as Obj).classe;
          v = real !== null && ehSub(st, real, io[2] as string);
          lidas.push(io[1] as string);
        } else if (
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
          'Construtores e métodos com argumentos ainda não existem neste laboratório. Use new Classe(); e métodos sem parâmetros.',
        );
      throw new Erro(
        'sintaxe',
        'Não entendi esta linha. Exemplos: Pessoa a = new Pessoa();  a.idade = 20;  Pessoa b = a;',
      );
    } catch (e) {
      if (e instanceof Erro) return falha(e.linha ?? n, e.tipo, e.message);
      throw e;
    }
  }
  if (emMetodo)
    return falha(emMetodo.linha, 'sintaxe', 'A chave { deste método nunca foi fechada com }.');
  if (emClasse)
    return falha(linhaClasse, 'sintaxe', 'A chave { desta classe nunca foi fechada com }.');
  return { ok: true, snapshots: snaps };
}
