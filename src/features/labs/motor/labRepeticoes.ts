import type { LabDefinicao, Snapshot } from './tipos';

const ultima = (s: Snapshot[]) => s[s.length - 1] as Snapshot;

export const LAB_REPETICOES: LabDefinicao = {
  id: 'repeticoes',
  schemaVersion: 1,
  cena: 'esteira',
  titulo: 'Repetições: o laço for',
  objetivos: [
    'Identificar as quatro partes do for: início, condição, corpo e passo.',
    'Ver que a condição é testada antes de cada volta, inclusive a última.',
    'Entender que laço sem fim é limitado pela simulação.',
  ],
  codigoInicial: 'for (int i = 0; i < 4; i++) {\n    System.out.println(i);\n}',
  previsao: {
    pergunta: 'Quantas caixas o robô vai mover (quantas voltas o laço dá)?',
    esperado: (s) => String(ultima(s).iteracoes),
  },
  desafio: {
    id: 'java-for-seis',
    meta: 'Faça o laço produzir seis caixas: o console deve mostrar 0, 1, 2, 3, 4 e 5.',
    dicas: [
      'Conceito: o corpo repete enquanto a condição for verdadeira. O laço pára quando ela dá falso.',
      'Direção: com i começando em 0 e subindo de 1 em 1, até que valor i pode chegar para dar seis voltas?',
      'Exemplo parcial: for (int i = 0; i < ___; i++). Conte as voltas na esteira.',
    ],
    verificar: ({ final }) => {
      const esperado = ['0', '1', '2', '3', '4', '5'];
      if (final.iteracoes !== 6) {
        return {
          ok: false,
          feedback: `O laço deu ${final.iteracoes} volta(s); a meta são 6 caixas.`,
        };
      }
      if (final.saida.join(',') !== esperado.join(',')) {
        return {
          ok: false,
          feedback: `Seis voltas, mas o console mostrou ${final.saida.join(', ') || 'nada'}; a meta é 0, 1, 2, 3, 4, 5.`,
        };
      }
      return { ok: true, feedback: 'Correto: seis voltas, seis caixas, saída 0 a 5.' };
    },
  },
};
