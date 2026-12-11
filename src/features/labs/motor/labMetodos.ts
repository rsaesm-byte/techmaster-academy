import type { LabDefinicao, Snapshot } from './tipos';

const ultima = (s: Snapshot[]) => s[s.length - 1] as Snapshot;
const saidaFinal = (s: Snapshot[]) => ultima(s).saida[ultima(s).saida.length - 1] ?? '';

/** Roda o código do aluno mais algumas chamadas de teste e devolve as últimas saídas. */
function testar(
  fonte: string,
  rodar: (f: string) => ReturnType<typeof import('./javaModelo').executar>,
  nome: string,
  casos: number[],
  esperado: (n: number) => number,
) {
  const extra = casos
    .map((n) => `System.out.println(${nome}(${n < 0 ? `0 - ${-n}` : n}));`)
    .join('\n');
  const r = rodar(`${fonte}\n${extra}`);
  if (!r.ok) {
    return { ok: false, feedback: `Ao testar ${nome}: linha ${r.erro.linha}: ${r.erro.mensagem}` };
  }
  const saida = ultima(r.snapshots).saida.slice(-casos.length);
  for (let i = 0; i < casos.length; i++) {
    if (saida[i] !== String(esperado(casos[i] as number))) {
      return {
        ok: false,
        feedback: `${nome}(${casos[i]}) devolveu ${saida[i] ?? 'nada'}, mas deveria devolver ${esperado(casos[i] as number)}.`,
      };
    }
  }
  return { ok: true, feedback: '' };
}

export const LAB_METODOS: LabDefinicao = {
  id: 'metodos',
  schemaVersion: 1,
  cena: 'pilha',
  titulo: 'Métodos: a pilha de chamadas',
  objetivos: [
    'Ver que cada chamada de método cria um quadro novo na pilha, com as suas próprias variáveis.',
    'Entender parâmetros (cópias dos argumentos) e o valor devolvido por return.',
    'Perceber que variáveis de um método não existem fora dele.',
  ],
  codigoInicial:
    'static int dobro(int n) {\n    int r = n * 2;\n    return r;\n}\nint a = 5;\nint b = dobro(a);\nSystem.out.println(b);',
  previsao: {
    pergunta: 'Qual valor será impresso no console?',
    esperado: saidaFinal,
  },
  desafio: {
    id: 'java-metodo-quadrado',
    meta: 'Crie o método static int quadrado(int n), que devolve n × n, e use-o para imprimir o quadrado de 7 (49). Mantenha um println no fim.',
    dicas: [
      'Conceito: um método é um bloco com nome. Ele recebe parâmetros, calcula e devolve o resultado com return.',
      'Direção: copie a forma do método dobro, troque o nome e a conta. Depois chame quadrado(7) onde antes chamava dobro(a).',
      'Exemplo parcial: static int quadrado(int n) { return ___; }  e  int q = quadrado(7);',
    ],
    verificar: ({ fonte, final, rodar }) => {
      if (!/static\s+int\s+quadrado\s*\(\s*int\s+\w+\s*\)/.test(fonte)) {
        return {
          ok: false,
          feedback: 'Declare o método assim: static int quadrado(int n) { ... }',
        };
      }
      if (final.saida[final.saida.length - 1] !== '49') {
        return {
          ok: false,
          feedback: `O console mostrou ${final.saida[final.saida.length - 1] ?? 'nada'}; a meta é 49 (quadrado de 7).`,
        };
      }
      const t = testar(fonte, rodar, 'quadrado', [0, 1, 3, -4, 12], (n) => n * n);
      return t.ok
        ? {
            ok: true,
            feedback: 'Correto: quadrado funciona para 0, 1, 3, −4 e 12, e o programa imprime 49.',
          }
        : t;
    },
  },
};

export const LAB_RECURSAO: LabDefinicao = {
  id: 'recursao',
  schemaVersion: 1,
  cena: 'pilha',
  titulo: 'Recursão: um método chamando a si mesmo',
  objetivos: [
    'Ver a pilha crescer a cada chamada recursiva e encolher quando os return voltam.',
    'Identificar o caso base (onde a recursão para) e o passo recursivo.',
    'Entender o StackOverflowError quando falta o caso base.',
  ],
  codigoInicial:
    'static int fatorial(int n) {\n    if (n <= 1) {\n        return 1;\n    }\n    return n * fatorial(n - 1);\n}\nSystem.out.println(fatorial(4));',
  previsao: { pergunta: 'Qual valor será impresso no console?', esperado: saidaFinal },
  desafio: {
    id: 'java-recursao-soma',
    meta: 'Crie o método recursivo static int soma(int n), que devolve 1 + 2 + … + n (soma(4) = 10), com caso base. Imprima soma(4).',
    dicas: [
      'Conceito: a soma até n é n + a soma até n−1. A recursão precisa de um caso base que não chame o método de novo.',
      'Direção: caso base: se n <= 0 devolve 0. Passo: devolve n + soma(n - 1).',
      'Exemplo parcial: if (n <= 0) { return 0; } return n + soma(___);',
    ],
    verificar: ({ fonte, final, rodar }) => {
      const m = /static\s+int\s+soma\s*\(\s*int\s+(\w+)\s*\)/.exec(fonte);
      if (!m)
        return { ok: false, feedback: 'Declare o método assim: static int soma(int n) { ... }' };
      let prof = 1;
      let i = fonte.indexOf('{', fonte.indexOf(m[0])) + 1;
      const ini = i;
      for (; i < fonte.length && prof > 0; i++) {
        if (fonte[i] === '{') prof++;
        else if (fonte[i] === '}') prof--;
      }
      if (!/\bsoma\s*\(/.test(fonte.slice(ini, i))) {
        return { ok: false, feedback: 'O método soma precisa chamar a si mesmo (recursão).' };
      }
      if (final.saida[final.saida.length - 1] !== '10') {
        return {
          ok: false,
          feedback: `O console mostrou ${final.saida[final.saida.length - 1] ?? 'nada'}; a meta é 10 (soma(4)).`,
        };
      }
      const t = testar(fonte, rodar, 'soma', [0, 1, 2, 5, 10], (n) => (n * (n + 1)) / 2);
      return t.ok
        ? { ok: true, feedback: 'Correto: soma funciona de 0 a 10 e usa recursão com caso base.' }
        : t;
    },
  },
};
