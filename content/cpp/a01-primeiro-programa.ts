import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const cx01 = montar({
  id: 'cpp.m01.a01',
  titulo: 'C++: o primeiro programa, compilação e tipos',
  objetivo:
    'Entender como o C++ é compilado, escrever um Hello World e conhecer os tipos fundamentais.',
  pre: ['logica.m01.a02', 'fundamentos.m01.a04'],
  min: 30,
  diag: mc(
    'Qual comando compila um programa C++ com o GCC?',
    'g++ programa.cpp -o programa',
    [
      ['python programa.cpp para interpretar o arquivo direto', 'C++ não é interpretado.'],
      ['java programa.cpp para rodar na máquina virtual', 'Isso é para Java.'],
    ],
    'O compilador gera um executável nativo.',
    0,
  ),
  simples: {
    titulo: 'Perto da máquina',
    texto:
      '**C++** é uma linguagem **compilada**: o código-fonte vira um programa nativo, rápido e com controle fino de memória. É usada em jogos, sistemas embarcados, navegadores, bancos de dados e finanças.\n\n```\n#include <iostream>\n\nint main() {\n    std::cout << "Olá, mundo!" << std::endl;\n    return 0;\n}\n```\n\n- `#include` traz declarações de bibliotecas.\n- `main` é o ponto de entrada; `return 0` indica sucesso.\n- `std::cout << ...` imprime; `std::` é o namespace da biblioteca padrão.\n\n**Tipos fundamentais:**\n- `int`, `long`, `long long`: inteiros.\n- `double`, `float`: decimais.\n- `bool`: verdadeiro ou falso.\n- `char`: um caractere.\n- `std::string`: texto.\n\n**Compilar e rodar:**\n```\ng++ -std=c++20 -Wall -Wextra ola.cpp -o ola\n./ola\n```',
    essencial:
      'C++ é compilado para código nativo; os tipos são fixos e o programador controla a memória.',
    guiado:
      'Para o primeiro programa:\n1. Instale g++ ou clang.\n2. Crie ola.cpp.\n3. Compile com -Wall.\n4. Execute ./ola.',
    tecnico:
      'A compilação passa por **pré-processamento**, **compilação**, **montagem** e **ligação (linking)**. O padrão evolui (C++11, 14, 17, 20, 23): use o mais recente suportado. Os avisos (`-Wall -Wextra`) pegam muitos erros. O **comportamento indefinido** (UB) é o maior perigo: o compilador pode fazer qualquer coisa. Os tamanhos dos tipos variam por plataforma; `<cstdint>` oferece `int32_t` e `uint64_t`.',
  },
  analogia: {
    titulo: 'Fábrica de peças sob medida',
    texto:
      'O compilador usa o seu projeto para fabricar uma peça sob medida para a máquina. Fica rápida, mas você responde pelo encaixe (memória).',
    limites: 'Uma peça é fixa; em C++ você pode recompilar para outra máquina.',
  },
  demo: {
    titulo: 'Hello e tipos em JS',
    instrucoes:
      'Este navegador executa JavaScript, não C++. O código abaixo é o equivalente em JS ao exemplo em C++.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: std::cout << "Olá, mundo!" << std::endl;\nconsole.log("Olá, mundo!");\n// C++: int idade = 20; std::string nome = "Ana";\nconst idade = 20;\nconst nome = "Ana";\nconsole.log(nome + " tem " + idade + " anos");',
    },
  },
  tecnica: {
    titulo: 'Tipos mais usados',
    texto:
      '- int: inteiros (em geral 32 bits).\n- double: decimais.\n- bool: true ou false.\n- char: um caractere.\n- std::string: texto.',
  },
  diagrama: {
    titulo: 'Da escrita à execução',
    nos: [
      { forma: 'inicio', texto: 'Escrever ola.cpp' },
      { forma: 'passo', texto: 'Pré-processar e compilar' },
      { forma: 'passo', texto: 'Ligar e gerar o executável' },
      { forma: 'fim', texto: 'Executar ./ola' },
    ],
    descricao: 'O resultado é um programa nativo.',
  },
  exemplo: {
    titulo: 'Olá, mundo',
    codigo: {
      linguagem: 'cpp',
      fonte:
        '#include <iostream>\n\nint main() {\n    int idade = 20;\n    std::cout << "Idade: " << idade << std::endl;\n    return 0;\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Importa a biblioteca de entrada e saída.' },
      { linha: 3, texto: 'Ponto de entrada.' },
      { linha: 5, texto: 'Imprime com cout.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int a = 5;\nint b = 2;\nstd::cout << a + b;',
      ['7'],
      'Os dois são inteiros, então a soma é 7.',
      [],
      [],
      'cpp',
    ),
    mc(
      'O que é a etapa de linking (ligação)?',
      'A união dos objetos compilados e bibliotecas em um executável',
      [
        ['A tradução do código-fonte para a linguagem natural', 'Não é tradução humana.'],
        ['A leitura dos avisos gerados durante a compilação', 'Isso é a análise de avisos.'],
      ],
      'O linker junta as partes.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'std::string nome = "Ana";\nstd::cout << "Oi, " << nome;',
      ['Oi, Ana'],
      'O operador << encadeia saídas.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Por que usar -Wall -Wextra ao compilar?',
      'Para ativar avisos que ajudam a achar erros',
      [
        ['Para fazer o programa executar mais rápido sempre', 'Não afeta a velocidade.'],
        ['Para impedir que o programa use a memória', 'Não controla memória.'],
      ],
      'Avisos antecipam bugs.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene os passos para rodar um programa C++.',
    [
      'Escrever o código em ola.cpp',
      'Compilar com g++ e gerar o executável',
      'Executar o programa com ./ola',
      'Ver a saída no terminal',
    ],
    'Escrever, compilar, executar e ver.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['g++', 'Compilador do GCC'],
        ['#include', 'Importa declarações'],
        ['main', 'Ponto de entrada'],
        ['std::', 'Namespace da biblioteca padrão'],
      ],
      'Peças do C++.',
    ),
    completar(
      'Complete a impressão na tela.',
      'std::___ << "Olá";',
      [{ aceitas: ['cout'], feedback: 'cout é a saída padrão.' }],
      'Quatro letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique como um programa C++ vai do código ao executável.',
    modelo:
      'Escrevo o código em um arquivo .cpp, o compilador o traduz para código de máquina e o linker une os objetos e bibliotecas em um executável nativo, que o sistema executa diretamente.',
    rubrica: ['Citou a compilação', 'Citou o linker', 'Citou o executável nativo'],
  },
  resumo: [
    'C++ é compilado para código nativo.',
    'main é a entrada.',
    'Tipos são fixos.',
    'Use -Wall -Wextra.',
  ],
  cards: [
    ['Compilador?', 'g++.'],
    ['Saída?', 'std::cout.'],
    ['Entrada do programa?', 'main.'],
    ['Perigo maior?', 'Comportamento indefinido.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos da Computação: compilação e memória.',
      'Lógica de Programação: variáveis e tipos.',
      'C e sistemas: base do C++.',
    ],
    profissional: 'C++ está por trás de jogos, navegadores e sistemas de alto desempenho.',
  },
  extra: {
    contexto:
      'C++ está em jogos, sistemas embarcados, navegadores, bancos de dados e software de alto desempenho. Ele dá controle direto sobre memória e velocidade, e exige entender o processo de **compilação** e os tipos desde o início.',
    fundamentos:
      '**Do código ao programa**\n1. **Pré-processador:** trata `#include` e `#define`.\n2. **Compilação:** cada `.cpp` vira um arquivo objeto (`.o`).\n3. **Ligação (linker):** junta os objetos e bibliotecas no executável.\n`g++ -std=c++20 -Wall -Wextra main.cpp -o programa` e `./programa`.\n- **`-Wall -Wextra`:** ative sempre os avisos. **`-g`** para depuração.\n\n**Programa mínimo**\n`#include <iostream>` + `int main() { std::cout << "Olá\n"; return 0; }`\n- `std::` é o **namespace** da biblioteca padrão; evite `using namespace std;` em cabeçalhos.\n- `main` devolve `int` (0 = sucesso).\n\n**Tipos fundamentais:** `int`, `long long`, `double`, `float`, `bool`, `char`; `std::string`. **Tamanhos dependem da plataforma** (use `<cstdint>`: `int32_t`, `uint8_t`).\n\n**Linguagem compilada e estática:** erros de tipo aparecem na compilação; **comportamento indefinido** (acessar memória inválida, estouro de inteiro com sinal) **não** é checado e pode "funcionar" por acaso.\n\n**Inicialização:** variável local **não inicializada** tem lixo; prefira `int x{0};`.\n\n**Cabeçalhos e fontes:** declarações em `.hpp/.h`, definições em `.cpp`.\n\n**Padrões:** C++11/14/17/20/23; use o mais recente disponível.',
    casos:
      '**Caso 1 — compilar.**\n`g++ -std=c++20 -Wall -Wextra main.cpp -o app` gera `app`. Avisos apontam variáveis não usadas ou conversões suspeitas.\n\n**Caso 2 — variável sem valor.**\n`int x; std::cout << x;` imprime lixo. Inicialize sempre.\n\n**Caso 3 — erro de ligação.**\n"undefined reference to f()": a função foi declarada mas o `.cpp` que a define não entrou na compilação.',
  },
});
