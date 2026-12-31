import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m01.a01',
  resumo:
    'Java: primeiro programa, JDK, JRE e JVM, compilação para bytecode, estrutura de uma classe com main, tipos primitivos e de referência, tipagem estática, convenções de nomes e como compilar e executar.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Escreva uma vez, rode em qualquer lugar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Java** é uma linguagem de programação **compilada, orientada a objetos e de tipagem estática**, criada nos anos 1990 e até hoje uma das mais usadas em sistemas corporativos, bancos, Android e serviços web. Seu lema histórico é "escreva uma vez, rode em qualquer lugar": o código-fonte (`.java`) é compilado para um formato intermediário, o **bytecode** (`.class`), que roda na **JVM** (*Java Virtual Machine*), disponível para Windows, Linux e macOS.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O bytecode é como um **texto em esperanto**: o compilador traduz seu programa para ele uma vez, e cada sistema tem um "intérprete de esperanto" (a JVM) que o transforma na linguagem da máquina local.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sigla', 'Nome', 'O que é'],
              linhas: [
                ['JVM', 'Java Virtual Machine', 'executa o bytecode e gerencia memória'],
                ['JRE', 'Java Runtime Environment', 'JVM + bibliotecas padrão, para **executar**'],
                [
                  'JDK',
                  'Java Development Kit',
                  'JRE + compilador (`javac`) e ferramentas, para **desenvolver**',
                ],
              ],
              legenda:
                'Para programar, instale o **JDK** (de preferência uma versão LTS, como 17 ou 21).',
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
          titulo: 'Anatomia do primeiro programa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class OlaMundo {\n    public static void main(String[] args) {\n        System.out.println("Olá, mundo!");\n    }\n}',
              legenda:
                'Salve como `OlaMundo.java`: o nome do arquivo deve ser igual ao da classe pública.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Trecho', 'Significado'],
              linhas: [
                [
                  '`public class OlaMundo`',
                  'declara a classe; todo código Java vive dentro de classes',
                ],
                [
                  '`public static void main(String[] args)`',
                  'ponto de entrada: onde o programa começa',
                ],
                ['`public`', 'visível para qualquer parte'],
                ['`static`', 'pertence à classe, não a um objeto'],
                ['`void`', 'não devolve valor'],
                ['`String[] args`', 'argumentos da linha de comando'],
                ['`System.out.println(...)`', 'imprime e quebra a linha'],
                ['`;`', 'termina cada instrução'],
              ],
            },
          ],
        },
        {
          titulo: 'Tipos primitivos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Tamanho', 'Uso', 'Exemplo'],
              linhas: [
                ['`byte`', '8 bits', 'números pequenos', '`byte b = 100;`'],
                ['`short`', '16 bits', 'inteiros curtos', '`short s = 1000;`'],
                ['`int`', '32 bits', 'inteiros do dia a dia', '`int idade = 25;`'],
                ['`long`', '64 bits', 'inteiros grandes', '`long pop = 8_000_000_000L;`'],
                ['`float`', '32 bits', 'decimais (menos precisão)', '`float f = 3.14f;`'],
                ['`double`', '64 bits', 'decimais (padrão)', '`double preco = 19.90;`'],
                ['`char`', '16 bits', 'um caractere Unicode', "`char letra = 'A';`"],
                ['`boolean`', '1 bit lógico', 'verdadeiro ou falso', '`boolean ativo = true;`'],
              ],
              legenda:
                'Tipos primitivos guardam o **valor**. `String` não é primitivo: é uma **classe** (tipo de referência).',
            },
          ],
        },
        {
          titulo: 'Tipagem estática e convenções',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Convenção', 'Regra', 'Exemplo'],
              linhas: [
                ['classes', 'PascalCase', '`ContaBancaria`'],
                ['variáveis e métodos', 'camelCase', '`saldoAtual`, `calcularTotal()`'],
                ['constantes', 'MAIÚSCULAS_COM_UNDERSCORE', '`TAXA_MAXIMA`'],
                ['pacotes', 'minúsculas', '`br.com.empresa.chamados`'],
              ],
              legenda:
                'Em Java toda variável tem um **tipo declarado**, e o compilador recusa usos incompatíveis **antes** de o programa rodar.',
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
          titulo: 'Compilar e executar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'javac OlaMundo.java      # gera OlaMundo.class (bytecode)\njava OlaMundo            # executa na JVM\njava OlaMundo.java       # atalho (Java 11+): compila e roda em um passo\njava -version            # confere a versão instalada',
              legenda: '`javac` compila; `java` executa. Erros de sintaxe aparecem na compilação.',
            },
          ],
        },
        {
          titulo: 'Um programa com tipos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class Resumo {\n    public static void main(String[] args) {\n        String nome = "Ana";\n        int idade = 29;\n        double salario = 4200.50;\n        boolean ativa = true;\n        var cidade = "Sorocaba";           // inferência de tipo local (Java 10+)\n\n        System.out.println(nome + " tem " + idade + " anos e mora em " + cidade);\n        System.out.printf("Salário: R$ %.2f%n", salario);\n        System.out.println("Ativa? " + ativa);\n    }\n}',
              legenda:
                '`printf` formata saídas: `%d` inteiro, `%.2f` decimal com 2 casas, `%s` texto, `%n` quebra de linha.',
            },
          ],
        },
        {
          titulo: 'Passo a passo para começar',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Instale o JDK',
                  texto: 'Confira com `java -version` e `javac -version`.',
                },
                {
                  titulo: 'Escolha um editor',
                  texto: 'IntelliJ IDEA, VS Code com extensões Java, ou Eclipse.',
                },
                {
                  titulo: 'Crie o arquivo `.java`',
                  texto: 'O nome deve coincidir com a classe pública.',
                },
                { titulo: 'Compile e rode', texto: '`javac` e `java`, ou pela IDE.' },
                {
                  titulo: 'Leia as mensagens de erro',
                  texto: 'Indicam arquivo, linha e tipo do problema.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Java sustenta grande parte dos sistemas de bancos, seguradoras, varejo e governo, além de aplicativos Android (junto com Kotlin) e serviços de nuvem. Muitas vagas de back-end pedem Java com Spring. Estudar Java ensina disciplina de tipos, orientação a objetos e ferramentas profissionais (Maven, testes, JVM) que se transferem para outras linguagens, como C#, Kotlin e TypeScript.',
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
          titulo: 'Armadilhas de iniciante',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Nome do arquivo diferente da classe pública:** erro de compilação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o `;`** ou fechar chaves `{}` de menos: os erros mais comuns.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir `=` (atribuição) com `==` (comparação).**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dividir inteiros:** `5 / 2` vale `2`, não `2.5`. Use `5 / 2.0`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Comparar `String` com `==`:** use `.equals()` (veremos adiante).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Letras maiúsculas e minúsculas importam:** `String` ≠ `string`; `main` ≠ `Main`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`double` não é exato** para dinheiro (`0.1 + 0.2` dá `0.30000000000000004`). Em sistemas financeiros use `BigDecimal`.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um estudante escreveu `int media = (nota1 + nota2) / 2;` com notas 7 e 8 e obteve 7, não 7,5. O motivo é que a divisão entre inteiros descarta a parte decimal e o resultado foi guardado em `int`. A correção foi usar `double media = (nota1 + nota2) / 2.0;`. O compilador não reclamou porque o código era válido; era a **lógica** que estava errada, e só um teste com valores conhecidos revelou.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que a JVM faz',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao executar `java OlaMundo`, a JVM carrega o bytecode, o verifica (para garantir que é seguro) e começa a interpretá-lo. Trechos executados com frequência são identificados pelo compilador **JIT** (*just-in-time*), que os converte em código de máquina otimizado durante a própria execução. Por isso Java "esquenta": os primeiros instantes são mais lentos e depois o desempenho se aproxima do de linguagens compiladas. A JVM também gerencia a **memória** automaticamente com o coletor de lixo, assunto de uma aula futura.',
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
                ['JDK', 'para desenvolver (inclui `javac`)'],
                ['JVM', 'executa o bytecode'],
                ['`main`', 'ponto de entrada'],
                ['Primitivos', '`int`, `double`, `boolean`, `char`...'],
                ['`String`', 'classe, não primitivo'],
                ['Convenções', 'PascalCase e camelCase'],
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
                [
                  'O que é bytecode?',
                  'formato intermediário gerado pelo compilador e executado pela JVM',
                ],
                [
                  'Qual a diferença entre JDK e JRE?',
                  'o JDK inclui as ferramentas de desenvolvimento; o JRE só executa',
                ],
                ['Quanto vale `5 / 2` em Java?', '2, pois é divisão inteira'],
                ['Qual a assinatura do `main`?', '`public static void main(String[] args)`'],
                [
                  'Por que não usar `double` para dinheiro?',
                  'porque não representa decimais com exatidão',
                ],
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
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Variáveis, operadores e entrada de dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
