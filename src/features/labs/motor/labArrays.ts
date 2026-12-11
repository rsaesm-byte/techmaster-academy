import type { LabDefinicao, Snapshot } from './tipos';

const ultima = (s: Snapshot[]) => s[s.length - 1] as Snapshot;

const INIT = /(int\s*\[\s*\]\s*notas\s*=\s*)\{[^}]*\}/;

export const LAB_ARRAYS: LabDefinicao = {
  id: 'arrays',
  schemaVersion: 1,
  cena: 'array',
  titulo: 'Arrays: posições numeradas a partir do zero',
  objetivos: [
    'Ver que um array é uma fila de posições com índices de 0 a tamanho−1.',
    'Percorrer o array com um laço e acumular um resultado.',
    'Entender o erro ArrayIndexOutOfBoundsException quando o índice passa do fim.',
  ],
  codigoInicial:
    'int[] notas = {7, 4, 9};\nint soma = 0;\nfor (int i = 0; i < notas.length; i++) {\n    soma += notas[i];\n}\nSystem.out.println(soma);',
  previsao: {
    pergunta: 'Qual valor será impresso no console?',
    esperado: (s) => ultima(s).saida[ultima(s).saida.length - 1] ?? '',
  },
  desafio: {
    id: 'java-array-maior',
    meta: 'Faça o programa imprimir a MAIOR nota do array (hoje seria 9). Mantenha o array notas; ele será testado com outros valores.',
    dicas: [
      'Conceito: para achar o maior, guarde "o maior visto até agora" numa variável e compare cada posição com ela.',
      'Direção: comece essa variável com notas[0] (a primeira posição) e, dentro do laço, troque-a quando notas[i] for maior.',
      'Exemplo parcial: int maior = notas[0]; ... if (notas[i] > maior) { maior = ___; } ... imprima maior.',
    ],
    verificar: ({ fonte, rodar }) => {
      if (!INIT.test(fonte)) {
        return {
          ok: false,
          feedback: 'Mantenha a linha int[] notas = { ... }; para o programa poder ser testado.',
        };
      }
      const casos: number[][] = [
        [7, 4, 9],
        [1, 5, 2],
        [8, 3, 3, 1],
        [2],
        [4, 6],
        [9, 1, 1],
        [3, 3, 3],
      ];
      for (const c of casos) {
        const r = rodar(fonte.replace(INIT, `$1{${c.join(', ')}}`));
        if (!r.ok)
          return {
            ok: false,
            feedback: `Com o array {${c.join(', ')}}: linha ${r.erro.linha}: ${r.erro.mensagem}`,
          };
        const f = ultima(r.snapshots);
        const obtido = f.saida[f.saida.length - 1];
        const esperado = String(Math.max(...c));
        if (obtido !== esperado) {
          return {
            ok: false,
            feedback: `Com notas = {${c.join(', ')}} o programa imprimiu ${obtido ?? 'nada'}, mas o maior é ${esperado}.`,
          };
        }
      }
      return {
        ok: true,
        feedback:
          'Correto: testei 7 arrays diferentes (inclusive de uma posição só e com valores repetidos).',
      };
    },
  },
};
