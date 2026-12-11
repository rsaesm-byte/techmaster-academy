/**
 * Simulação didática do event loop do JavaScript (não é um motor JS).
 * Entende: console.log("..."), setTimeout(fn, ms), queueMicrotask(fn),
 * Promise.resolve().then(fn).then(fn) e funções de seta () => ... (com { } ou expressão).
 */

export interface ErroLoop {
  linha: number;
  mensagem: string;
  tipo: 'sintaxe' | 'limite';
}

export interface ItemFila {
  id: number;
  rotulo: string;
}
export interface Temporizador extends ItemFila {
  /** Tempo virtual (ms) em que o timer vence. */
  vence: number;
  ms: number;
}

export interface SnapLoop {
  passo: number;
  /** Linha (1-based) que acabou de executar; 0 = nenhuma. */
  linha: number;
  pilha: string[];
  apis: Temporizador[];
  micro: ItemFila[];
  tarefas: ItemFila[];
  saida: string[];
  /** Relógio virtual em ms. */
  tempo: number;
  explicacao: string;
  /** Marca de qual fila acabou de mudar, para realce. */
  destaque: 'pilha' | 'apis' | 'micro' | 'tarefas' | 'console' | null;
}

export type ResultadoLoop =
  { ok: true; snapshots: SnapLoop[] } | { ok: false; erro: ErroLoop; snapshots: SnapLoop[] };

interface Cb {
  rotulo: string;
  stmts: Stmt[];
}
type Stmt =
  | { k: 'log'; texto: string; linha: number }
  | { k: 'timeout'; cb: Cb; ms: number; linha: number }
  | { k: 'micro'; cb: Cb; linha: number }
  | { k: 'then'; cadeia: Cb[]; linha: number };

class Falha extends Error {
  constructor(
    public tipo: 'sintaxe' | 'limite',
    msg: string,
    public linha: number,
  ) {
    super(msg);
  }
}

const MAX_PASSOS = 300;

/** Divide `t` em `sep` no nível 0 de parênteses/chaves, respeitando strings. */
function dividir(t: string, sep: string, base: number): { texto: string; inicio: number }[] {
  const partes: { texto: string; inicio: number }[] = [];
  let prof = 0;
  let asp: string | null = null;
  let ini = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t[i] as string;
    if (asp) {
      if (c === '\\') i++;
      else if (c === asp) asp = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') asp = c;
    else if (c === '(' || c === '{' || c === '[') prof++;
    else if (c === ')' || c === '}' || c === ']') prof--;
    else if (c === sep && prof === 0) {
      partes.push({ texto: t.slice(ini, i), inicio: base + ini });
      ini = i + 1;
    }
  }
  partes.push({ texto: t.slice(ini), inicio: base + ini });
  return partes;
}

function parametros(t: string, base: number, fonte: string): { conteudo: string; fim: number } {
  // t começa logo depois do "(" de abertura; devolve o conteúdo até o ")" correspondente.
  let prof = 1;
  let asp: string | null = null;
  for (let i = 0; i < t.length; i++) {
    const c = t[i] as string;
    if (asp) {
      if (c === '\\') i++;
      else if (c === asp) asp = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') asp = c;
    else if (c === '(' || c === '{') prof++;
    else if (c === ')' || c === '}') {
      prof--;
      if (prof === 0) return { conteudo: t.slice(0, i), fim: i };
    }
  }
  throw new Falha('sintaxe', 'Faltou fechar um parêntese ")".', linhaDe(fonte, base));
}

const linhaDe = (fonte: string, pos: number) => fonte.slice(0, pos).split('\n').length;

function primeiroNaoVazio(t: string, ini: number): number {
  let i = 0;
  while (i < t.length && /\s/.test(t[i] as string)) i++;
  return ini + i;
}

function lerTexto(arg: string, linha: number): string {
  const a = arg.trim();
  const m = /^(["'])(.*)\1$/s.exec(a);
  if (m) return m[2] as string;
  if (/^-?\d+(\.\d+)?$/.test(a)) return a;
  throw new Falha(
    'limite',
    'Neste laboratório o console.log só entende um texto entre aspas ou um número.',
    linha,
  );
}

function parseCb(texto: string, inicio: number, fonte: string): Cb {
  const t = texto.trim();
  const off = primeiroNaoVazio(texto, inicio);
  const linha = linhaDe(fonte, off);
  const m = /^\(\s*\)\s*=>\s*([\s\S]*)$/.exec(t);
  if (!m) {
    throw new Falha(
      'limite',
      'Use uma função de seta sem parâmetros: () => console.log("x") ou () => { ... }.',
      linha,
    );
  }
  const corpoBruto = m[1] as string;
  const posCorpo = off + (t.length - corpoBruto.length);
  const c = corpoBruto.trim();
  let stmts: Stmt[];
  if (c.startsWith('{')) {
    if (!c.endsWith('}')) throw new Falha('sintaxe', 'Faltou fechar a chave } da função.', linha);
    const dentro = c.slice(1, -1);
    stmts = parseStmts(dentro, primeiroNaoVazio(corpoBruto, posCorpo) + 1, fonte);
  } else {
    stmts = parseStmts(c, primeiroNaoVazio(corpoBruto, posCorpo), fonte);
  }
  return { rotulo: t.length > 38 ? `${t.slice(0, 36)}…` : t, stmts };
}

function parseStmts(texto: string, inicio: number, fonte: string): Stmt[] {
  const r: Stmt[] = [];
  for (const p of dividir(texto, ';', inicio)) {
    if (p.texto.trim() === '' || p.texto.trim().startsWith('//')) continue;
    r.push(parseStmt(p.texto, p.inicio, fonte));
  }
  return r;
}

function parseStmt(texto: string, inicio: number, fonte: string): Stmt {
  const t = texto.trim();
  const off = primeiroNaoVazio(texto, inicio);
  const linha = linhaDe(fonte, off);
  let aberto = 0;
  let asp: string | null = null;
  for (const c of t) {
    if (asp) {
      if (c === asp) asp = null;
    } else if (c === '"' || c === "'" || c === '`') asp = c;
    else if (c === '(' || c === '{') aberto++;
    else if (c === ')' || c === '}') aberto--;
  }
  if (aberto > 0) throw new Falha('sintaxe', 'Faltou fechar um parêntese ")" ou chave "}".', linha);
  let m = /^console\.log\(([\s\S]*)\)$/.exec(t);
  if (m) return { k: 'log', texto: lerTexto(m[1] as string, linha), linha };
  m = /^setTimeout\(([\s\S]*)\)$/.exec(t);
  if (m) {
    const args = dividir(m[1] as string, ',', off + 'setTimeout('.length);
    const msTxt = (args[1]?.texto ?? '0').trim();
    if (args.length > 2 || !/^\d+$/.test(msTxt))
      throw new Falha('sintaxe', 'Use setTimeout(() => ..., 100); com o tempo em ms.', linha);
    return {
      k: 'timeout',
      cb: parseCb(
        (args[0] as { texto: string }).texto,
        (args[0] as { inicio: number }).inicio,
        fonte,
      ),
      ms: Number(msTxt),
      linha,
    };
  }
  m = /^queueMicrotask\(([\s\S]*)\)$/.exec(t);
  if (m) {
    return {
      k: 'micro',
      cb: parseCb(m[1] as string, off + 'queueMicrotask('.length, fonte),
      linha,
    };
  }
  if (/^Promise\.resolve\(\s*\)/.test(t)) {
    let resto = t.replace(/^Promise\.resolve\(\s*\)/, '');
    let pos = off + (t.length - resto.length);
    const cadeia: Cb[] = [];
    while (resto.length > 0) {
      const mt = /^\s*\.then\(/.exec(resto);
      if (!mt) {
        throw new Falha(
          'limite',
          'Depois de Promise.resolve() este laboratório só entende .then(() => ...).',
          linha,
        );
      }
      const abre = mt[0].length;
      const { conteudo, fim } = parametros(resto.slice(abre), pos + abre, fonte);
      cadeia.push(parseCb(conteudo, pos + abre, fonte));
      resto = resto.slice(abre + fim + 1);
      pos += abre + fim + 1;
    }
    if (cadeia.length === 0)
      throw new Falha('limite', 'Adicione um .then(() => ...) após Promise.resolve().', linha);
    return { k: 'then', cadeia, linha };
  }
  if (/^(async|await|fetch|new\s+Promise|let|const|var|function)\b/.test(t))
    throw new Falha(
      'limite',
      'Esta simulação ainda não entende variáveis, funções nomeadas, async/await nem fetch. Use console.log, setTimeout, queueMicrotask e Promise.resolve().then.',
      linha,
    );
  throw new Falha(
    'sintaxe',
    'Não entendi este comando. Use console.log("x"), setTimeout(() => ..., ms), queueMicrotask(() => ...) ou Promise.resolve().then(() => ...).',
    linha,
  );
}

export function executarLoop(fonte: string): ResultadoLoop {
  const snaps: SnapLoop[] = [];
  const estado = {
    pilha: [] as string[],
    apis: [] as Temporizador[],
    micro: [] as (ItemFila & { cb: Cb; resto: Cb[] })[],
    tarefas: [] as (ItemFila & { cb: Cb })[],
    saida: [] as string[],
    tempo: 0,
  };
  let passo = 0;
  let proximoId = 1;
  const pendentesTimer = new Map<number, Cb>();

  const foto = (linha: number, explicacao: string, destaque: SnapLoop['destaque']) => {
    if (snaps.length > MAX_PASSOS)
      throw new Falha(
        'limite',
        `A simulação parou depois de ${MAX_PASSOS} passos (possível repetição infinita).`,
        linha || 1,
      );
    snaps.push({
      passo,
      linha,
      pilha: [...estado.pilha],
      apis: estado.apis.map((a) => ({ ...a })),
      micro: estado.micro.map((x) => ({ id: x.id, rotulo: x.rotulo })),
      tarefas: estado.tarefas.map((x) => ({ id: x.id, rotulo: x.rotulo })),
      saida: [...estado.saida],
      tempo: estado.tempo,
      explicacao,
      destaque,
    });
  };

  function rodarStmts(stmts: Stmt[]) {
    for (const s of stmts) {
      passo++;
      if (s.k === 'log') {
        estado.saida.push(s.texto);
        foto(
          s.linha,
          `console.log mostra "${s.texto}" no console.${estado.pilha.length > 1 ? ' Está dentro de um callback que acabou de ser tirado da fila.' : ' É síncrono: acontece na hora.'}`,
          'console',
        );
      } else if (s.k === 'timeout') {
        const id = proximoId++;
        estado.apis.push({ id, rotulo: s.cb.rotulo, vence: estado.tempo + s.ms, ms: s.ms });
        pendentesTimer.set(id, s.cb);
        foto(
          s.linha,
          `setTimeout entrega o timer (${s.ms} ms) ao navegador (Web APIs) e o código continua. Mesmo com 0 ms, o callback NÃO roda agora: ele só entra na fila de tarefas depois.`,
          'apis',
        );
      } else if (s.k === 'micro') {
        estado.micro.push({ id: proximoId++, rotulo: s.cb.rotulo, cb: s.cb, resto: [] });
        foto(
          s.linha,
          'queueMicrotask coloca o callback na fila de microtarefas, que tem prioridade sobre a fila de tarefas.',
          'micro',
        );
      } else {
        const [primeiro, ...resto] = s.cadeia as [Cb, ...Cb[]];
        estado.micro.push({ id: proximoId++, rotulo: primeiro.rotulo, cb: primeiro, resto });
        foto(
          s.linha,
          'Promise.resolve() já está resolvida, então o .then() enfileira o callback como microtarefa (e os .then seguintes esperam o anterior terminar).',
          'micro',
        );
      }
    }
  }

  function executarCallback(nome: string, cb: Cb, linhaRef: number, onde: SnapLoop['destaque']) {
    passo++;
    estado.pilha.push(nome);
    foto(
      linhaRef,
      `O event loop move "${cb.rotulo}" para a pilha de chamadas e começa a executá-lo.`,
      'pilha',
    );
    rodarStmts(cb.stmts);
    estado.pilha.pop();
    passo++;
    foto(
      linhaRef,
      `O callback terminou e saiu da pilha${onde === 'micro' ? '. As microtarefas continuam sendo esvaziadas' : ''}.`,
      'pilha',
    );
  }

  try {
    const stmts = parseStmts(fonte, 0, fonte);
    foto(0, 'Estado inicial: pilha vazia, filas vazias.', null);
    // Script principal
    passo++;
    estado.pilha.push('script principal');
    foto(
      1,
      'O script principal entra na pilha e executa de cima para baixo, de forma síncrona.',
      'pilha',
    );
    rodarStmts(stmts);
    estado.pilha.pop();
    passo++;
    foto(
      0,
      'O script principal terminou: a pilha está vazia. Agora o event loop age: primeiro as microtarefas, depois UMA tarefa.',
      'pilha',
    );

    for (;;) {
      while (estado.micro.length > 0) {
        const mt = estado.micro.shift() as (typeof estado.micro)[number];
        executarCallback('microtarefa', mt.cb, linhaPrimeira(mt.cb), 'micro');
        if (mt.resto.length > 0) {
          const [prox, ...resto] = mt.resto as [Cb, ...Cb[]];
          estado.micro.push({ id: proximoId++, rotulo: prox.rotulo, cb: prox, resto });
          passo++;
          foto(
            0,
            'O .then seguinte é enfileirado agora, só depois que o anterior terminou.',
            'micro',
          );
        }
      }
      if (estado.tarefas.length === 0) {
        if (estado.apis.length === 0) break;
        const menor = Math.min(...estado.apis.map((a) => a.vence));
        estado.tempo = Math.max(estado.tempo, menor);
        const vencidos = estado.apis
          .filter((a) => a.vence <= estado.tempo)
          .sort((a, b) => a.vence - b.vence || a.id - b.id);
        estado.apis = estado.apis.filter((a) => a.vence > estado.tempo);
        for (const v of vencidos) {
          estado.tarefas.push({ id: v.id, rotulo: v.rotulo, cb: pendentesTimer.get(v.id) as Cb });
        }
        passo++;
        foto(
          0,
          `Passam-se ${menor} ms: o navegador move o timer vencido para a fila de tarefas.`,
          'tarefas',
        );
      }
      const tarefa = estado.tarefas.shift() as (typeof estado.tarefas)[number];
      executarCallback('tarefa (timer)', tarefa.cb, linhaPrimeira(tarefa.cb), 'micro');
    }
    passo++;
    foto(0, 'Pilha e filas vazias: o programa terminou.', 'console');
    return { ok: true, snapshots: snaps };
  } catch (e) {
    if (e instanceof Falha) {
      return {
        ok: false,
        erro: { linha: e.linha, mensagem: e.message, tipo: e.tipo },
        snapshots: snaps,
      };
    }
    throw e;
  }
}

function linhaPrimeira(cb: Cb): number {
  return cb.stmts[0]?.linha ?? 0;
}
