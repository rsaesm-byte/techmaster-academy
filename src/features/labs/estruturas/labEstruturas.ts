import type { SnapEstr } from './estruturasModelo';

export const CODIGO_INICIAL_EST =
  'Stack<Integer> pilha = new Stack<>();\nQueue<Integer> fila = new LinkedList<>();\npilha.push(1);\npilha.push(2);\npilha.push(3);\nfila.add(1);\nfila.add(2);\nfila.add(3);\nSystem.out.println(pilha.pop());\nSystem.out.println(fila.poll());';

export const PREVISAO_EST = 'O que o programa mostra no console (valores separados por espaço)?';

export const esperadoEst = (s: SnapEstr[]): string => (s[s.length - 1] as SnapEstr).saida.join(' ');

export const META_EST =
  'Use uma PILHA para inverter a sequência 1, 2, 3: empilhe os três números (nessa ordem) e depois desempilhe imprimindo cada um, para o console mostrar 3, 2, 1.';

export const DICAS_EST = [
  'Conceito: a pilha é LIFO (o último a entrar é o primeiro a sair), então desempilhar devolve a ordem invertida.',
  'Direção: crie um Stack<Integer>, faça três push (1, 2, 3) e depois três System.out.println(p.pop()).',
  'Exemplo parcial: p.push(1); p.push(2); p.push(3); System.out.println(p.pop()); ...',
];

/** Validação por comportamento: a pilha chegou a ter os 3 itens e a saída saiu invertida. */
export function verificarEst(todos: SnapEstr[]): { ok: boolean; feedback: string } {
  const final = todos[todos.length - 1] as SnapEstr;
  const usouPilha = todos.some((s) =>
    s.estruturas.some((e) => e.tipo === 'pilha' && e.itens.join() === '1,2,3'),
  );
  if (!usouPilha)
    return {
      ok: false,
      feedback:
        'Empilhe 1, 2 e 3 (nessa ordem) em uma Stack: a pilha precisa chegar a ter os três.',
    };
  if (final.saida.join(' ') !== '3 2 1')
    return {
      ok: false,
      feedback: `O console mostrou ${final.saida.join(' → ') || 'nada'}; o esperado é 3 → 2 → 1. Desempilhe os três itens imprimindo cada um.`,
    };
  return {
    ok: true,
    feedback:
      'Correto: entrou 1, 2, 3 e saiu 3, 2, 1. A pilha inverte a ordem porque o último a entrar é o primeiro a sair.',
  };
}
