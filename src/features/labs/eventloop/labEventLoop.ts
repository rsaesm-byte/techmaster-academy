import type { SnapLoop } from './loopModelo';

export const CODIGO_INICIAL_LOOP =
  'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");';

export const PREVISAO_LOOP = 'Em que ordem as letras aparecem no console (separe por espaço)?';

export const esperadoLoop = (s: SnapLoop[]): string =>
  (s[s.length - 1] as SnapLoop).saida.join(' ');

export const META_LOOP =
  'Escreva um programa com um setTimeout (de 0 ms) escrito ANTES de um Promise.resolve().then(...) que mostre "promessa" e depois "timer", e ainda um console.log("fim") síncrono que apareça primeiro de todos.';

export const DICAS_LOOP = [
  'Conceito: o código síncrono roda inteiro primeiro; depois as microtarefas (promises); só então as tarefas (timers).',
  'Direção: registre o setTimeout primeiro, depois o .then; o log síncrono pode ficar em qualquer linha, ele sempre aparece antes.',
  'Exemplo parcial: setTimeout(() => console.log("timer"), 0); Promise.resolve().then(() => console.log("___")); console.log("fim");',
];

/** Valida por comportamento: ordem de registro (timer antes da promise) e saída final. */
export function verificarLoop(todos: SnapLoop[]): { ok: boolean; feedback: string } {
  const final = todos[todos.length - 1] as SnapLoop;
  const iApi = todos.findIndex((s) => s.apis.length > 0);
  const iMicro = todos.findIndex((s) => s.micro.length > 0);
  if (iApi < 0)
    return { ok: false, feedback: 'Use um setTimeout para registrar o timer no navegador.' };
  if (iMicro < 0)
    return { ok: false, feedback: 'Use Promise.resolve().then(...) para criar uma microtarefa.' };
  if (iApi > iMicro)
    return {
      ok: false,
      feedback: 'Escreva o setTimeout ANTES do Promise.resolve().then(...) no código.',
    };
  if (todos.some((s) => s.apis.some((a) => a.ms !== 0)))
    return { ok: false, feedback: 'Use 0 ms no setTimeout: o desafio é a ordem, não o tempo.' };
  const o = final.saida;
  if (o.join(' ') !== 'fim promessa timer')
    return {
      ok: false,
      feedback: `O console mostrou ${o.join(' → ') || 'nada'}; o esperado é fim → promessa → timer.`,
    };
  return {
    ok: true,
    feedback:
      'Correto: mesmo escrito depois, a promessa venceu o timer porque microtarefas rodam antes das tarefas.',
  };
}
