import { executarObjetos } from './javaObjetos';
import type { LabDefinicao, Snapshot } from './tipos';

const ultima = (s: Snapshot[]) => s[s.length - 1] as Snapshot;
const elegiveis = (s: Snapshot) => (s.heap ?? []).filter((o) => o.inalcancavel).length;

export const LAB_GC: LabDefinicao = {
  id: 'gc',
  schemaVersion: 1,
  cena: 'objetos',
  motor: executarObjetos,
  titulo: 'Heap e elegibilidade para o GC',
  objetivos: [
    'Ver que objetos moram no heap e variáveis apenas apontam para eles.',
    'Entender que um objeto sem nenhuma referência fica elegível para coleta.',
    'Saber que a JVM decide quando coletar: System.gc() é só um pedido.',
  ],
  codigoInicial:
    'class Pessoa {\n    String nome;\n}\nPessoa a = new Pessoa();\nPessoa b = new Pessoa();\na = b;\nSystem.gc();',
  previsao: {
    pergunta: 'Quantos objetos ficam elegíveis para o GC (sem referência) no final?',
    esperado: (s) => String(elegiveis(ultima(s))),
  },
  desafio: {
    id: 'java-gc-elegiveis',
    meta: 'Crie três objetos Pessoa (new Pessoa() três vezes) e deixe exatamente UM alcançável por uma variável: os outros dois precisam ficar elegíveis para o GC (em cinza).',
    dicas: [
      'Conceito: um objeto fica elegível quando nenhuma variável aponta para ele. Trocar o alvo de uma seta ou usar null corta a ligação.',
      'Direção: crie três variáveis; faça duas delas perderem o objeto original (a = c; ou b = null;).',
      'Exemplo parcial: Pessoa a = new Pessoa(); Pessoa b = new Pessoa(); Pessoa c = new Pessoa(); a = c; b = null;',
    ],
    verificar: ({ final, todos }) => {
      const criados = Math.max(0, ...todos.flatMap((s) => (s.heap ?? []).map((o) => o.id)));
      if (criados < 3) return { ok: false, feedback: 'Crie três objetos Pessoa com new Pessoa().' };
      const heap = final.heap ?? [];
      const vivos = heap.filter((o) => !o.inalcancavel);
      if (vivos.length !== 1 || elegiveis(final) !== 2)
        return {
          ok: false,
          feedback: `Agora há ${vivos.length} objeto(s) alcançável(is) e ${elegiveis(final)} elegível(is); o objetivo é 1 alcançável e 2 elegíveis.`,
        };
      return {
        ok: true,
        feedback:
          'Correto: dois objetos ficaram sem referência e agora são elegíveis para o GC; o terceiro continua alcançável. Quando a JVM libera a memória deles não dá para prever.',
      };
    },
  },
};
