import type { SnapEstr } from '../estruturas/estruturasModelo';
import type { SnapGit } from '../git/gitModelo';
import type { SnapHttp } from '../http/httpModelo';
import type { SnapLoop } from '../eventloop/loopModelo';
import type { Snapshot } from '../motor/tipos';
import { primeiraFrase, rotuloCurto, type PassoInfo } from './tipos';

const ETIQUETA_EVENTO: Record<string, string> = {
  declarar: 'Declarar',
  atribuir: 'Atribuir',
  imprimir: 'Imprimir',
  condicao: 'Condição',
  iniciar: 'Início do laço',
  incrementar: 'Incremento',
  chamar: 'Chamada',
  retornar: 'Retorno',
  lancar: 'Exceção',
  capturar: 'Captura',
};

function mudancasJava(a: Snapshot | undefined, b: Snapshot): string[] {
  const m: string[] = [];
  if (!a) return m;
  for (const v of b.variaveis) {
    const antes = a.variaveis.find((x) => x.nome === v.nome);
    if (!antes) m.push(`nova variável ${v.nome} = ${v.valor}`);
    else if (antes.valor !== v.valor) m.push(`${v.nome}: ${antes.valor} → ${v.valor}`);
  }
  for (const r of b.refs ?? []) {
    const antes = a.refs?.find((x) => x.nome === r.nome);
    const alvo = (x: number | null | undefined) =>
      x === null || x === undefined ? 'null' : `#${x}`;
    if (!antes) m.push(`nova referência ${r.nome} → ${alvo(r.alvo)}`);
    else if (antes.alvo !== r.alvo)
      m.push(`${r.nome} aponta para ${alvo(r.alvo)} (antes ${alvo(antes.alvo)})`);
  }
  for (const o of b.heap ?? []) {
    const antes = a.heap?.find((x) => x.id === o.id);
    if (!antes) m.push(`novo objeto #${o.id} (${o.classe}) no heap`);
    else {
      for (const c of o.campos) {
        const ca = antes.campos.find((x) => x.nome === c.nome);
        if (ca && ca.valor !== c.valor)
          m.push(`#${o.id}.${c.nome}: ${String(ca.valor)} → ${String(c.valor)}`);
      }
      if (o.inalcancavel && !antes.inalcancavel)
        m.push(`#${o.id} ficou sem referência (elegível para o GC)`);
      if (!o.inalcancavel && antes.inalcancavel) m.push(`#${o.id} voltou a ser alcançável`);
    }
  }
  for (const o of a.heap ?? [])
    if (!b.heap?.some((x) => x.id === o.id)) m.push(`objeto #${o.id} saiu do heap`);
  for (const ar of b.arrays ?? []) {
    const antes = a.arrays?.find((x) => x.nome === ar.nome);
    if (!antes) m.push(`novo array ${ar.nome} [${ar.valores.join(', ')}]`);
    else if (ar.escrito !== null) m.push(`${ar.nome}[${ar.escrito}] = ${ar.valores[ar.escrito]}`);
  }
  const pa = a.pilha?.length ?? 0;
  const pb = b.pilha?.length ?? 0;
  if (pb > pa) m.push(`pilha de chamadas cresceu (${pb} quadro${pb === 1 ? '' : 's'})`);
  else if (pb < pa) m.push(`pilha de chamadas encolheu (${pb} quadro${pb === 1 ? '' : 's'})`);
  if (b.saida.length > a.saida.length)
    m.push(`console: ${b.saida.slice(a.saida.length).join(' | ')}`);
  if (b.excecao && b.excecao.fase !== a.excecao?.fase)
    m.push(
      `exceção ${b.excecao.tipo} ${b.excecao.fase === 'lancada' ? 'lançada' : b.excecao.fase === 'subindo' ? 'subindo a pilha' : 'capturada'}`,
    );
  return m;
}

export function passosJava(snaps: Snapshot[]): PassoInfo[] {
  return snaps.map((s, i) => {
    if (i === 0)
      return { titulo: 'Estado inicial', etiqueta: 'Início', texto: s.explicacao, mudou: [] };
    const ev = s.evento;
    const etiqueta = ev ? (ETIQUETA_EVENTO[ev.tipo] ?? 'Passo') : 'Passo';
    const titulo = ev?.nome ? `${etiqueta} ${ev.nome}` : primeiraFrase(s.explicacao, 40);
    return {
      titulo: rotuloCurto(titulo, 40),
      etiqueta,
      texto: s.explicacao,
      mudou: mudancasJava(snaps[i - 1], s),
    };
  });
}

const ETQ_LOOP: Record<string, string> = {
  pilha: 'Pilha de chamadas',
  apis: 'Web APIs',
  micro: 'Microtarefas',
  tarefas: 'Fila de tarefas',
  console: 'Console',
};

export function passosLoop(snaps: SnapLoop[]): PassoInfo[] {
  return snaps.map((s, i) => {
    const a = snaps[i - 1];
    const m: string[] = [];
    if (a) {
      const dp = s.pilha.length - a.pilha.length;
      if (dp > 0) m.push(`entrou na pilha: ${s.pilha[s.pilha.length - 1]}`);
      if (dp < 0) m.push(`saiu da pilha: ${a.pilha[a.pilha.length - 1]}`);
      if (s.apis.length > a.apis.length) m.push('novo timer nas Web APIs');
      if (s.apis.length < a.apis.length) m.push('timer venceu e saiu das Web APIs');
      if (s.micro.length > a.micro.length) m.push('nova microtarefa na fila');
      if (s.micro.length < a.micro.length) m.push('microtarefa saiu da fila');
      if (s.tarefas.length > a.tarefas.length) m.push('tarefa entrou na fila de tarefas');
      if (s.tarefas.length < a.tarefas.length) m.push('tarefa saiu da fila');
      if (s.saida.length > a.saida.length)
        m.push(`console: ${s.saida.slice(a.saida.length).join(' | ')}`);
      if (s.tempo !== a.tempo) m.push(`relógio virtual: ${a.tempo} → ${s.tempo} ms`);
    }
    return {
      titulo: i === 0 ? 'Estado inicial' : primeiraFrase(s.explicacao, 40),
      etiqueta: s.destaque ? (ETQ_LOOP[s.destaque] ?? 'Passo') : 'Início',
      texto: s.explicacao,
      mudou: m,
    };
  });
}

const FASE_HTTP: Record<string, { etiqueta: string; titulo: string }> = {
  inicio: { etiqueta: 'Início', titulo: 'Antes de enviar' },
  cliente: { etiqueta: 'Cliente', titulo: 'Cliente monta a requisição' },
  rede: { etiqueta: 'Rede', titulo: 'A mensagem viaja' },
  servidor: { etiqueta: 'Servidor', titulo: 'Servidor decide' },
  resposta: { etiqueta: 'Resposta', titulo: 'Resposta volta' },
};

export function passosHttp(snaps: SnapHttp[]): PassoInfo[] {
  return snaps.map((s, i) => {
    const a = snaps[i - 1];
    const m: string[] = [];
    if (s.fase === 'cliente' && s.requisicao)
      m.push(`requisição: ${s.requisicao.metodo} ${s.requisicao.caminho}`);
    if (s.resposta && !a?.resposta) m.push(`resposta: ${s.resposta.status} ${s.resposta.texto}`);
    if (a && s.produtos.length !== a.produtos.length)
      m.push(`produtos no servidor: ${a.produtos.length} → ${s.produtos.length}`);
    const f = FASE_HTTP[s.fase] ?? { etiqueta: 'Passo', titulo: 'Passo' };
    return { titulo: f.titulo, etiqueta: f.etiqueta, texto: s.explicacao, mudou: m };
  });
}

export function passosEstruturas(snaps: SnapEstr[]): PassoInfo[] {
  return snaps.map((s, i) => {
    const a = snaps[i - 1];
    const m: string[] = [];
    for (const e of s.estruturas) {
      const antes = a?.estruturas.find((x) => x.nome === e.nome);
      if (!antes) m.push(`nova ${e.tipo === 'pilha' ? 'pilha' : 'fila'} ${e.nome}`);
      else if (e.marca === 'entrou' && e.valor !== null) m.push(`${e.nome}: entrou ${e.valor}`);
      else if (e.marca === 'saiu' && e.valor !== null) m.push(`${e.nome}: saiu ${e.valor}`);
      else if (e.marca === 'olhou' && e.valor !== null) m.push(`${e.nome}: espiou ${e.valor}`);
    }
    if (a && s.saida.length > a.saida.length)
      m.push(`console: ${s.saida.slice(a.saida.length).join(' | ')}`);
    const marcada = s.estruturas.find((e) => e.marca);
    const etiqueta = marcada
      ? marcada.marca === 'entrou'
        ? 'Entrou'
        : marcada.marca === 'saiu'
          ? 'Saiu'
          : 'Espiou'
      : i === 0
        ? 'Início'
        : 'Passo';
    return {
      titulo: i === 0 ? 'Estado inicial' : primeiraFrase(s.explicacao, 40),
      etiqueta,
      texto: s.explicacao,
      mudou: m,
    };
  });
}

export function passosGit(snaps: SnapGit[]): PassoInfo[] {
  return snaps.map((s, i) => {
    const a = snaps[i - 1];
    const m: string[] = [];
    if (a) {
      if (s.criado) {
        const c = s.commits.find((x) => x.id === s.criado);
        m.push(
          c && c.pais.length === 2 ? `commit de merge ${s.criado}` : `novo commit ${s.criado}`,
        );
      }
      if (s.head !== a.head) m.push(`HEAD: ${a.head} → ${s.head}`);
      for (const r of s.ramos) {
        const antes = a.ramos.find((x) => x.nome === r.nome);
        if (!antes) m.push(`novo ramo ${r.nome}`);
        else if (antes.commit !== r.commit && !s.criado)
          m.push(`${r.nome} avançou para ${r.commit}`);
      }
      if (s.staged.length > a.staged.length) m.push(`staging: ${s.staged.join(', ')}`);
      if (s.novos.length > a.novos.length) m.push(`novo arquivo: ${s.novos[s.novos.length - 1]}`);
      if (s.saida.length > a.saida.length)
        m.push(`console: ${s.saida.slice(a.saida.length).join(' | ')}`);
    }
    const etiqueta =
      i === 0 ? 'Início' : s.criado ? 'Commit' : s.head !== a?.head ? 'Ramo' : 'Passo';
    return {
      titulo: i === 0 ? 'Pasta vazia' : primeiraFrase(s.explicacao, 40),
      etiqueta,
      texto: s.explicacao,
      mudou: m,
    };
  });
}
