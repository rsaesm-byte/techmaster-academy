import { executarObjetos } from './javaObjetos';
import type { LabDefinicao, Snapshot } from './tipos';

const ultima = (s: Snapshot[]) => s[s.length - 1] as Snapshot;

export const LAB_HERANCA: LabDefinicao = {
  id: 'heranca',
  schemaVersion: 1,
  cena: 'heranca',
  motor: executarObjetos,
  titulo: 'Herança e polimorfismo',
  objetivos: [
    'Ver uma subclasse herdar campos e métodos da superclasse (extends).',
    'Entender a diferença entre o tipo da variável e o tipo real do objeto.',
    'Ver o método certo ser escolhido em tempo de execução (polimorfismo).',
  ],
  codigoInicial:
    'class Animal {\n    String nome;\n    void falar() {\n        System.out.println("...");\n    }\n}\nclass Cachorro extends Animal {\n    void falar() {\n        System.out.println("Au au");\n    }\n}\nAnimal a = new Cachorro();\na.nome = "Rex";\na.falar();',
  previsao: {
    pergunta: 'O que o programa vai mostrar no console (escreva exatamente)?',
    esperado: (s) => ultima(s).saida[ultima(s).saida.length - 1] ?? '',
  },
  desafio: {
    id: 'java-heranca-gato',
    meta: 'Crie a classe Gato (extends Animal) que sobrescreve falar() para imprimir "Miau". Depois crie uma variável do tipo Animal chamada g que aponte para um novo Gato e chame g.falar().',
    dicas: [
      'Conceito: a subclasse herda tudo da superclasse e pode sobrescrever (override) um método com o mesmo nome.',
      'Direção: copie a forma de Cachorro, troque o nome e o texto. A variável é do tipo Animal, mas o new cria um Gato.',
      'Exemplo parcial: Animal g = new ___(); g.falar();',
    ],
    verificar: ({ final }) => {
      const gato = final.heap?.find((o) => o.classe === 'Gato');
      if (!gato)
        return {
          ok: false,
          feedback: 'Ainda não existe nenhum objeto da classe Gato: use new Gato().',
        };
      if (!gato.cadeia?.includes('Animal')) {
        return {
          ok: false,
          feedback: 'Gato precisa herdar de Animal: class Gato extends Animal { ... }',
        };
      }
      const g = final.refs?.find((r) => r.nome === 'g');
      if (!g || g.alvo !== gato.id || g.classe !== 'Animal') {
        return {
          ok: false,
          feedback:
            'Declare Animal g = new Gato(); (variável do tipo Animal apontando para o Gato).',
        };
      }
      if (!final.saida.includes('Miau')) {
        return {
          ok: false,
          feedback: `O console mostrou ${final.saida.join(' | ') || 'nada'}; chame g.falar() e faça Gato imprimir Miau.`,
        };
      }
      return {
        ok: true,
        feedback:
          'Correto: variável do tipo Animal, objeto real Gato, e o falar() de Gato foi escolhido na execução.',
      };
    },
  },
};
