import type { LabDefinicao, Snapshot } from './tipos';

const ultima = (s: Snapshot[]) => s[s.length - 1] as Snapshot;

export const LAB_EXCECOES: LabDefinicao = {
  id: 'excecoes',
  schemaVersion: 1,
  cena: 'excecao',
  titulo: 'Exceções: try, catch e finally',
  objetivos: [
    'Ver uma exceção ser lançada, subir pela pilha de chamadas e ser capturada.',
    'Saber que o catch decide pelo tipo da exceção e que o finally sempre executa.',
    'Entender o que acontece quando ninguém captura a exceção.',
  ],
  codigoInicial:
    'static int dividir(int a, int b) {\n    return a / b;\n}\ntry {\n    int r = dividir(10, 0);\n    System.out.println(r);\n} catch (ArithmeticException e) {\n    System.out.println("Erro: " + e.getMessage());\n} finally {\n    System.out.println("fim");\n}',
  previsao: {
    pergunta: 'Quantas linhas o programa vai imprimir no console?',
    esperado: (s) => String(ultima(s).saida.length),
  },
  desafio: {
    id: 'java-excecao-menos-um',
    meta: 'Faça o programa tratar a divisão por zero imprimindo -1 no catch (em vez de uma mensagem). Com divisor válido (por exemplo 10 ÷ 2), o resultado 5 deve continuar sendo impresso e o -1 não.',
    dicas: [
      'Conceito: o código que pode falhar fica no try; o que fazer quando falha fica no catch. O resto do try é pulado.',
      'Direção: mude o println dentro do catch para imprimir o número -1. Mantenha o println(r) dentro do try.',
      'Exemplo parcial: } catch (ArithmeticException e) { System.out.println(___); }',
    ],
    verificar: ({ fonte, final, todos, rodar }) => {
      if (!todos.some((s) => s.excecao?.fase === 'capturada')) {
        return {
          ok: false,
          feedback:
            'A exceção precisa ser capturada por um catch. Mantenha o dividir(10, 0) e o try/catch.',
        };
      }
      if (!final.saida.includes('-1')) {
        return {
          ok: false,
          feedback: `O console mostrou ${final.saida.join(' | ') || 'nada'}; o catch precisa imprimir -1.`,
        };
      }
      const ok = rodar(fonte.replace(/dividir\(\s*10\s*,\s*0\s*\)/, 'dividir(10, 2)'));
      if (!ok.ok) {
        return {
          ok: false,
          feedback: `Com divisor 2, linha ${ok.erro.linha}: ${ok.erro.mensagem}`,
        };
      }
      const saida = ultima(ok.snapshots).saida;
      if (!saida.includes('5') || saida.includes('-1')) {
        return {
          ok: false,
          feedback: `Com divisor 2 o programa deveria imprimir 5 (e não -1), mas imprimiu ${saida.join(' | ') || 'nada'}.`,
        };
      }
      return {
        ok: true,
        feedback: 'Correto: a falha é tratada no catch e o caminho normal continua funcionando.',
      };
    },
  },
};
