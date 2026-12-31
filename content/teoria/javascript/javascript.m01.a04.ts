import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m01.a04',
  resumo:
    'Funções em JavaScript: declaração, expressão e arrow function, parâmetros padrão, rest e spread, retorno, escopo e closures, funções como valores e callbacks, e noções de função pura.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Blocos reutilizáveis de código',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **função** dá nome a um pedaço de código para que ele seja **reutilizado**, **testado** e **entendido** isoladamente. Em JavaScript, funções são **valores**: podem ser guardadas em variáveis, passadas como argumento e devolvidas por outras funções. Esse fato está por trás de quase tudo o que você verá a seguir: `map`, eventos do DOM, `fetch`, bibliotecas e frameworks.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma função como uma **receita**: recebe ingredientes (parâmetros), segue passos e entrega um prato (retorno). Quem usa a receita não precisa saber os detalhes; só o que entra e o que sai.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Parâmetro', texto: 'Variável declarada na função.' },
                { termo: 'Argumento', texto: 'Valor passado na chamada.' },
                { termo: 'return', texto: 'Devolve um valor e encerra a função.' },
                { termo: 'Closure', texto: 'Função que lembra as variáveis do lugar onde nasceu.' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Três jeitos de escrever',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function somar(a, b) {            // declaração\n  return a + b;\n}\n\nconst subtrair = function (a, b) {   // expressão\n  return a - b;\n};\n\nconst multiplicar = (a, b) => a * b; // arrow function (retorno implícito)\nconst dobro = (n) => n * 2;\nconst ola = () => "olá";\nconst grande = (a, b) => {           // com chaves: return explícito\n  const r = a * b;\n  return r;\n};',
              legenda:
                'Retorno implícito só vale **sem chaves**. Para devolver um objeto direto: `() => ({ ok: true })`.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Forma', 'Hoisting', '`this` próprio'],
              linhas: [
                ['function declarada', 'sim, pode ser chamada antes', 'sim'],
                ['function expressão', 'não', 'sim'],
                ['arrow function', 'não', 'não (herda do entorno)'],
              ],
            },
          ],
        },
        {
          titulo: 'Parâmetros padrão, rest e spread',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function saudar(nome = "visitante", saudacao = "Olá") {\n  return `${saudacao}, ${nome}!`;\n}\nconsole.log(saudar());             // Olá, visitante!\nconsole.log(saudar("Ana", "Oi"));  // Oi, Ana!\n\nfunction somarTudo(...numeros) {   // rest: junta em um array\n  return numeros.reduce((s, n) => s + n, 0);\n}\nconsole.log(somarTudo(1, 2, 3, 4)); // 10\n\nconst lista = [5, 9, 2];\nconsole.log(Math.max(...lista));    // spread: espalha o array',
              legenda: '`...` na **definição** agrupa; na **chamada** espalha.',
            },
          ],
        },
        {
          titulo: 'Escopo e closures',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function contador() {\n  let total = 0;                 // variável "privada"\n  return () => {\n    total += 1;\n    return total;\n  };\n}\nconst c1 = contador();\nconsole.log(c1(), c1(), c1());   // 1 2 3\nconst c2 = contador();           // outro contador, outro total\nconsole.log(c2());               // 1',
              legenda:
                'A função devolvida **lembra** de `total` mesmo depois de `contador` ter terminado. É uma closure.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Funções como argumentos (callbacks)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function repetir(vezes, acao) {\n  for (let i = 0; i < vezes; i++) acao(i);\n}\nrepetir(3, (i) => console.log("volta", i));\n\nsetTimeout(() => console.log("depois de 1 s"), 1000);\n\nbotao.addEventListener("click", () => console.log("clicou"));',
              legenda:
                'Quem chama decide **quando** a função roda (agora, daqui a 1 s, a cada clique). É a base de eventos e código assíncrono.',
            },
          ],
        },
        {
          titulo: 'Funções puras',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pura', 'Impura'],
              linhas: [
                [
                  'Mesma entrada, mesma saída',
                  'Resultado depende de algo externo (data, aleatório)',
                ],
                ['Não altera nada fora dela', 'Altera variável global, o DOM ou o argumento'],
                ['Fácil de testar', 'Difícil de testar'],
                ['`const dobro = n => n * 2`', '`let total = 0; const somar = n => total += n`'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// impura: muda o array recebido\nfunction adicionarImpura(lista, item) {\n  lista.push(item);\n  return lista;\n}\n// pura: devolve uma lista nova\nconst adicionar = (lista, item) => [...lista, item];',
              legenda:
                'Funções puras tornam o estado do app previsível. Elas são a base do projeto final deste curso.',
            },
          ],
        },
        {
          titulo: 'Exemplo: calculadora de frete',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function calcularFrete({ pesoKg, distanciaKm, expresso = false }) {\n  if (pesoKg <= 0 || distanciaKm < 0) throw new Error("dados inválidos");\n  const base = 10 + pesoKg * 2 + distanciaKm * 0.5;\n  return expresso ? base * 1.5 : base;\n}\nconsole.log(calcularFrete({ pesoKg: 3, distanciaKm: 20 }));   // 26',
              legenda:
                'Receber **um objeto** de opções deixa a chamada legível e permite acrescentar parâmetros sem quebrar quem já usa.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `return`.** A função devolve `undefined` e o erro só aparece adiante, longe da causa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chaves + retorno implícito.** `x => { ok: true }` não devolve objeto (as chaves viram bloco). Use `x => ({ ok: true })`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chamar em vez de passar.** `botao.onclick = fazer()` executa agora e entrega o resultado; o correto é `botao.onclick = fazer`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Closures em laços com `var`.** Todas as funções enxergam a mesma variável. Com `let`, cada volta tem a sua.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Funções enormes** com dezenas de linhas e vários níveis de aninhamento são difíceis de testar. Cada função deve fazer **uma coisa**, com um nome que diga qual (`calcularFrete`, `validarEmail`).',
            },
          ],
        },
        {
          titulo: 'Por dentro: hoisting e o que é this',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Declarações `function nome() {}` são "içadas": o motor as registra antes de executar o arquivo, então você pode chamá-las acima de onde estão escritas. Já `const nome = () => {}` só existe depois da linha em que aparece. Quanto ao `this`: em funções comuns ele depende de **como** a função é chamada; em arrow functions ele é o do **entorno onde foram escritas**. Por isso, em métodos de objetos e classes você verá funções comuns, e em callbacks, arrow functions.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Dê nomes de verbo (`calcular`, `buscar`, `validar`) às funções.',
                'Prefira poucos parâmetros; acima de três, use um objeto.',
                'Evite efeitos colaterais escondidos; deixe-os na borda do programa.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['Arrow function', '(a) => a * 2; sem chaves, retorno implícito'],
                ['Parâmetro padrão', 'function f(x = 1)'],
                ['Rest / spread', '...  agrupa na definição, espalha na chamada'],
                ['Closure', 'função que lembra variáveis do escopo de origem'],
                ['Callback', 'função passada para outra executar'],
                ['Função pura', 'sem efeitos colaterais, mesma entrada, mesma saída'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                ['O que a função devolve sem return?', 'undefined'],
                [
                  'Como devolver um objeto em arrow function curta?',
                  'envolver em parênteses: () => ({ a: 1 })',
                ],
                ['Qual a diferença entre f e f()?', 'f é a função; f() executa e dá o resultado'],
                [
                  'O que é uma closure?',
                  'função com acesso às variáveis do escopo em que foi criada',
                ],
                ['Por que preferir funções puras?', 'previsíveis e fáceis de testar'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios.',
                'Próxima aula: **objetos, map, filter e reduce**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
