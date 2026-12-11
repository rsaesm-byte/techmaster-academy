/**
 * Simulação didática de pilha (Stack) e fila (Queue) no estilo Java.
 * Aceita: Stack<Integer> p = new Stack<>(); Queue<Integer> f = new LinkedList<>();
 * p.push(n); p.pop(); p.peek(); f.add(n); f.poll(); f.peek(); .size() .isEmpty()
 * e System.out.println(<chamada>).
 */

export type TipoEstrutura = 'pilha' | 'fila';

export interface EstruturaEstado {
  nome: string;
  tipo: TipoEstrutura;
  /** Do fundo/fim da fila (índice 0) até o topo/trás. */
  itens: number[];
  /** Identidade estável de cada item (para animar entrada e saída). */
  uids: number[];
  /** Operação aplicada neste passo, para realçar. */
  marca: 'entrou' | 'saiu' | 'olhou' | null;
  /** Valor que entrou, saiu ou foi consultado neste passo. */
  valor: number | null;
}

export interface SnapEstr {
  passo: number;
  linha: number;
  estruturas: EstruturaEstado[];
  saida: string[];
  explicacao: string;
}

export interface ErroEstr {
  linha: number;
  mensagem: string;
  tipo: 'sintaxe' | 'semantico' | 'limite';
}

export type ResultadoEstr =
  { ok: true; snapshots: SnapEstr[] } | { ok: false; erro: ErroEstr; snapshots: SnapEstr[] };

class Falha extends Error {
  constructor(
    public tipo: ErroEstr['tipo'],
    msg: string,
  ) {
    super(msg);
  }
}

const ID = '[A-Za-z_][A-Za-z0-9_]*';
const MAX_ITENS = 8;

export function executarEstruturas(fonte: string): ResultadoEstr {
  const linhas = fonte.split('\n');
  const est = new Map<string, EstruturaEstado>();
  const saida: string[] = [];
  let proximoUid = 1;
  const snaps: SnapEstr[] = [];
  let passo = 0;

  const foto = (linha: number, explicacao: string) =>
    snaps.push({
      passo,
      linha,
      estruturas: [...est.values()].map((e) => ({ ...e, itens: [...e.itens], uids: [...e.uids] })),
      saida: [...saida],
      explicacao,
    });
  foto(0, 'Nenhuma estrutura criada ainda.');

  function obter(nome: string): EstruturaEstado {
    const e = est.get(nome);
    if (!e)
      throw new Falha(
        'semantico',
        `A variável "${nome}" não existe. Declare antes (ex.: Stack<Integer> ${nome} = new Stack<>();).`,
      );
    return e;
  }
  const limpar = () => {
    for (const e of est.values()) {
      e.marca = null;
      e.valor = null;
    }
  };

  /** Executa uma chamada e devolve o valor (para println) e a explicação. */
  function chamar(
    nome: string,
    op: string,
    arg: string | undefined,
  ): { v: number | boolean | null | undefined; texto: string } {
    const e = obter(nome);
    const pilha = e.tipo === 'pilha';
    const isPilhaOp = ['push', 'pop'].includes(op);
    const isFilaOp = ['add', 'offer', 'poll'].includes(op);
    if (isPilhaOp && !pilha)
      throw new Falha(
        'semantico',
        `${nome} é uma fila (Queue): ela não tem ${op}(). Na fila use add() para entrar e poll() para sair.`,
      );
    if (isFilaOp && pilha)
      throw new Falha(
        'semantico',
        `${nome} é uma pilha (Stack): neste laboratório use push() para empilhar e pop() para desempilhar.`,
      );
    limpar();
    if (op === 'push' || op === 'add' || op === 'offer') {
      if (arg === undefined || !/^-?\d+$/.test(arg.trim()))
        throw new Falha(
          'sintaxe',
          `${op}() precisa de um número inteiro, por exemplo ${nome}.${op}(5);`,
        );
      if (e.itens.length >= MAX_ITENS)
        throw new Falha(
          'limite',
          `Este laboratório mostra no máximo ${MAX_ITENS} itens por estrutura.`,
        );
      const n = Number(arg);
      e.itens.push(n);
      e.uids.push(proximoUid++);
      e.marca = 'entrou';
      e.valor = n;
      return {
        v: undefined,
        texto: pilha
          ? `push(${n}) coloca ${n} no TOPO da pilha. Quem entra por último fica por cima.`
          : `${op}(${n}) coloca ${n} no FIM da fila. Quem chega depois espera atrás dos que já estavam.`,
      };
    }
    if (
      arg !== undefined &&
      arg.trim() !== '' &&
      ['pop', 'poll', 'peek', 'size', 'isEmpty'].includes(op)
    )
      throw new Falha('sintaxe', `${op}() não recebe argumento.`);
    if (op === 'pop') {
      if (e.itens.length === 0)
        throw new Falha(
          'semantico',
          `EmptyStackException: ${nome} está vazia, não há o que desempilhar. Confira com isEmpty() antes.`,
        );
      const n = e.itens.pop() as number;
      e.uids.pop();
      e.marca = 'saiu';
      e.valor = n;
      return {
        v: n,
        texto: `pop() remove e devolve ${n}, o item do TOPO: o último que entrou é o primeiro a sair (LIFO).`,
      };
    }
    if (op === 'poll') {
      if (e.itens.length === 0)
        return { v: null, texto: `poll() em fila vazia não dá erro: devolve null.` };
      const n = e.itens.shift() as number;
      e.uids.shift();
      e.marca = 'saiu';
      e.valor = n;
      return {
        v: n,
        texto: `poll() remove e devolve ${n}, o item da FRENTE: o primeiro que entrou é o primeiro a sair (FIFO).`,
      };
    }
    if (op === 'peek') {
      if (e.itens.length === 0)
        return pilha
          ? (() => {
              throw new Falha(
                'semantico',
                `EmptyStackException: ${nome} está vazia, não há topo para espiar.`,
              );
            })()
          : { v: null, texto: 'peek() em fila vazia devolve null.' };
      const n = pilha ? (e.itens[e.itens.length - 1] as number) : (e.itens[0] as number);
      e.marca = 'olhou';
      e.valor = n;
      return {
        v: n,
        texto: `peek() só espia ${pilha ? 'o topo' : 'a frente'}: devolve ${n} sem remover nada.`,
      };
    }
    if (op === 'size')
      return {
        v: e.itens.length,
        texto: `size() devolve quantos itens existem: ${e.itens.length}.`,
      };
    if (op === 'isEmpty')
      return {
        v: e.itens.length === 0,
        texto: `isEmpty() devolve ${e.itens.length === 0} (${e.itens.length === 0 ? 'não há itens' : 'há itens'}).`,
      };
    throw new Falha(
      'semantico',
      `O método ${op}() não existe aqui. Use push, pop, add, poll, peek, size ou isEmpty.`,
    );
  }

  for (let i = 0; i < linhas.length; i++) {
    const n = i + 1;
    const l = (linhas[i] as string).trim();
    if (l === '' || l.startsWith('//')) continue;
    try {
      if (!l.endsWith(';'))
        throw new Falha('sintaxe', 'Faltou o ponto e vírgula (;) no fim da linha.');
      const c = l.slice(0, -1).trim();
      passo++;
      let m = new RegExp(
        `^(Stack|Queue)<Integer>\\s+(${ID})\\s*=\\s*new\\s+(Stack|LinkedList)<>\\(\\)$`,
      ).exec(c);
      if (m) {
        const [, t, nome, cons] = m as unknown as [string, string, string, string];
        if ((t === 'Stack') !== (cons === 'Stack'))
          throw new Falha(
            'semantico',
            t === 'Stack'
              ? 'Uma Stack se cria com new Stack<>().'
              : 'Uma Queue se cria com new LinkedList<>().',
          );
        if (est.has(nome)) throw new Falha('semantico', `A variável "${nome}" já foi declarada.`);
        limpar();
        est.set(nome, {
          nome,
          tipo: t === 'Stack' ? 'pilha' : 'fila',
          itens: [],
          uids: [],
          marca: null,
          valor: null,
        });
        foto(
          n,
          `${nome} é ${t === 'Stack' ? 'uma pilha vazia (último a entrar, primeiro a sair)' : 'uma fila vazia (primeiro a entrar, primeiro a sair)'}.`,
        );
        continue;
      }
      m = new RegExp(`^System\\.out\\.println\\((${ID})\\.(${ID})\\((.*)\\)\\)$`).exec(c);
      if (m) {
        const [, nome, op, arg] = m as unknown as [string, string, string, string];
        const r = chamar(nome, op, arg);
        saida.push(String(r.v === undefined ? '' : r.v));
        foto(n, `${r.texto} O resultado é mostrado no console.`);
        continue;
      }
      m = new RegExp(`^(${ID})\\.(${ID})\\((.*)\\)$`).exec(c);
      if (m) {
        const [, nome, op, arg] = m as unknown as [string, string, string, string];
        const r = chamar(nome, op, arg);
        foto(n, r.texto);
        continue;
      }
      if (/^(int|String|List|Map|Set|var)\b/.test(c))
        throw new Falha(
          'limite',
          'Este laboratório só entende Stack<Integer>, Queue<Integer> e suas operações.',
        );
      throw new Falha(
        'sintaxe',
        'Não entendi este comando. Exemplos: p.push(3); f.poll(); System.out.println(p.pop());',
      );
    } catch (e) {
      if (e instanceof Falha)
        return {
          ok: false,
          erro: { linha: n, mensagem: e.message, tipo: e.tipo },
          snapshots: snaps,
        };
      throw e;
    }
  }
  return { ok: true, snapshots: snaps };
}
