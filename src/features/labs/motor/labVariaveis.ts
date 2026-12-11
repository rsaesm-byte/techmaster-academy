import type { LabDefinicao, Snapshot } from './tipos';

const ultima = (s: Snapshot[]) => s[s.length - 1] as Snapshot;

export const LAB_VARIAVEIS: LabDefinicao = {
  id: 'variaveis',
  schemaVersion: 1,
  cena: 'memoria',
  titulo: 'Variáveis e memória',
  objetivos: [
    'Ver que declarar uma variável cria um compartimento com nome e valor.',
    'Perceber que atribuir troca o valor guardado.',
    'Entender que uma expressão lê valores e escreve o resultado em outro compartimento.',
  ],
  codigoInicial:
    'int idade = 25;\nint proximaIdade = idade + 1;\nSystem.out.println(proximaIdade);',
  previsao: {
    pergunta: 'Que número você espera ver no console depois de executar o programa?',
    esperado: (s) => ultima(s).saida[ultima(s).saida.length - 1] ?? '',
  },
  desafio: {
    id: 'java-variaveis-31',
    meta: 'Faça o console mostrar 31 mudando apenas o valor inicial de idade. proximaIdade deve continuar sendo calculada a partir de idade.',
    dicas: [
      'Conceito: proximaIdade não guarda um número fixo, ela guarda o resultado de idade + 1 no momento em que a linha roda.',
      'Direção: se o resultado precisa ser 31, qual valor de idade, somado a 1, dá 31?',
      'Exemplo parcial: troque a primeira linha para int idade = ...; usando o valor que você descobriu e execute de novo.',
    ],
    verificar: ({ final, todos }) => {
      const idade = final.variaveis.find((v) => v.nome === 'idade');
      const prox = final.variaveis.find((v) => v.nome === 'proximaIdade');
      const saida = final.saida[final.saida.length - 1];
      if (!idade || !prox) {
        return { ok: false, feedback: 'Mantenha as variáveis idade e proximaIdade no programa.' };
      }
      if (saida !== '31') {
        return {
          ok: false,
          feedback: `O console mostrou ${saida ?? 'nada'}, mas a meta é 31. Releia como proximaIdade é calculada.`,
        };
      }
      const escrita = [...todos]
        .reverse()
        .find((s) => s.evento?.nome === 'proximaIdade' && s.evento.tipo !== 'imprimir');
      if (prox.valor !== idade.valor + 1 || !escrita?.evento?.leituras.includes('idade')) {
        return {
          ok: false,
          feedback:
            'O console mostrou 31, mas proximaIdade precisa continuar sendo calculada a partir de idade (idade + 1).',
        };
      }
      return { ok: true, feedback: `Correto: com idade = ${idade.valor}, proximaIdade vira 31.` };
    },
  },
};
