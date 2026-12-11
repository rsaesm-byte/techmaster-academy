import { executarObjetos } from './javaObjetos';
import type { LabDefinicao, Snapshot } from './tipos';

const ultima = (s: Snapshot[]) => s[s.length - 1] as Snapshot;

export const LAB_GC: LabDefinicao = {
  id: 'gc',
  schemaVersion: 1,
  cena: 'objetos',
  motor: executarObjetos,
  titulo: 'Heap e coletor de lixo',
  objetivos: [
    'Ver que objetos moram no heap e variáveis apenas apontam para eles.',
    'Entender que um objeto sem nenhuma referência vira lixo.',
    'Ver o coletor de lixo (GC) liberar a memória desses objetos.',
  ],
  codigoInicial:
    'class Pessoa {\n    String nome;\n}\nPessoa a = new Pessoa();\nPessoa b = new Pessoa();\na = b;\nSystem.gc();',
  previsao: {
    pergunta: 'Quantos objetos sobram no heap no final?',
    esperado: (s) => String(ultima(s).heap?.length ?? 0),
  },
  desafio: {
    id: 'java-gc-um-sobrevivente',
    meta: 'Crie três objetos Pessoa (new Pessoa() três vezes) e faça o coletor de lixo deixar exatamente UM no heap, com uma variável ainda apontando para ele.',
    dicas: [
      'Conceito: o GC só remove objetos que nenhuma variável alcança mais. Trocar o alvo de uma seta ou usar null corta a ligação.',
      'Direção: crie três variáveis; faça duas delas perderem o objeto original (a = c; ou b = null;) e só então chame System.gc().',
      'Exemplo parcial: Pessoa a = new Pessoa(); Pessoa b = new Pessoa(); Pessoa c = new Pessoa(); a = c; b = null; System.gc();',
    ],
    verificar: ({ final, todos }) => {
      const criados = Math.max(0, ...todos.flatMap((s) => (s.heap ?? []).map((o) => o.id)));
      if (criados < 3) return { ok: false, feedback: 'Crie três objetos Pessoa com new Pessoa().' };
      const rodouGc = todos.some((s) => s.evento?.nome === 'System.gc');
      if (!rodouGc)
        return { ok: false, feedback: 'Chame System.gc(); para pedir a coleta de lixo.' };
      const heap = final.heap ?? [];
      if (heap.length !== 1)
        return {
          ok: false,
          feedback: `Sobraram ${heap.length} objetos no heap; o objetivo é exatamente 1. Lembre: o GC só leva quem ficou sem referência.`,
        };
      const sobra = heap[0]?.id;
      if (!final.refs?.some((r) => r.alvo === sobra))
        return {
          ok: false,
          feedback: 'O objeto que sobrou precisa ter uma variável apontando para ele.',
        };
      return {
        ok: true,
        feedback:
          'Correto: dois objetos ficaram sem referência e o GC os removeu; o sobrevivente continua alcançável por uma variável.',
      };
    },
  },
};
