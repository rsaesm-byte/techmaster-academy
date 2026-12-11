import { executarObjetos } from './javaObjetos';
import type { LabDefinicao, Snapshot } from './tipos';

const ultima = (s: Snapshot[]) => s[s.length - 1] as Snapshot;

export const LAB_OBJETOS: LabDefinicao = {
  id: 'objetos',
  schemaVersion: 1,
  cena: 'objetos',
  motor: executarObjetos,
  titulo: 'Classes e objetos: referências e heap',
  objetivos: [
    'Diferenciar a classe (molde) do objeto (a coisa criada com new).',
    'Ver que uma variável de objeto guarda uma referência (seta), não o objeto.',
    'Entender por que duas referências para o mesmo objeto enxergam a mesma mudança.',
  ],
  codigoInicial:
    'class Pessoa {\n    String nome;\n    int idade;\n}\nPessoa a = new Pessoa();\na.nome = "Ana";\na.idade = 20;\nPessoa b = a;\nb.idade = 21;\nSystem.out.println(a.idade);',
  previsao: {
    pergunta: 'Qual número o programa vai mostrar no console?',
    esperado: (s) => ultima(s).saida[ultima(s).saida.length - 1] ?? '',
  },
  desafio: {
    id: 'java-objetos-copia',
    meta: 'Faça b ser um objeto separado de a: mudar b.idade para 21 não pode alterar a.idade, e o console deve mostrar 20.',
    dicas: [
      'Conceito: Pessoa b = a; copia só a seta. Para ter dois objetos é preciso chamar new duas vezes.',
      'Direção: troque a linha Pessoa b = a; por uma que crie um objeto novo para b. Depois b começa com valores padrão: preencha o que precisar.',
      'Exemplo parcial: Pessoa b = new ___(); e depois b.nome = "Ana"; antes de mudar b.idade.',
    ],
    verificar: ({ final }) => {
      const refs = final.refs ?? [];
      const a = refs.find((r) => r.nome === 'a');
      const b = refs.find((r) => r.nome === 'b');
      if (!a || !b) return { ok: false, feedback: 'Mantenha as variáveis a e b no programa.' };
      if (a.alvo === null || b.alvo === null || a.alvo === b.alvo) {
        return {
          ok: false,
          feedback: 'a e b ainda apontam para o mesmo objeto. Dê a b o seu próprio objeto com new.',
        };
      }
      const idade = (id: number) =>
        final.heap?.find((o) => o.id === id)?.campos.find((c) => c.nome === 'idade')?.valor;
      if (idade(b.alvo) !== 21)
        return { ok: false, feedback: 'Mantenha a linha que muda b.idade para 21.' };
      if (ultima([final]).saida[final.saida.length - 1] !== '20') {
        return {
          ok: false,
          feedback: `O console mostrou ${final.saida[final.saida.length - 1] ?? 'nada'}; a.idade deve continuar 20.`,
        };
      }
      return {
        ok: true,
        feedback: 'Correto: dois objetos no heap, duas setas, e mudar b não mexeu em a.',
      };
    },
  },
};
