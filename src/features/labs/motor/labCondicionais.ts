import type { LabDefinicao, Snapshot } from './tipos';

const ultima = (s: Snapshot[]) => s[s.length - 1] as Snapshot;

/** Troca o valor inicial de `nota` para testar o programa do aluno com outros casos. */
function comNota(fonte: string, nota: number): string {
  return fonte.replace(/^(\s*int\s+nota\s*=\s*)-?\d+(\s*;)/m, `$1${nota}$2`);
}

export const LAB_CONDICIONAIS: LabDefinicao = {
  id: 'condicionais',
  schemaVersion: 1,
  cena: 'condicional',
  titulo: 'Condicionais: o programa escolhe um caminho',
  objetivos: [
    'Ver que a condição vira verdadeiro ou falso antes de qualquer caminho ser escolhido.',
    'Perceber que só um dos ramos executa.',
    'Testar valores de fronteira (59, 60, 61) para achar erros de > e >=.',
  ],
  codigoInicial:
    'int nota = 70;\nif (nota >= 60) {\n    System.out.println("Aprovado");\n} else {\n    System.out.println("Reprovado");\n}',
  previsao: {
    pergunta: 'O que o console vai mostrar (escreva exatamente a palavra)?',
    esperado: (s) => ultima(s).saida[ultima(s).saida.length - 1] ?? '',
  },
  desafio: {
    id: 'java-if-limite-75',
    meta: 'Mude o limite para 75: nota 75 ou mais deve imprimir "Aprovado" e qualquer nota abaixo disso, "Reprovado". Mantenha a variável nota.',
    dicas: [
      'Conceito: a condição compara a nota com um limite. Quem decide o limite é o número que aparece depois do operador.',
      'Direção: troque o 60 pela nota mínima nova. Depois pergunte: com nota igual ao limite, deve aprovar? Então use >= ou >?',
      'Exemplo parcial: if (nota >= ___) { ... }. Teste mentalmente 74, 75 e 76.',
    ],
    verificar: ({ fonte, rodar }) => {
      if (!/\bnota\b/.test(fonte)) {
        return { ok: false, feedback: 'Mantenha a variável nota no programa.' };
      }
      const casos: [number, string][] = [
        [0, 'Reprovado'],
        [59, 'Reprovado'],
        [60, 'Reprovado'],
        [74, 'Reprovado'],
        [75, 'Aprovado'],
        [76, 'Aprovado'],
        [100, 'Aprovado'],
      ];
      for (const [nota, esperado] of casos) {
        const r = rodar(comNota(fonte, nota));
        if (!r.ok) {
          return { ok: false, feedback: `Linha ${r.erro.linha}: ${r.erro.mensagem}` };
        }
        const obtido = ultima(r.snapshots).saida[ultima(r.snapshots).saida.length - 1];
        if (obtido !== esperado) {
          return {
            ok: false,
            feedback:
              `Com nota ${nota}, o programa imprimiu ${obtido ?? 'nada'}, mas deveria imprimir ${esperado}. ${
                nota === 75 ? 'Esse é o valor de fronteira: confira o >= ou >.' : ''
              }`.trim(),
          };
        }
      }
      return {
        ok: true,
        feedback: 'Correto: testei 0, 59, 60, 74, 75, 76 e 100 e todos os caminhos estão certos.',
      };
    },
  },
};
