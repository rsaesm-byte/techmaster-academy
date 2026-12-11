import { executarObjetos } from './javaObjetos';
import type { LabDefinicao, Snapshot } from './tipos';

const ultima = (s: Snapshot[]) => s[s.length - 1] as Snapshot;

export const LAB_INTERFACES: LabDefinicao = {
  id: 'interfaces',
  schemaVersion: 1,
  cena: 'heranca',
  motor: executarObjetos,
  titulo: 'Interfaces: contratos',
  objetivos: [
    'Entender que uma interface é um contrato: só diz O QUE fazer, não COMO.',
    'Ver classes diferentes implementarem o mesmo contrato (implements).',
    'Usar uma variável do tipo da interface com objetos de classes distintas.',
  ],
  codigoInicial:
    'interface Falante {\n    void falar();\n}\nclass Cachorro implements Falante {\n    void falar() {\n        System.out.println("Au au");\n    }\n}\nFalante f = new Cachorro();\nf.falar();',
  previsao: {
    pergunta: 'O que o programa vai mostrar no console (escreva exatamente)?',
    esperado: (s) => ultima(s).saida[ultima(s).saida.length - 1] ?? '',
  },
  desafio: {
    id: 'java-interface-pato',
    meta: 'Crie a classe Pato que implements Falante e imprime "Quack" em falar(). Depois crie uma variável do tipo Falante chamada p que aponte para um novo Pato e chame p.falar().',
    dicas: [
      'Conceito: quem implements uma interface é obrigado a escrever todos os métodos do contrato.',
      'Direção: copie a forma de Cachorro, troque o nome e o texto. A variável é do tipo Falante; o new cria um Pato.',
      'Exemplo parcial: Falante p = new ___(); p.falar();',
    ],
    verificar: ({ final }) => {
      const pato = final.heap?.find((o) => o.classe === 'Pato');
      if (!pato)
        return { ok: false, feedback: 'Ainda não existe nenhum objeto Pato: use new Pato().' };
      if (!pato.cadeia?.includes('Falante'))
        return {
          ok: false,
          feedback: 'Pato precisa implementar o contrato: class Pato implements Falante { ... }',
        };
      const p = final.refs?.find((r) => r.nome === 'p');
      if (!p || p.alvo !== pato.id || p.classe !== 'Falante')
        return {
          ok: false,
          feedback: 'Declare Falante p = new Pato(); (variável do tipo da interface).',
        };
      if (!final.saida.includes('Quack'))
        return {
          ok: false,
          feedback: `O console mostrou ${final.saida.join(' | ') || 'nada'}; chame p.falar() e faça Pato imprimir Quack.`,
        };
      return {
        ok: true,
        feedback:
          'Correto: o contrato Falante foi cumprido por Pato, e a variável só precisa conhecer o contrato.',
      };
    },
  },
};
