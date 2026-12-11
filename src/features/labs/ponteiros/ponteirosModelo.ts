/**
 * Simulação didática de ponteiros em C++ (não é um compilador, e os endereços são fictícios).
 * Aceita: int x = 10; int* p = &x; int* p = nullptr; int* q = p; *p = expr; p = &y; p = nullptr;
 * x = expr; std::cout << expr; (expr: número, variável, *p, &x ou p; com um + ou -).
 * Linhas de #include, using, int main() {, } e return 0; são ignoradas.
 */

export interface Casa {
  nome: string;
  tipo: 'int' | 'ptr' | 'heap';
  endereco: number;
  /** Só para blocos do heap: ainda não foi liberado com delete? (nas outras casas é sempre true) */
  vivo: boolean;
  /** Ponteiro inteligente (std::unique_ptr)? */
  unico: boolean;
  /** Valor de um int. */
  valor: number | null;
  /** Para ponteiros: nome do alvo, 'nullptr' ou '?' (não inicializado). */
  alvo: string | null;
}

export interface SnapPtr {
  passo: number;
  linha: number;
  casas: Casa[];
  saida: string[];
  explicacao: string;
  /** Variável int escrita neste passo e como. */
  escrita: { nome: string; via: 'direta' | 'ponteiro' } | null;
  /** Casa realçada (alvo da operação). */
  foco: string | null;
}

export interface ErroPtr {
  linha: number;
  mensagem: string;
  tipo: 'sintaxe' | 'semantico' | 'segfault' | 'limite';
}

export type ResultadoPtr =
  | { ok: true; snapshots: SnapPtr[]; vazamentos: string[] }
  | { ok: false; erro: ErroPtr; snapshots: SnapPtr[] };

class Falha extends Error {
  constructor(
    public tipo: ErroPtr['tipo'],
    msg: string,
  ) {
    super(msg);
  }
}

const ID = '[A-Za-z_][A-Za-z0-9_]*';
const BASE = 0x1000;
const MAX_VARS = 8;
const MAX_HEAP = 6;
const BASE_HEAP = 0x5000;
export const hex = (n: number) => `0x${n.toString(16)}`;
const rotulo = (c: Casa) => (c.tipo === 'heap' ? `o bloco do heap em ${hex(c.endereco)}` : c.nome);

export function executarPonteiros(fonte: string): ResultadoPtr {
  const linhas = fonte.split('\n');
  const mem = new Map<string, Casa>();
  const saida: string[] = [];
  const snaps: SnapPtr[] = [];
  let proximo = BASE;
  let proximoHeap = BASE_HEAP;
  let blocos = 0;
  /** Pilha de escopos ({ }): o primeiro é o programa todo. */
  const escopos: string[][] = [[]];
  let passo = 0;

  const foto = (
    linha: number,
    explicacao: string,
    foco: string | null = null,
    escrita: SnapPtr['escrita'] = null,
  ) =>
    snaps.push({
      passo,
      linha,
      casas: [...mem.values()].map((c) => ({ ...c })),
      saida: [...saida],
      explicacao,
      escrita,
      foco,
    });
  foto(0, 'Memória vazia: nenhuma variável criada ainda.');

  const obter = (nome: string): Casa => {
    const c = mem.get(nome);
    if (!c)
      throw new Falha(
        'semantico',
        `A variável "${nome}" não existe. Declare antes (ex.: int ${nome} = 0;).`,
      );
    return c;
  };
  const inteira = (nome: string): Casa => {
    const c = obter(nome);
    if (c.tipo !== 'int')
      throw new Falha(
        'semantico',
        `"${nome}" é um ponteiro, não um int. Use *${nome} para chegar ao valor.`,
      );
    return c;
  };
  const ponteiro = (nome: string): Casa => {
    const c = obter(nome);
    if (c.tipo !== 'ptr')
      throw new Falha(
        'semantico',
        `"${nome}" é um int, não um ponteiro. Só ponteiros podem usar * ou guardar um endereço.`,
      );
    return c;
  };
  const alvoDe = (p: Casa): Casa => {
    if (p.alvo === 'nullptr')
      throw new Falha(
        'segfault',
        `Falha de segmentação: *${p.nome} com ${p.nome} == nullptr. Nunca desreferencie um ponteiro nulo.`,
      );
    if (p.alvo === '?' || p.alvo === null)
      throw new Falha(
        'segfault',
        `Comportamento indefinido: ${p.nome} nunca foi inicializado e aponta para lixo. Inicialize com &variável ou nullptr.`,
      );
    if (!mem.has(p.alvo))
      throw new Falha(
        'segfault',
        `Ponteiro pendurado: ${p.nome} aponta para "${p.alvo}", que já saiu do escopo e foi destruída.`,
      );
    const b = mem.get(p.alvo);
    if (b?.tipo === 'heap') {
      if (!b.vivo)
        throw new Falha(
          'segfault',
          `Uso após liberação (use-after-free): ${p.nome} ainda guarda o endereço de um bloco que já passou por delete. Depois do delete, faça ${p.nome} = nullptr;.`,
        );
      return b;
    }
    return inteira(p.alvo);
  };
  const aloca = (nome: string, tipo: Casa['tipo']): Casa => {
    if (mem.has(nome)) throw new Falha('semantico', `A variável "${nome}" já foi declarada.`);
    if ([...mem.values()].filter((x) => x.tipo !== 'heap').length >= MAX_VARS)
      throw new Falha('limite', `Limite de ${MAX_VARS} variáveis nesta simulação.`);
    const tam = tipo === 'int' ? 4 : 8;
    if (proximo % tam !== 0) proximo += tam - (proximo % tam);
    const c: Casa = {
      nome,
      tipo,
      endereco: proximo,
      vivo: true,
      unico: false,
      valor: null,
      alvo: null,
    };
    proximo += tam;
    escopos[escopos.length - 1]?.push(nome);
    mem.set(nome, c);
    return c;
  };

  /** Valor numérico de um operando (usado em cálculos e impressão). */
  const operando = (t: string): { v: number; texto: string } => {
    t = t.trim();
    let m: RegExpExecArray | null;
    if (/^-?\d+$/.test(t)) return { v: Number(t), texto: t };
    if ((m = new RegExp(`^\\*\\s*(${ID})$`).exec(t))) {
      const alvo = alvoDe(ponteiro(m[1] as string));
      return {
        v: alvo.valor as number,
        texto: `*${m[1]} (o valor de ${rotulo(alvo)}, ${alvo.valor})`,
      };
    }
    if ((m = new RegExp(`^&\\s*(${ID})$`).exec(t))) {
      const c = inteira(m[1] as string);
      return { v: c.endereco, texto: `&${c.nome} (endereço ${hex(c.endereco)})` };
    }
    if (new RegExp(`^${ID}$`).test(t)) {
      const c = obter(t);
      if (c.tipo === 'int') return { v: c.valor as number, texto: `${t} (${c.valor})` };
      if (c.alvo === 'nullptr') return { v: 0, texto: `${t} (nullptr)` };
      if (c.alvo === '?' || c.alvo === null)
        throw new Falha(
          'segfault',
          `${t} nunca foi inicializado: ler dele é comportamento indefinido.`,
        );
      return {
        v: inteira(c.alvo).endereco,
        texto: `${t} (endereço ${hex(inteira(c.alvo).endereco)})`,
      };
    }
    throw new Falha('sintaxe', `Não entendi "${t}". Use número, variável, *ponteiro ou &variável.`);
  };
  const expr = (t: string): { v: number; texto: string } => {
    const m = /^(.+?)\s([+-])\s(.+)$/.exec(t.trim());
    if (!m) return operando(t);
    const a = operando(m[1] as string);
    const b = operando(m[3] as string);
    return { v: m[2] === '+' ? a.v + b.v : a.v - b.v, texto: `${a.v} ${m[2]} ${b.v}` };
  };
  const criaBloco = (texto: string): string => {
    if (blocos >= MAX_HEAP)
      throw new Falha('limite', `Limite de ${MAX_HEAP} alocações nesta simulação.`);
    const v = expr(texto);
    const b: Casa = {
      nome: `#${++blocos}`,
      tipo: 'heap',
      endereco: proximoHeap,
      vivo: true,
      unico: false,
      valor: v.v,
      alvo: null,
    };
    proximoHeap += 16;
    mem.set(b.nome, b);
    return b.nome;
  };
  /** Libera o bloco apontado (se existir e estiver vivo). Devolve o bloco liberado. */
  const liberar = (alvo: string | null): Casa | null => {
    const b = alvo ? mem.get(alvo) : undefined;
    if (b?.tipo === 'heap' && b.vivo) {
      b.vivo = false;
      return b;
    }
    return null;
  };
  /** Lado direito de um unique_ptr: make_unique ou std::move(outro). */
  const origemUnica = (t: string): string => {
    t = t.trim();
    let m: RegExpExecArray | null;
    if ((m = /^std::make_unique<int>\s*\((.*)\)$/.exec(t)))
      return criaBloco(m[1] === '' ? '0' : (m[1] as string));
    if ((m = new RegExp(`^std::move\\s*\\(\\s*(${ID})\\s*\\)$`).exec(t))) {
      const o = ponteiro(m[1] as string);
      if (!o.unico)
        throw new Falha(
          'semantico',
          `std::move só se aplica a unique_ptr aqui; ${o.nome} é um ponteiro comum.`,
        );
      const alvo = o.alvo ?? 'nullptr';
      o.alvo = 'nullptr';
      return alvo === '?' ? 'nullptr' : alvo;
    }
    if (new RegExp(`^${ID}$`).test(t) && mem.get(t)?.unico)
      throw new Falha(
        'semantico',
        `Um unique_ptr não pode ser copiado (só existe um dono). Use std::move(${t}) para transferir.`,
      );
    throw new Falha(
      'sintaxe',
      'Um unique_ptr recebe std::make_unique<int>(valor) ou std::move(outro).',
    );
  };
  /** Lado direito de um ponteiro: &x, nullptr ou outro ponteiro. */
  const endereco = (t: string): string => {
    t = t.trim();
    if (t === 'nullptr') return 'nullptr';
    let m: RegExpExecArray | null;
    if ((m = /^new\s+int\s*\((.*)\)$/.exec(t)))
      return criaBloco(m[1] === '' ? '0' : (m[1] as string));
    if ((m = new RegExp(`^&\\s*(${ID})$`).exec(t))) return inteira(m[1] as string).nome;
    if (new RegExp(`^${ID}$`).test(t)) {
      const q = ponteiro(t);
      if (q.alvo === null || q.alvo === '?')
        throw new Falha('segfault', `${t} nunca foi inicializado: copiar dele propaga lixo.`);
      return q.alvo;
    }
    throw new Falha('sintaxe', 'Um ponteiro recebe &variável, nullptr ou outro ponteiro.');
  };
  const descAlvo = (a: string) => {
    if (a === 'nullptr') return 'nullptr (não aponta para nada)';
    const b = mem.get(a);
    if (b?.tipo === 'heap') return `um bloco novo no heap (${hex(b.endereco)})`;
    return `${a} (${hex(inteira(a).endereco)})`;
  };

  for (let i = 0; i < linhas.length; i++) {
    const n = i + 1;
    const l = (linhas[i] as string).trim();
    if (
      l === '' ||
      l.startsWith('//') ||
      l.startsWith('#include') ||
      /^using\s+namespace/.test(l) ||
      /^int\s+main\s*\(\s*\)\s*\{?$/.test(l) ||
      l === 'return 0;'
    )
      continue;
    if (l === '{') {
      escopos.push([]);
      passo++;
      foto(n, 'Começa um bloco { }: as variáveis criadas aqui morrem no }.');
      continue;
    }
    if (l === '}') {
      if (escopos.length > 1) {
        passo++;
        const nomes = (escopos.pop() as string[]).reverse();
        const partes: string[] = [];
        for (const nome of nomes) {
          const c = mem.get(nome);
          if (!c) continue;
          if (c.unico) {
            const b = liberar(c.alvo);
            partes.push(
              b
                ? `${nome} (unique_ptr) libera sozinho o bloco ${hex(b.endereco)}`
                : `${nome} (unique_ptr vazio) sai sem liberar nada`,
            );
          } else if (c.tipo === 'ptr') {
            const b = c.alvo ? mem.get(c.alvo) : undefined;
            partes.push(
              b?.tipo === 'heap' && b.vivo
                ? `${nome} (ponteiro comum) some, mas NÃO libera o bloco ${hex(b.endereco)}: ninguém mais o alcança`
                : `${nome} (ponteiro comum) some`,
            );
          } else partes.push(`${nome} sai da memória`);
          mem.delete(nome);
        }
        foto(n, `Fim do bloco { }: ${partes.length ? partes.join('; ') : 'nada a destruir'}.`);
      }
      continue;
    }
    try {
      if (!l.endsWith(';'))
        throw new Falha('sintaxe', 'Faltou o ponto e vírgula (;) no fim da linha.');
      const c = l.slice(0, -1).trim();
      passo++;
      let m: RegExpExecArray | null;

      if (
        (m = new RegExp(`^(?:std::unique_ptr<int>|auto)\\s+(${ID})(?:\\s*=\\s*(.+))?$`).exec(c))
      ) {
        if (m[2] === undefined && c.startsWith('auto'))
          throw new Falha(
            'sintaxe',
            'auto precisa de valor inicial (auto p = std::make_unique<int>(5);).',
          );
        const p = aloca(m[1] as string, 'ptr');
        p.unico = true;
        p.alvo = m[2] === undefined ? 'nullptr' : origemUnica(m[2]);
        foto(
          n,
          p.alvo === 'nullptr'
            ? `${p.nome} é um unique_ptr vazio (nullptr): o dono único de nada, por enquanto.`
            : `${p.nome} é um unique_ptr: dono único do bloco ${hex((mem.get(p.alvo) as Casa).endereco)}. Quando ${p.nome} sair do escopo, o bloco é liberado sozinho (RAII).`,
          p.nome,
        );
        continue;
      }
      if ((m = new RegExp(`^(${ID})\\.reset\\(\\)$`).exec(c))) {
        const p = ponteiro(m[1] as string);
        if (!p.unico)
          throw new Falha('semantico', `reset() é de unique_ptr; ${p.nome} é um ponteiro comum.`);
        const b = liberar(p.alvo);
        p.alvo = 'nullptr';
        foto(
          n,
          b
            ? `reset() libera o bloco ${hex(b.endereco)} e ${p.nome} vira nullptr.`
            : `reset() em unique_ptr vazio não faz nada.`,
          p.nome,
        );
        continue;
      }
      if ((m = new RegExp(`^int\\s*\\*\\s*(${ID})(?:\\s*=\\s*(.+))?$`).exec(c))) {
        const p = aloca(m[1] as string, 'ptr');
        if (m[2] === undefined) {
          p.alvo = '?';
          foto(
            n,
            `${p.nome} é um ponteiro (${hex(p.endereco)}) SEM valor inicial: aponta para lixo. Perigoso!`,
            p.nome,
          );
        } else {
          p.alvo = endereco(m[2]);
          foto(
            n,
            `${p.nome} é um ponteiro (${hex(p.endereco)}); guarda o endereço de ${descAlvo(p.alvo)}.`,
            p.nome,
          );
        }
        continue;
      }
      if ((m = new RegExp(`^int\\s+(${ID})\\s*=\\s*(.+)$`).exec(c))) {
        const v = expr(m[2] as string);
        const x = aloca(m[1] as string, 'int');
        x.valor = v.v;
        foto(
          n,
          `${x.nome} é um int guardado no endereço ${hex(x.endereco)} com valor ${x.valor}.`,
          x.nome,
        );
        continue;
      }
      if (/^int\s+[A-Za-z_]\w*$/.test(c))
        throw new Falha('limite', 'Neste laboratório, todo int começa com valor (int x = 0;).');
      if ((m = new RegExp(`^delete\\s+(${ID})$`).exec(c))) {
        const p = ponteiro(m[1] as string);
        if (p.unico)
          throw new Falha(
            'semantico',
            `${p.nome} é um unique_ptr: não use delete, ele libera sozinho ao sair do escopo ou com reset().`,
          );
        if (p.alvo === 'nullptr') {
          foto(n, `delete ${p.nome} com ${p.nome} == nullptr é seguro e não faz nada.`, p.nome);
          continue;
        }
        if (p.alvo === null || p.alvo === '?')
          throw new Falha(
            'segfault',
            `${p.nome} nunca foi inicializado: delete em lixo é comportamento indefinido.`,
          );
        const b = mem.get(p.alvo);
        if (b?.tipo !== 'heap')
          throw new Falha(
            'semantico',
            `delete só vale para memória criada com new. ${p.alvo} está na pilha e é liberada sozinha.`,
          );
        if (!b.vivo)
          throw new Falha(
            'segfault',
            `Liberação dupla (double free): o bloco apontado por ${p.nome} já passou por delete.`,
          );
        b.vivo = false;
        foto(
          n,
          `delete devolve o bloco ${hex(b.endereco)} ao sistema. ${p.nome} NÃO muda: continua guardando o endereço antigo (ponteiro pendurado) até receber nullptr.`,
          b.nome,
        );
        continue;
      }
      if ((m = new RegExp(`^\\*\\s*(${ID})\\s*=\\s*(.+)$`).exec(c))) {
        const alvo = alvoDe(ponteiro(m[1] as string));
        const v = expr(m[2] as string);
        alvo.valor = v.v;
        foto(
          n,
          `*${m[1]} = ${v.v} segue o endereço guardado em ${m[1]} até ${rotulo(alvo)} e escreve lá: ${rotulo(alvo)} agora vale ${v.v}. (Escrita via ponteiro.)`,
          alvo.nome,
          {
            nome: alvo.nome,
            via: 'ponteiro',
          },
        );
        continue;
      }
      if ((m = new RegExp(`^(${ID})\\s*=\\s*(.+)$`).exec(c))) {
        const dest = obter(m[1] as string);
        if (dest.tipo === 'ptr' && dest.unico) {
          const novo = origemUnica(m[2] as string);
          const velho = liberar(dest.alvo);
          dest.alvo = novo;
          foto(
            n,
            `${dest.nome} assume um novo bloco${velho ? ` e libera antes o bloco antigo ${hex(velho.endereco)}` : ''}: o unique_ptr nunca deixa vazar o que possuía.`,
            dest.nome,
          );
        } else if (dest.tipo === 'ptr') {
          dest.alvo = endereco(m[2] as string);
          foto(
            n,
            `${dest.nome} passa a guardar o endereço de ${descAlvo(dest.alvo)}. O ponteiro mudou de alvo; nenhum int foi alterado.`,
            dest.nome,
          );
        } else {
          const v = expr(m[2] as string);
          dest.valor = v.v;
          foto(n, `${dest.nome} recebe ${v.v} diretamente.`, dest.nome, {
            nome: dest.nome,
            via: 'direta',
          });
        }
        continue;
      }
      if ((m = /^(?:std::)?cout\s*<<\s*(.+?)(?:\s*<<\s*(?:std::)?endl)?$/.exec(c))) {
        const v = operando(m[1] as string);
        const bruto = (m[1] as string).trim();
        const ehEndereco =
          bruto.startsWith('&') ||
          (new RegExp(`^${ID}$`).test(bruto) && mem.get(bruto)?.tipo === 'ptr');
        const t = ehEndereco ? hex(v.v) : String(v.v);
        saida.push(t);
        foto(n, `Imprime ${v.texto}: ${t}.`);
        continue;
      }
      throw new Falha(
        'sintaxe',
        'Não entendi este comando. Exemplos: int* p = &x; *p = 5; p = nullptr; std::cout << *p;',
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
  const vazamentos = [...mem.values()]
    .filter((c) => c.tipo === 'heap' && c.vivo)
    .map((c) => c.nome);
  if (vazamentos.length > 0) {
    passo++;
    foto(
      linhas.length,
      `Fim do programa: ${vazamentos.length} bloco(s) do heap nunca passaram por delete. Isso é um vazamento de memória (memory leak).`,
      vazamentos[0] ?? null,
    );
  }
  return { ok: true, snapshots: snaps, vazamentos };
}

export interface PassoPtr {
  titulo: string;
  etiqueta: string;
  texto: string;
  mudou: string[];
}

export function passosPonteiros(snaps: SnapPtr[]): PassoPtr[] {
  return snaps.map((s, i) => {
    const a = snaps[i - 1];
    const m: string[] = [];
    for (const c of s.casas) {
      const antes = a?.casas.find((x) => x.nome === c.nome);
      if (!antes)
        m.push(
          c.tipo === 'heap'
            ? `novo bloco no heap em ${hex(c.endereco)}`
            : `nova variável ${c.tipo === 'ptr' ? 'ponteiro ' : ''}${c.nome} em ${hex(c.endereco)}`,
        );
      else if (c.tipo === 'heap' && c.vivo !== antes.vivo)
        m.push(`bloco ${hex(c.endereco)} liberado`);
      else if (c.tipo !== 'ptr' && c.valor !== antes.valor)
        m.push(`${c.nome}: ${antes.valor} → ${c.valor}`);
      else if (c.tipo === 'ptr' && c.alvo !== antes.alvo) m.push(`${c.nome} aponta para ${c.alvo}`);
    }
    if (a && s.saida.length > a.saida.length)
      m.push(`console: ${s.saida.slice(a.saida.length).join(' | ')}`);
    const etiqueta =
      i > 0 && s.explicacao.startsWith('Fim do programa')
        ? 'Vazamento'
        : s.explicacao.startsWith('Fim do bloco') || s.explicacao.startsWith('Começa um bloco')
          ? 'Escopo'
          : i === 0
            ? 'Início'
            : s.escrita
              ? s.escrita.via === 'ponteiro'
                ? 'Via ponteiro'
                : 'Atribuição'
              : s.explicacao.startsWith('delete')
                ? 'Liberar'
                : s.saida.length > (a?.saida.length ?? 0)
                  ? 'Imprimir'
                  : 'Declarar';
    return {
      titulo: i === 0 ? 'Memória vazia' : (s.explicacao.split(/[.:]/)[0] ?? '').slice(0, 40),
      etiqueta,
      texto: s.explicacao,
      mudou: m,
    };
  });
}

export const CODIGO_INICIAL_PTR = 'int x = 10;\nint* p = &x;\n*p = 20;\nstd::cout << x;';
export const PREVISAO_PTR = 'O que o programa imprime no console?';
export const esperadoPtr = (s: SnapPtr[]): string => (s[s.length - 1] as SnapPtr).saida.join(' ');
export const META_PTR =
  'Mude o valor de x para 42 SEM escrever "x = 42;": use um ponteiro para x e atribua por ele. Depois imprima x.';
export const DICAS_PTR = [
  'Conceito: um ponteiro guarda o endereço de outra variável; *p alcança a variável apontada, para ler ou escrever.',
  'Direção: declare x, crie int* p = &x; e escreva *p = 42; (nunca x = 42 depois da declaração).',
  'Exemplo parcial: int x = 1; int* p = &x; *p = ...; std::cout << x;',
];

export function verificarPtr(todos: SnapPtr[]): { ok: boolean; feedback: string } {
  const f = todos[todos.length - 1] as SnapPtr;
  const x = f.casas.find((c) => c.nome === 'x');
  if (!x) return { ok: false, feedback: 'Declare uma variável chamada x (int x = ...;).' };
  if (todos.some((s) => s.escrita?.nome === 'x' && s.escrita.via === 'direta'))
    return {
      ok: false,
      feedback:
        'Você atribuiu a x diretamente. O desafio é mudar x só através do ponteiro (*p = ...).',
    };
  if (!todos.some((s) => s.escrita?.nome === 'x' && s.escrita.via === 'ponteiro'))
    return {
      ok: false,
      feedback: 'Nenhuma escrita em x foi feita por ponteiro. Crie int* p = &x; e use *p = ... .',
    };
  if (x.valor !== 42) return { ok: false, feedback: `x vale ${x.valor}; o esperado é 42.` };
  if (f.saida[f.saida.length - 1] !== '42')
    return {
      ok: false,
      feedback: 'Falta imprimir x no final (std::cout << x;) para o console mostrar 42.',
    };
  return {
    ok: true,
    feedback:
      'Correto: x mudou para 42 sem nenhuma atribuição direta. O ponteiro guardou o endereço de x e *p escreveu lá.',
  };
}

export const CODIGO_INICIAL_HEAP =
  'int* p = new int(5);\nstd::cout << *p;\ndelete p;\np = nullptr;';
export const META_HEAP =
  'Aloque um int no heap com new, use-o (imprima o valor), libere com delete e termine sem vazamento e sem nenhum ponteiro pendurado (aponte para nullptr depois do delete).';
export const DICAS_HEAP = [
  'Conceito: tudo que nasce com new precisa de um delete. Depois do delete o ponteiro ainda guarda o endereço antigo, então ele fica "pendurado".',
  'Direção: int* p = new int(...); use *p; delete p; p = nullptr; — nessa ordem.',
  'Exemplo: int* p = new int(7); std::cout << *p; delete p; p = nullptr;',
];

export function verificarHeap(
  todos: SnapPtr[],
  vazamentos: string[],
): { ok: boolean; feedback: string } {
  const f = todos[todos.length - 1] as SnapPtr;
  const blocos = f.casas.filter((c) => c.tipo === 'heap');
  if (blocos.length === 0)
    return { ok: false, feedback: 'Nenhuma alocação no heap: use int* p = new int(5);.' };
  if (vazamentos.length > 0)
    return {
      ok: false,
      feedback: `Vazamento: ${vazamentos.length} bloco(s) nunca foram liberados. Cada new precisa do seu delete.`,
    };
  if (!todos.some((s) => s.saida.length > 0))
    return { ok: false, feedback: 'Use o valor alocado antes de liberar (std::cout << *p;).' };
  const pendurado = f.casas.find(
    (c) => c.tipo === 'ptr' && c.alvo !== null && blocos.some((b) => b.nome === c.alvo),
  );
  if (pendurado)
    return {
      ok: false,
      feedback: `${pendurado.nome} ainda aponta para um bloco liberado (ponteiro pendurado). Depois do delete, atribua nullptr.`,
    };
  return {
    ok: true,
    feedback:
      'Correto: new, uso, delete e nullptr — sem vazamento e sem ponteiro pendurado. Em C++ moderno, ponteiros inteligentes (unique_ptr) fazem esse delete por você.',
  };
}

export const CODIGO_INICIAL_RAII =
  '{\n    std::unique_ptr<int> p = std::make_unique<int>(5);\n    std::cout << *p;\n}';
export const META_RAII =
  'Dentro de um bloco { }, crie um unique_ptr com std::make_unique, use o valor (imprima) e deixe o bloco terminar: o bloco do heap precisa ser liberado SEM você escrever delete e sem vazamento.';
export const DICAS_RAII = [
  'Conceito: RAII = o recurso (memória) pertence a um objeto local; quando o objeto sai do escopo, o destrutor libera. unique_ptr faz isso com new/delete por você.',
  'Direção: abra { , declare std::unique_ptr<int> p = std::make_unique<int>(...); imprima *p; feche }.',
  'Exemplo: { std::unique_ptr<int> p = std::make_unique<int>(7); std::cout << *p; }',
];

export function verificarRaii(
  todos: SnapPtr[],
  vazamentos: string[],
  fonte: string,
): { ok: boolean; feedback: string } {
  if (/\bdelete\b/.test(fonte) || /\bnew\b/.test(fonte))
    return { ok: false, feedback: 'Sem new nem delete: deixe o unique_ptr cuidar da memória.' };
  if (!todos.some((s) => s.casas.some((c) => c.tipo === 'heap')))
    return { ok: false, feedback: 'Aloque um valor com std::make_unique<int>(...).' };
  if (
    !todos.some(
      (s) => s.explicacao.startsWith('Fim do bloco') && s.explicacao.includes('unique_ptr) libera'),
    )
  )
    return {
      ok: false,
      feedback:
        'O unique_ptr precisa sair de um bloco { } para ser destruído e liberar a memória. Coloque o código entre chaves.',
    };
  if (!todos.some((s) => s.saida.length > 0))
    return { ok: false, feedback: 'Use o valor antes de sair do bloco (std::cout << *p;).' };
  if (vazamentos.length > 0)
    return { ok: false, feedback: `Ainda há ${vazamentos.length} bloco(s) sem liberar.` };
  return {
    ok: true,
    feedback:
      'Correto: o unique_ptr liberou o bloco sozinho quando saiu do escopo — sem delete, sem vazamento. Isso é RAII: o ciclo de vida do recurso acompanha o do objeto.',
  };
}
