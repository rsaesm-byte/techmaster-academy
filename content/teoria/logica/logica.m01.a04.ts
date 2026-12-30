import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'logica.m01.a04',
  resumo:
    'Como fazer o programa decidir: se, senao, senao se, condições compostas, decisões aninhadas e as armadilhas da ordem dos testes.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Programas que decidem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Até agora o programa executava tudo em linha reta. Na vida real, as ações dependem de condições: **se** chover, levo guarda-chuva; **senão**, não levo. A estrutura condicional permite que o programa escolha **qual caminho** seguir conforme o resultado de uma condição (verdadeira ou falsa).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A condição é sempre uma expressão cujo resultado é **verdadeiro ou falso**: `idade >= 18`, `nota < 5`, `temSenha e senhaCorreta`. Só o bloco do lado certo é executado; o outro é completamente ignorado.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Condição',
                  texto: 'Expressão lógica que resulta em verdadeiro ou falso.',
                },
                {
                  termo: 'Bloco',
                  texto:
                    'Conjunto de comandos executados juntos, delimitados por `entao` e `fimse`.',
                },
                { termo: 'Desvio', texto: 'Escolha entre caminhos diferentes de execução.' },
                { termo: 'Aninhamento', texto: 'Um `se` dentro de outro.' },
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
          titulo: 'As três formas do se',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Forma', 'Estrutura', 'Quando usar'],
              linhas: [
                ['Simples', 'se condição entao ... fimse', 'fazer algo apenas em um caso'],
                ['Composta', 'se condição entao ... senao ... fimse', 'dois caminhos opostos'],
                [
                  'Encadeada',
                  'se ... senao se ... senao ... fimse',
                  'três ou mais faixas, exclusivas entre si',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'leia(nota)\nse nota >= 7 entao\n  escreva("Aprovado")\nsenao se nota >= 5 entao\n  escreva("Recuperação")\nsenao\n  escreva("Reprovado")\nfimse',
              legenda:
                'Os testes são feitos de cima para baixo; o primeiro verdadeiro vence e o resto é ignorado.',
            },
          ],
        },
        {
          titulo: 'Condições compostas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Use `e`, `ou` e `nao` para juntar condições. Isso evita aninhar `se` sem necessidade.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Condição'],
              linhas: [
                ['Pode entrar: maior de 18 e com ingresso', 'idade >= 18 e temIngresso'],
                ['Desconto para criança ou idoso', 'idade < 12 ou idade >= 60'],
                ['Fora do horário comercial', 'hora < 8 ou hora >= 18'],
                ['Não é par', 'nao (n mod 2 = 0)  ou  n mod 2 <> 0'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Prefira escrever a condição de forma **positiva**. Em vez de `se nao (idade < 18)`, escreva `se idade >= 18`: é mais fácil de ler.',
            },
          ],
        },
        {
          titulo: 'Se aninhados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Às vezes uma decisão só faz sentido depois de outra. Colocamos um `se` dentro de outro (aninhado).',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'se temCadastro entao\n  se senhaCorreta entao\n    escreva("Bem-vindo")\n  senao\n    escreva("Senha incorreta")\n  fimse\nsenao\n  escreva("Faça seu cadastro")\nfimse',
              legenda: 'O teste da senha só acontece se o usuário tiver cadastro.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Mais de dois ou três níveis de aninhamento deixam o código ilegível. Prefira condições compostas ou, se for repetido, extraia para uma função.',
            },
          ],
        },
        {
          titulo: 'Escolha múltipla e decisões por tabela',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando a decisão compara **uma mesma variável** com muitos valores exatos (dia da semana, opção de menu), muitas linguagens oferecem o comando de **escolha** (`escolha ... caso ...`, `switch` ou `match`), mais limpo que uma longa cadeia de `senao se`. Outra técnica é a **decisão por tabela**: guardar as regras em um vetor ou dicionário e consultá-lo, em vez de escrever um `se` para cada caso. Isso facilita incluir novas regras sem mexer na lógica.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Se você percebe que está copiando e colando blocos `se` quase idênticos, é sinal de que os dados deveriam estar em uma tabela.',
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
          titulo: 'Roteiro para escrever uma decisão',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste os casos',
                  texto:
                    'Quais situações possíveis existem? Elas são exclusivas (só uma vale) ou podem acontecer juntas?',
                },
                {
                  titulo: 'Escolha a estrutura',
                  texto: 'Exclusivas: se/senao se/senao. Independentes: vários `se` separados.',
                },
                {
                  titulo: 'Ordene os testes',
                  texto: 'Do mais específico ao mais geral, ou do mais restritivo ao mais amplo.',
                },
                {
                  titulo: 'Cubra o "resto"',
                  texto:
                    'Termine com `senao` para o caso que sobrou, ou escreva explicitamente cada caso.',
                },
                {
                  titulo: 'Teste cada caminho',
                  texto: 'Use ao menos um valor para cada ramo e valores nas bordas.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo: classificação do IMC',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'leia(peso, altura)\nimc <- peso / (altura * altura)\nse imc < 18.5 entao\n  escreva("Abaixo do peso")\nsenao se imc < 25 entao\n  escreva("Peso normal")\nsenao se imc < 30 entao\n  escreva("Sobrepeso")\nsenao\n  escreva("Obesidade")\nfimse',
              legenda:
                'Cada faixa só testa o limite superior, porque as anteriores já foram descartadas.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Para peso 70 e altura 1,75: IMC = 70 ÷ 3,0625 ≈ 22,86. Não é < 18,5; é < 25. Saída: "Peso normal".',
            },
            {
              tipo: 'texto',
              texto:
                'Este exemplo é apenas didático, para treinar decisões. A interpretação de saúde de uma pessoa exige avaliação profissional.',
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
                '**Ordem errada dos testes.** Se você testa `nota >= 5` antes de `nota >= 7`, quem tirou 9 cai na primeira faixa. Em cadeias, comece pela condição mais restritiva.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o fimse** ou colocar mais de um `senao` na mesma cadeia. Só o último ramo pode ser um `senao` sem condição.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `=` quando queria atribuir (ou o contrário).** Em condições, compara-se; em ações, atribui-se.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer a borda.** `>` e `>=` dão resultados diferentes exatamente no valor limite (18 anos, nota 7...).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Nunca deixe um caminho sem tratamento em situações de risco: um sistema que só prevê "aprovado" e "reprovado" quebra quando a nota vem vazia ou negativa. **Valide as entradas** antes de decidir.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Dê nomes às condições complexas: `ehMaiorDeIdade <- idade >= 18`.',
                'Reduza o aninhamento com condições compostas.',
                'Teste um caso por ramo, mais as bordas.',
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
                ['se ... entao ... fimse', 'executa o bloco só se for verdadeiro'],
                ['senao', 'o caminho oposto'],
                ['senao se', 'faixas exclusivas, testadas em ordem'],
                ['e / ou', 'combinam condições'],
                ['Ordem', 'do mais restritivo ao mais amplo'],
                ['Bordas', '>= e > diferem no limite'],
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
                ['Quantos ramos de uma cadeia são executados?', 'apenas um'],
                ['Como escrever "menor de 12 ou maior de 60"?', 'idade < 12 ou idade > 60'],
                [
                  'O que acontece com nota 7 em `se nota > 7`?',
                  'não entra no ramo: faltou o igual',
                ],
                ['Por que validar entradas?', 'para evitar decisões sobre dados inválidos'],
                ['Quando usar vários `se` separados?', 'quando as condições não são exclusivas'],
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
                'Faça os exercícios e o laboratório de condicionais.',
                'Próxima aula: **repetição** com `para`, `enquanto` e `repita`.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
