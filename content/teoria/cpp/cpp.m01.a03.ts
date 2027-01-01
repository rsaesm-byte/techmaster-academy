import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m01.a03',
  resumo:
    'C++ condicionais: if, else if, else, operadores relacionais e lógicos, curto-circuito, operador ternário, switch com break e fallthrough, if com inicializador, enum class, conversão para bool e erros comuns como atribuição em condição.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Fazer o programa decidir',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Programas úteis **tomam decisões**: se a senha estiver errada, recusar; se o estoque acabou, avisar; conforme a opção do menu, executar uma ação diferente. O C++ oferece o **`if / else`** (decisões por condição), o **`switch`** (escolha entre valores discretos) e o **operador ternário `?:`** (escolha curta dentro de uma expressão). Toda condição é, no fim, um valor **verdadeiro ou falso** (`bool`).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **cruzamento com placas**: a condição olha o sinal ("está vermelho?") e escolhe o caminho. O `switch` é uma **rotatória com saídas numeradas**: você diz o número da saída e vai direto para ela, sem testar uma a uma.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operador', 'Significado', 'Exemplo'],
              linhas: [
                ['==  !=', 'igual, diferente', 'x == 5'],
                ['<  <=  >  >=', 'comparações', 'idade >= 18'],
                ['&&', 'E (ambos verdadeiros)', 'a > 0 && b > 0'],
                ['||', 'OU (pelo menos um)', 'sabado || domingo'],
                ['!', 'NÃO', '!ativo'],
                ['?:', 'ternário', 'x > 0 ? "pos" : "neg"'],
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
          titulo: 'if, else if, else',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'int nota = 7;\n\nif (nota >= 9) {\n    std::cout << "Excelente\\n";\n} else if (nota >= 7) {\n    std::cout << "Aprovado\\n";          // ← este (7 >= 7)\n} else if (nota >= 5) {\n    std::cout << "Recuperação\\n";\n} else {\n    std::cout << "Reprovado\\n";\n}',
              legenda:
                'As condições são testadas **de cima para baixo**; **só o primeiro bloco verdadeiro** executa. Ordene da condição mais restritiva para a mais geral. Use **chaves sempre**, mesmo em uma linha.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Valor', 'Vira bool como...'],
              linhas: [
                ['0, 0.0, nullptr', 'false'],
                ['qualquer outro número, ponteiro não nulo', 'true'],
                ['std::string vazia', 'não converte automaticamente (use .empty())'],
              ],
            },
          ],
        },
        {
          titulo: 'Curto-circuito',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'int* p = nullptr;\nif (p != nullptr && *p > 10) {     // seguro: se p é nulo, o 2º teste NÃO é avaliado\n    // ...\n}\n\nint divisor = 0;\nif (divisor != 0 && 100 / divisor > 5) { /* seguro */ }\nif (divisor == 0 || 100 / divisor > 5) { /* seguro: o || já resolveu */ }',
              legenda:
                '`&&` para no primeiro **falso**; `||` para no primeiro **verdadeiro**. Isso permite **guardas**: verificar antes de usar. Cuidado com **efeitos colaterais** no segundo operando, que podem não executar.',
            },
          ],
        },
        {
          titulo: 'switch',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'enum class Opcao { Novo = 1, Abrir, Sair };\n\nvoid tratar(Opcao o) {\n    switch (o) {\n        case Opcao::Novo:\n            std::cout << "Criando...\\n";\n            break;                       // sem break, "cai" no próximo caso\n        case Opcao::Abrir:\n            std::cout << "Abrindo...\\n";\n            break;\n        case Opcao::Sair:\n            std::cout << "Saindo...\\n";\n            break;\n        default:\n            std::cout << "Opção inválida\\n";\n    }\n}',
              legenda:
                'O `switch` funciona com **inteiros, caracteres e enums** (não com `std::string`). Sem `break`, a execução **continua** nos casos seguintes (*fallthrough*); quando for intencional, marque com `[[fallthrough]];`. Com `enum class` e sem `default`, o compilador pode avisar de casos esquecidos.',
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
          titulo: 'Classificando e validando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n#include <string>\n\nstd::string classificar_imc(double imc) {\n    if (imc < 18.5) return "abaixo do peso";\n    if (imc < 25.0) return "peso normal";\n    if (imc < 30.0) return "sobrepeso";\n    return "obesidade";\n}\n\nint main() {\n    double peso = 70.0, altura = 1.75;\n    if (altura <= 0 || peso <= 0) {              // validar ANTES de calcular\n        std::cout << "Dados inválidos\\n";\n        return 1;\n    }\n    double imc = peso / (altura * altura);       // 70 / 3.0625 ≈ 22.86\n    std::cout << classificar_imc(imc) << "\\n";   // peso normal\n}',
              legenda:
                '**Retornos antecipados** (*early return*) deixam o código plano: trate o erro e saia, em vez de aninhar `if` dentro de `if`. Exemplo didático (a classificação é ilustrativa, e não uma orientação de saúde), não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Ternário e if com inicializador',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'int a = 8;\nstd::string paridade = (a % 2 == 0) ? "par" : "ímpar";      // par\n\n#include <map>\nstd::map<std::string, int> estoque{{"mouse", 5}};\nif (auto it = estoque.find("mouse"); it != estoque.end()) {   // C++17: it só existe no if/else\n    std::cout << "Em estoque: " << it->second << "\\n";\n}',
              legenda:
                'O **ternário** é bom para escolhas curtas; se ficar aninhado ou comprido, use `if`. O **if com inicializador** (C++17) limita o escopo da variável ao próprio `if`.',
            },
          ],
        },
        {
          titulo: 'Roteiro para escrever decisões claras',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Liste os casos', texto: 'Inclua os de erro e os de borda.' },
                { titulo: 'Valide primeiro', texto: 'Trate o inválido e saia cedo.' },
                { titulo: 'Ordene as condições', texto: 'Das mais específicas às mais gerais.' },
                {
                  titulo: 'Escolha if ou switch',
                  texto: '`switch` para vários valores discretos de um mesmo item.',
                },
                {
                  titulo: 'Evite repetição',
                  texto: 'Extraia condições complexas para uma função com nome claro.',
                },
                { titulo: 'Teste cada caminho', texto: 'Um teste para cada ramo.' },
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
                'Regras de negócio são, no fundo, **decisões encadeadas**: elegibilidade, preços, permissões, alertas. Código com **condições bem nomeadas** (`usuario_pode_editar(...)`) é mais fácil de manter do que expressões longas. Em revisões de código, "esse `if` está cobrindo todos os casos?" é uma das perguntas mais comuns.',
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
                '**`=` no lugar de `==`:** `if (x = 5)` **atribui** 5 e é sempre verdadeiro. Compile com `-Wall` (avisa).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer `break` no `switch`:** execução cai nos casos seguintes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`if` sem chaves** e adicionar uma segunda linha depois: só a primeira fica condicionada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ponto e vírgula depois do `if`:** `if (x > 0);` torna o bloco incondicional.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`else` pendurado:** em `if (a) if (b) ...; else ...;` o `else` pertence ao `if` **mais próximo**.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Comparar decimais com `==`.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Declarar variável dentro de `case` sem chaves:** pode dar erro de "salto sobre inicialização". Envolva o caso em `{ }`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Condições longas e aninhadas** escondem bugs. Se passar de duas ou três camadas, simplifique com retornos antecipados, funções ou tabelas de decisão.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tela de permissões usava `if (perfil == "admin" || perfil == "gestor" && ativo)`. O programador queria "(admin ou gestor) **e** ativo", mas o `&&` tem **precedência maior** que o `||`: o administrador inativo passava. Com parênteses, `(perfil == "admin" || perfil == "gestor") && ativo`, o comportamento ficou correto. **Na dúvida, parenteses.**',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o compilador implementa as decisões',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um `if` vira **instruções de comparação e desvio** (*branch*). Processadores modernos **preveem** o desvio antes de conhecer o resultado (*branch prediction*), e errar a previsão custa ciclos; por isso, em laços críticos, condições **imprevisíveis** são mais lentas que previsíveis. Um `switch` denso costuma virar uma **tabela de saltos** (acesso direto), e um esparso, uma sequência de comparações ou busca binária. A partir do C++20, há os atributos `[[likely]]` e `[[unlikely]]` como dicas de otimização, e o C++17 trouxe `if constexpr`, que decide **em tempo de compilação** (muito usado em templates). Para múltiplos tipos alternativos, `std::variant` com `std::visit` oferece um "switch por tipo" seguro.',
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
                ['if / else if', 'primeiro verdadeiro vence'],
                ['&& e ||', 'curto-circuito'],
                ['switch', 'inteiros e enums; break'],
                ['Ternário', 'escolhas curtas'],
                ['= x ==', 'compile com -Wall'],
                ['Parênteses', 'na dúvida, use'],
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
                  'O que é curto-circuito?',
                  'parar de avaliar a expressão assim que o resultado já é conhecido',
                ],
                [
                  'Para que serve o break no switch?',
                  'impedir que a execução continue nos casos seguintes',
                ],
                ['O que faz if (x = 5)?', 'atribui 5 a x e a condição é sempre verdadeira'],
                ['Qual operador tem maior precedência, && ou ||?', '&&'],
                [
                  'Por que usar chaves sempre no if?',
                  'para evitar que linhas adicionadas fiquem fora da condição',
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
                'Próxima aula: **C++: laços, arrays, vector e string**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
