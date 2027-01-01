import type { TermoEntrada } from '@/domain/glossario';

/** Glossário da trilha de Lógica. Cada termo aponta para as aulas onde aparece. */
export const glossario: TermoEntrada[] = [
  {
    id: 'algoritmo',
    termo: 'Algoritmo',
    simples: 'Uma sequência de passos, em ordem, que resolve um problema.',
    tecnico:
      'Sequência finita de instruções bem definidas que, a partir de zero ou mais entradas, produz uma ou mais saídas.',
    aulas: ['logica.m01.a01'],
  },
  {
    id: 'pensamento-computacional',
    termo: 'Pensamento computacional',
    simples:
      'Jeito de resolver problemas dividindo em partes, achando padrões e escrevendo passos claros.',
    tecnico:
      'Conjunto de práticas — decomposição, reconhecimento de padrões, abstração e projeto de algoritmos — para formular problemas de forma que possam ser resolvidos por computadores.',
    aulas: ['logica.m01.a01'],
  },
  {
    id: 'decomposicao',
    termo: 'Decomposição',
    simples: 'Quebrar um problema grande em problemas menores.',
    tecnico:
      'Técnica de dividir um problema em subproblemas mais simples, resolvidos de forma independente e depois combinados.',
    aulas: ['logica.m01.a01'],
  },
  {
    id: 'abstracao',
    termo: 'Abstração',
    simples: 'Ignorar os detalhes que não importam para o problema.',
    tecnico:
      'Representar apenas as características relevantes de algo, ocultando detalhes desnecessários para o objetivo.',
    aulas: ['logica.m01.a01'],
  },
  {
    id: 'entrada-saida',
    termo: 'Entrada e saída',
    simples: 'Entrada é o que o algoritmo recebe; saída é o resultado que ele produz.',
    tecnico:
      'Dados fornecidos ao algoritmo (entrada, ex.: leia) e dados produzidos por ele (saída, ex.: escreva).',
    exemplo: 'leia(nota1)\nescreva("Média: ", media)',
    aulas: ['logica.m01.a01'],
  },
  {
    id: 'pseudocodigo',
    termo: 'Pseudocódigo (Portugol)',
    simples:
      'Um jeito de escrever algoritmos em português, parecido com uma linguagem de programação.',
    tecnico:
      'Notação informal de algoritmos, independente de linguagem. O Portugol é um pseudocódigo em português usado no ensino (como no VisuAlg).',
    aulas: ['logica.m01.a01'],
  },
  {
    id: 'variavel',
    termo: 'Variável',
    simples: 'Um nome para um espaço na memória onde guardamos um valor.',
    tecnico:
      'Identificador associado a uma posição de memória que armazena um valor de um tipo, podendo ser alterado durante a execução.',
    exemplo: 'idade <- 17',
    aulas: ['logica.m01.a02'],
  },
  {
    id: 'atribuicao',
    termo: 'Atribuição',
    simples: 'Guardar um valor numa variável. Em Portugol, usa a seta <-.',
    tecnico:
      'Operação que avalia a expressão à direita e armazena o resultado na variável à esquerda, substituindo o valor anterior.',
    exemplo: 'total <- preco * quantidade',
    aulas: ['logica.m01.a02'],
  },
  {
    id: 'tipo-de-dado',
    termo: 'Tipo de dado',
    simples:
      'O tipo de valor que uma variável guarda: número inteiro, número com vírgula, texto ou verdadeiro/falso.',
    tecnico:
      'Classificação que define o conjunto de valores possíveis e as operações válidas. Em Portugol: inteiro, real, caractere e logico.',
    aulas: ['logica.m01.a02'],
  },
  {
    id: 'constante',
    termo: 'Constante',
    simples: 'Um valor que não muda durante o programa, como uma taxa fixa.',
    tecnico:
      'Identificador cujo valor é definido uma vez e não pode (ou não deve) ser reatribuído. Ex.: const em JavaScript, final em Java.',
    aulas: ['logica.m01.a02'],
  },
  {
    id: 'operador',
    termo: 'Operador',
    simples: 'Símbolo que faz uma conta ou uma comparação, como + ou >=.',
    tecnico:
      'Símbolo que aplica uma operação a operandos: aritméticos (+ - * / %), relacionais (= <> < > <= >=) e lógicos (e, ou, nao).',
    aulas: ['logica.m01.a03'],
  },
  {
    id: 'expressao',
    termo: 'Expressão',
    simples: 'Uma combinação de valores, variáveis e operadores que dá um resultado.',
    tecnico:
      'Construção avaliada para produzir um valor, segundo regras de precedência e associatividade.',
    exemplo: '(nota1 + nota2) / 2',
    aulas: ['logica.m01.a03'],
  },
  {
    id: 'precedencia',
    termo: 'Precedência',
    simples: 'A ordem em que as operações são feitas: multiplicação antes de soma, por exemplo.',
    tecnico:
      'Regra que define quais operadores são avaliados primeiro numa expressão sem parênteses.',
    exemplo: '2 + 3 * 4   // 14, não 20',
    aulas: ['logica.m01.a03'],
  },
  {
    id: 'resto',
    termo: 'Resto da divisão (%)',
    simples: 'O que sobra quando um número não divide o outro exatamente. 17 % 5 = 2.',
    tecnico:
      'Operador módulo: resultado de a − b × ⌊a/b⌋ para inteiros positivos. Útil para testar paridade (n % 2 = 0).',
    exemplo: 'ehPar <- n % 2 = 0',
    aulas: ['logica.m01.a03'],
  },
  {
    id: 'valor-logico',
    termo: 'Valor lógico',
    simples: 'VERDADEIRO ou FALSO. É o resultado de uma comparação.',
    tecnico: 'Valor booleano. Resultado de expressões relacionais e operando de e, ou e nao.',
    aulas: ['logica.m01.a02', 'logica.m01.a03'],
  },
  {
    id: 'condicional',
    termo: 'Estrutura condicional',
    simples: 'Instrução que escolhe o que fazer conforme uma condição: se... senão...',
    tecnico:
      'Estrutura de controle que desvia o fluxo de execução conforme o valor de uma expressão lógica (se/entao/senao).',
    exemplo: 'se media >= 7 entao\n  escreva("Aprovado")\nsenao\n  escreva("Reprovado")\nfimse',
    aulas: ['logica.m01.a04'],
  },
  {
    id: 'condicao-composta',
    termo: 'Condição composta',
    simples: 'Duas ou mais condições juntas com "e" ou "ou".',
    tecnico:
      'Expressão lógica que combina comparações com operadores lógicos; "e" exige todas verdadeiras, "ou" ao menos uma.',
    exemplo: 'idade >= 18 e temIngresso',
    aulas: ['logica.m01.a04'],
  },
  {
    id: 'laco',
    termo: 'Laço (estrutura de repetição)',
    simples: 'Instrução que repete um bloco de código várias vezes.',
    tecnico:
      'Estrutura de controle que executa um bloco repetidamente enquanto uma condição se mantém: enquanto, para, repita.',
    aulas: ['logica.m01.a05'],
  },
  {
    id: 'iteracao',
    termo: 'Iteração',
    simples: 'Cada vez que o bloco de um laço executa — uma "volta".',
    tecnico: 'Uma execução completa do corpo de uma estrutura de repetição.',
    aulas: ['logica.m01.a05'],
  },
  {
    id: 'contador',
    termo: 'Contador',
    simples: 'Variável que conta quantas vezes algo aconteceu.',
    tecnico:
      'Variável incrementada (ou decrementada) por um valor fixo a cada iteração, geralmente usada na condição de parada.',
    exemplo: 'c <- c + 1',
    aulas: ['logica.m01.a05'],
  },
  {
    id: 'acumulador',
    termo: 'Acumulador',
    simples: 'Variável que vai juntando valores, como uma soma que cresce a cada volta.',
    tecnico:
      'Variável que agrega valores ao longo das iterações; deve ser inicializada com o elemento neutro da operação (0 para soma, 1 para produto).',
    exemplo: 'soma <- soma + i',
    aulas: ['logica.m01.a05'],
  },
  {
    id: 'laco-infinito',
    termo: 'Laço infinito',
    simples: 'Repetição que nunca termina porque a condição de parada nunca muda.',
    tecnico:
      'Laço cuja condição de continuação permanece sempre verdadeira, geralmente porque o corpo não altera o estado avaliado.',
    aulas: ['logica.m01.a01', 'logica.m01.a05'],
  },
  {
    id: 'vetor',
    termo: 'Vetor',
    simples: 'Uma variável que guarda vários valores do mesmo tipo, um em cada posição numerada.',
    tecnico:
      'Estrutura homogênea de tamanho fixo cujos elementos são acessados por índice em tempo constante (array unidimensional).',
    aulas: ['logica.m02.a01', 'matematica.m01.a03', 'llm-rag.m01.a02'],
  },
  {
    id: 'indice',
    termo: 'Índice',
    simples: 'O número da posição de um elemento dentro do vetor.',
    tecnico:
      'Expressão inteira usada para acessar um elemento de um vetor; deve estar dentro dos limites declarados.',
    aulas: ['logica.m02.a01'],
  },
  {
    id: 'funcao',
    termo: 'Função',
    simples: 'Um pedaço de código com nome que recebe valores e devolve um resultado.',
    tecnico:
      'Sub-rotina com parâmetros tipados e tipo de retorno, que devolve um valor com retorne.',
    aulas: ['logica.m02.a02'],
  },
  {
    id: 'procedimento',
    termo: 'Procedimento',
    simples: 'Um pedaço de código com nome que executa uma ação, sem devolver resultado.',
    tecnico: 'Sub-rotina sem valor de retorno, chamada como comando isolado.',
    aulas: ['logica.m02.a02'],
  },
  {
    id: 'parametro',
    termo: 'Parâmetro',
    simples: 'Valor que você entrega para uma função quando a chama.',
    tecnico:
      'Variável declarada na assinatura da sub-rotina que recebe, por valor, o argumento passado na chamada.',
    aulas: ['logica.m02.a02'],
  },
  {
    id: 'retorno',
    termo: 'Retorno',
    simples: 'O resultado que a função devolve para quem a chamou.',
    tecnico:
      'Valor produzido por retorne, que encerra a função e substitui a chamada na expressão de origem.',
    aulas: ['logica.m02.a02'],
  },
  {
    id: 'escopo',
    termo: 'Escopo',
    simples: 'O trecho do programa onde uma variável existe e pode ser usada.',
    tecnico:
      'Região de visibilidade de um identificador; variáveis locais e parâmetros existem apenas durante a ativação da sub-rotina.',
    aulas: ['logica.m02.a02'],
  },
  {
    id: 'pilha-de-chamadas',
    termo: 'Pilha de chamadas',
    simples: 'A lista das funções que estão em execução, uma em cima da outra.',
    tecnico:
      'Estrutura LIFO de quadros de ativação; cada chamada empilha um quadro com parâmetros e locais, removido ao retornar.',
    aulas: ['logica.m02.a02', 'logica.m02.a05'],
  },
  {
    id: 'busca-linear',
    termo: 'Busca linear',
    simples: 'Procurar um valor olhando posição por posição, do começo ao fim.',
    tecnico: 'Busca sequencial O(n), sem pré-condição sobre a ordem dos elementos.',
    aulas: ['logica.m02.a03'],
  },
  {
    id: 'busca-binaria',
    termo: 'Busca binária',
    simples: 'Procurar num vetor ordenado olhando o meio e descartando metade a cada passo.',
    tecnico:
      'Busca O(log n) em vetor ordenado que reduz o intervalo [esq, dir] pela metade a cada comparação com o elemento central.',
    aulas: ['logica.m02.a03'],
  },
  {
    id: 'ordenacao',
    termo: 'Ordenação',
    simples: 'Reorganizar os elementos em ordem, do menor para o maior ou o contrário.',
    tecnico:
      'Permutação dos elementos segundo uma relação de ordem; algoritmos simples (bolha, seleção, inserção) são O(n²).',
    aulas: ['logica.m02.a04'],
  },
  {
    id: 'recursao',
    termo: 'Recursão',
    simples: 'Quando uma função resolve um problema chamando a si mesma com uma versão menor dele.',
    tecnico:
      'Técnica em que uma sub-rotina se invoca direta ou indiretamente, com casos recursivos que convergem para um caso base.',
    aulas: ['logica.m02.a05'],
  },
  {
    id: 'caso-base',
    termo: 'Caso base',
    simples:
      'A situação mais simples, em que a função recursiva responde direto e para de se chamar.',
    tecnico: 'Ramo não recursivo de uma definição recursiva, que garante a terminação.',
    aulas: ['logica.m02.a05'],
  },
  {
    id: 'bit',
    termo: 'Bit',
    simples: 'A menor informação do computador: um 0 ou um 1.',
    tecnico: 'Unidade mínima de informação, com dois estados possíveis.',
    aulas: ['fundamentos.m01.a01'],
  },
  {
    id: 'byte',
    termo: 'Byte',
    simples: 'Um grupo de 8 bits. Guarda, por exemplo, um número de 0 a 255.',
    tecnico: 'Conjunto de 8 bits; unidade básica de endereçamento da memória.',
    aulas: ['fundamentos.m01.a01'],
  },
  {
    id: 'binario',
    termo: 'Binário',
    simples: 'Jeito de escrever números usando só 0 e 1.',
    tecnico:
      'Sistema de numeração posicional de base 2, em que cada posição vale uma potência de 2.',
    aulas: ['fundamentos.m01.a01'],
  },
  {
    id: 'estouro',
    termo: 'Estouro (overflow)',
    simples: 'Quando uma conta dá um resultado que não cabe nos bits disponíveis.',
    tecnico:
      'Condição em que o resultado de uma operação excede a faixa representável; o excedente é descartado.',
    aulas: ['fundamentos.m01.a01', 'fundamentos.m01.a04'],
  },
  {
    id: 'hexadecimal',
    termo: 'Hexadecimal',
    simples: 'Jeito de escrever números com 16 símbolos (0–9 e A–F). Cada dígito vale 4 bits.',
    tecnico:
      'Sistema de base 16; cada dígito representa um nibble, então um byte são dois dígitos.',
    aulas: ['fundamentos.m01.a02'],
  },
  {
    id: 'unicode',
    termo: 'Unicode e UTF-8',
    simples:
      'A tabela que dá um número a cada letra e símbolo, e a forma de gravar esses números em bytes.',
    tecnico: 'Padrão que associa code points aos caracteres; UTF-8 os codifica em 1 a 4 bytes.',
    aulas: ['fundamentos.m01.a02'],
  },
  {
    id: 'porta-logica',
    termo: 'Porta lógica',
    simples:
      'Circuito que recebe bits e devolve um bit, seguindo uma regra fixa (AND, OR, NOT...).',
    tecnico: 'Circuito que implementa uma função booleana; blocos básicos dos processadores.',
    aulas: ['fundamentos.m01.a03'],
  },
  {
    id: 'tabela-verdade',
    termo: 'Tabela-verdade',
    simples: 'Lista de todas as entradas possíveis de uma porta ou condição e a saída de cada uma.',
    tecnico: 'Representação tabular de uma função booleana com todas as combinações de entradas.',
    aulas: ['fundamentos.m01.a03'],
  },
  {
    id: 'cpu',
    termo: 'CPU (processador)',
    simples: 'O "cérebro" do computador: executa as instruções dos programas.',
    tecnico:
      'Unidade central de processamento: busca, decodifica e executa instruções, com unidade de controle, ALU e registradores.',
    aulas: ['fundamentos.m01.a04'],
  },
  {
    id: 'registrador',
    termo: 'Registrador',
    simples: 'Uma posição minúscula e rapidíssima dentro da CPU para guardar valores em uso.',
    tecnico: 'Elemento de armazenamento interno da CPU, de acesso muito mais rápido que a memória.',
    aulas: ['fundamentos.m01.a04'],
  },
  {
    id: 'memoria-ram',
    termo: 'Memória RAM',
    simples: 'A memória de trabalho do computador, onde ficam os programas e dados em uso.',
    tecnico:
      'Memória volátil de acesso aleatório, endereçada por byte, usada para instruções e dados em execução.',
    aulas: ['fundamentos.m01.a04'],
  },
  {
    id: 'contador-programa',
    termo: 'Contador de programa (PC)',
    simples: 'O registrador que guarda o endereço da próxima instrução.',
    tecnico: 'Registrador que armazena o endereço da próxima instrução; é alterado por desvios.',
    aulas: ['fundamentos.m01.a04'],
  },
  {
    id: 'ciclo-instrucao',
    termo: 'Ciclo de instrução',
    simples: 'A rotina da CPU: buscar, decodificar e executar, de novo e de novo.',
    tecnico: 'Ciclo fetch–decode–execute repetido pela unidade de controle.',
    aulas: ['fundamentos.m01.a04'],
  },
  {
    id: 'terminal',
    termo: 'Terminal',
    simples: 'Tela em que você controla o computador digitando comandos.',
    tecnico: 'Interface de linha de comando que executa um shell para interpretar comandos.',
    aulas: ['fundamentos.m01.a05'],
  },
  {
    id: 'caminho',
    termo: 'Caminho (path)',
    simples: 'O endereço de um arquivo na árvore de pastas, como /home/aluno/notas.txt.',
    tecnico:
      'Sequência de diretórios, separados por barras, que localiza um arquivo; pode ser absoluto ou relativo.',
    aulas: ['fundamentos.m01.a05'],
  },
  {
    id: 'sistema-operacional',
    termo: 'Sistema operacional',
    simples:
      'O programa que gerencia CPU, memória, arquivos e dispositivos para os outros programas.',
    tecnico:
      'Software de sistema que abstrai o hardware e gerencia processos, memória, arquivos e E/S.',
    aulas: ['fundamentos.m02.a01'],
  },
  {
    id: 'processo',
    termo: 'Processo',
    simples: 'Um programa em execução.',
    tecnico:
      'Instância de um programa em execução, com espaço de memória, estado e contexto próprios.',
    aulas: ['fundamentos.m02.a01'],
  },
  {
    id: 'escalonador',
    termo: 'Escalonador',
    simples: 'A parte do sistema que decide qual processo usa a CPU em cada momento.',
    tecnico:
      'Componente do kernel que seleciona o próximo processo pronto, segundo uma política (FIFO, Round Robin...).',
    aulas: ['fundamentos.m02.a01'],
  },
  {
    id: 'permissao',
    termo: 'Permissão de arquivo',
    simples: 'Regra que diz quem pode ler, alterar ou executar um arquivo.',
    tecnico: 'Controle de acesso por dono, grupo e outros, com bits r, w e x (octal: 4, 2 e 1).',
    aulas: ['fundamentos.m02.a02'],
  },
  {
    id: 'ip',
    termo: 'Endereço IP',
    simples: 'O endereço de um equipamento numa rede, como 192.168.1.10.',
    tecnico: 'Identificador de 32 bits (IPv4) ou 128 bits (IPv6) de uma interface de rede.',
    aulas: ['fundamentos.m02.a03'],
  },
  {
    id: 'mascara-sub-rede',
    termo: 'Máscara de sub-rede (CIDR)',
    simples: 'Indica quanto do endereço IP identifica a rede, como /24.',
    tecnico:
      'Máscara de bits cujos 1 marcam a parte de rede; a notação /n indica quantos bits são de rede.',
    aulas: ['fundamentos.m02.a03'],
  },
  {
    id: 'dns',
    termo: 'DNS',
    simples: 'A "lista telefônica" da internet: traduz nomes de sites em endereços IP.',
    tecnico:
      'Sistema distribuído de nomes que mapeia domínios a registros (A, AAAA, CNAME...), com cache por TTL.',
    aulas: ['fundamentos.m02.a04', 'redescorp.m02.a05'],
  },
  {
    id: 'http',
    termo: 'HTTP e HTTPS',
    simples: 'O "idioma" dos pedidos e respostas na web; HTTPS é a versão criptografada.',
    tecnico: 'Protocolo de pedido e resposta da web; HTTPS o transporta sobre TLS.',
    aulas: ['fundamentos.m02.a04', 'fastapi-api.m01.a04'],
  },
  {
    id: 'entropia',
    termo: 'Entropia de senha',
    simples: 'Medida, em bits, de quantos palpites seriam necessários para acertar uma senha.',
    tecnico: 'Para senhas aleatórias, H = L·log2(N) bits; cada bit dobra o espaço de busca.',
    aulas: ['fundamentos.m02.a05'],
  },
  {
    id: '2fa',
    termo: 'Verificação em duas etapas (2FA)',
    simples: 'Uma segunda barreira, além da senha, para entrar numa conta.',
    tecnico: 'Autenticação que exige dois fatores distintos (algo que se sabe, se tem ou se é).',
    aulas: ['fundamentos.m02.a05', 'github.m02.a02'],
  },
  {
    id: 'unidades-dados',
    termo: 'KB, MB, GB e TB',
    simples: 'Unidades de tamanho de dados: cada uma vale cerca de mil vezes a anterior.',
    tecnico: 'Múltiplos do byte: base 1000 (SI) ou base 1024 (KiB, MiB, GiB).',
    aulas: ['fundamentos.m03.a01'],
  },
  {
    id: 'cache',
    termo: 'Cache',
    simples: 'Memória pequena e rápida que guarda cópias do que foi usado há pouco.',
    tecnico:
      'Memória intermediária que explora a localidade para reduzir a latência de acesso aos níveis mais lentos.',
    aulas: ['fundamentos.m03.a02'],
  },
  {
    id: 'lru',
    termo: 'LRU',
    simples: 'Regra que remove da cache o item usado há mais tempo.',
    tecnico: 'Política de substituição Least Recently Used.',
    aulas: ['fundamentos.m03.a02'],
  },
  {
    id: 'raid',
    termo: 'RAID',
    simples: 'Junção de vários discos para ganhar velocidade, proteção ou os dois.',
    tecnico:
      'Conjunto redundante de discos independentes: striping (0), espelhamento (1), paridade (5).',
    aulas: ['fundamentos.m03.a03'],
  },
  {
    id: 'backup',
    termo: 'Backup (regra 3-2-1)',
    simples: 'Cópia separada dos dados: 3 cópias, em 2 tipos de mídia, com 1 fora do local.',
    tecnico:
      'Cópia de dados em outro momento e local, que permite restaurar após perda, erro ou ataque.',
    aulas: ['fundamentos.m03.a03'],
  },
  {
    id: 'compressao',
    termo: 'Compressão',
    simples: 'Guardar a mesma informação em menos espaço, aproveitando repetições.',
    tecnico:
      'Redução de redundância para diminuir o tamanho dos dados, sem perdas (ZIP) ou com perdas (JPEG).',
    aulas: ['fundamentos.m03.a04'],
  },
  {
    id: 'criptografia',
    termo: 'Criptografia',
    simples: 'Embaralhar uma mensagem com uma chave, para que só quem a tem consiga ler.',
    tecnico:
      'Conjunto de técnicas que protegem a confidencialidade e a integridade dos dados por meio de chaves.',
    aulas: ['fundamentos.m03.a05'],
  },
  {
    id: 'forca-bruta',
    termo: 'Força bruta',
    simples: 'Testar todas as chaves ou senhas possíveis até acertar.',
    tecnico: 'Ataque exaustivo sobre o espaço de chaves; inviável quando a entropia é alta.',
    aulas: ['fundamentos.m03.a05'],
  },
  {
    id: 'comparacao-estrita',
    termo: 'Comparação estrita (===)',
    simples: 'Comparar valor e tipo ao mesmo tempo, sem conversões escondidas.',
    tecnico:
      'Operador que devolve true só se os valores e os tipos forem iguais; evita a coerção do ==.',
    aulas: ['javascript.m01.a02'],
  },
  {
    id: 'template-string',
    termo: 'Template string',
    simples: 'Texto entre crases que aceita variáveis dentro de ${}.',
    tecnico: 'Literal de string delimitado por crases que permite interpolar expressões com ${}.',
    aulas: ['javascript.m01.a01'],
  },
  {
    id: 'array',
    termo: 'Array',
    simples: 'Lista ordenada de valores, com posições numeradas a partir do zero.',
    tecnico:
      'Estrutura indexada que guarda elementos em sequência; tem length e métodos como push, map e filter.',
    aulas: ['javascript.m01.a03'],
  },
  {
    id: 'arrow-function',
    termo: 'Arrow function',
    simples: 'Jeito curto de escrever uma função: (n) => n * 2.',
    tecnico:
      'Sintaxe compacta de função que devolve a expressão sem precisar de return quando não usa chaves.',
    aulas: ['javascript.m01.a04'],
  },
  {
    id: 'objeto',
    termo: 'Objeto',
    simples: 'Conjunto de dados relacionados, guardados com nomes.',
    tecnico:
      'Estrutura de pares chave-valor acessada por ponto ou colchetes; é a base do formato JSON.',
    aulas: ['javascript.m01.a05'],
  },
  {
    id: 'map-filter-reduce',
    termo: 'map, filter e reduce',
    simples: 'Três métodos para transformar, selecionar e resumir listas.',
    tecnico:
      'Métodos de array que recebem um callback e devolvem um novo valor sem alterar o original.',
    aulas: ['javascript.m01.a05'],
  },
  {
    id: 'let-const',
    termo: 'let e const',
    simples: 'let cria variável que muda; const cria uma que não é reatribuída.',
    tecnico:
      'Declarações de escopo de bloco; const impede reatribuição, mas não torna o conteúdo imutável.',
    aulas: ['javascript.m01.a01'],
  },
  {
    id: 'hipervisor',
    termo: 'Hipervisor',
    simples: 'Software que divide um computador físico em várias máquinas virtuais.',
    tecnico:
      'Camada que cria e gerencia VMs, repartindo CPU, memória e dispositivos com isolamento.',
    aulas: ['fundamentos.m04.a01'],
  },
  {
    id: 'conteiner',
    termo: 'Contêiner',
    simples: 'Programa empacotado com tudo que precisa, rodando isolado e leve.',
    tecnico: 'Processo isolado por namespaces e cgroups que compartilha o kernel do host.',
    aulas: ['fundamentos.m04.a02', 'infra.m01.a03'],
  },
  {
    id: 'nuvem',
    termo: 'Computação em nuvem',
    simples: 'Alugar computadores e serviços de outra empresa pela internet.',
    tecnico:
      'Entrega de recursos sob demanda (IaaS, PaaS, SaaS) com cobrança por uso e elasticidade.',
    aulas: ['fundamentos.m04.a03'],
  },
  {
    id: 'commit',
    termo: 'Commit',
    simples: 'Um ponto salvo do histórico do projeto, com uma mensagem.',
    tecnico: 'Registro identificado por hash que guarda o estado dos arquivos no repositório Git.',
    aulas: ['fundamentos.m04.a04', 'github.m01.a01'],
  },
  {
    id: 'sql',
    termo: 'SQL',
    simples: 'Linguagem para consultar e alterar dados em bancos relacionais.',
    tecnico: 'Linguagem declarativa com comandos como SELECT, WHERE, INSERT, UPDATE e DELETE.',
    aulas: ['fundamentos.m04.a05'],
  },
  {
    id: 'json',
    termo: 'JSON',
    simples: 'Formato de texto para representar dados, usado em quase toda API.',
    tecnico:
      'Notação de objetos, arrays, textos, números e booleanos com chaves entre aspas duplas.',
    aulas: ['javascript.m02.a01'],
  },
  {
    id: 'promise',
    termo: 'Promise',
    simples: 'Um resultado que vai chegar no futuro.',
    tecnico: 'Objeto que representa a conclusão ou falha de uma operação assíncrona.',
    aulas: ['javascript.m02.a05'],
  },
  {
    id: 'dom',
    termo: 'DOM',
    simples: 'A árvore de elementos da página que o JavaScript pode alterar.',
    tecnico: 'Representação em objetos do documento HTML, criada pelo navegador.',
    aulas: ['javascript.m02.a03', 'vue.m01.a01'],
  },
  {
    id: 'f-string',
    termo: 'f-string',
    simples: 'Texto do Python com f na frente que aceita variáveis entre chaves.',
    tecnico: 'Literal de string formatada: f"Olá, {nome}" interpola expressões.',
    aulas: ['python.m01.a01'],
  },
  {
    id: 'dicionario',
    termo: 'Dicionário',
    simples: 'Estrutura do Python que guarda pares de chave e valor.',
    tecnico: 'Mapa hash com chaves únicas, acessado por d[chave]; base do JSON.',
    aulas: ['python.m01.a05'],
  },
  {
    id: 'funcao-pura',
    termo: 'Função pura',
    simples:
      'Função que, com a mesma entrada, sempre devolve a mesma saída e não mexe em nada fora dela.',
    tecnico: 'Função sem efeitos colaterais, determinística; base de código previsível e testável.',
    aulas: ['javascript.m03.a01'],
  },
  {
    id: 'local-storage',
    termo: 'localStorage',
    simples: 'Gaveta do navegador que guarda textos e os mantém depois de recarregar a página.',
    tecnico:
      'Armazenamento chave-valor síncrono por origem, de cerca de 5 MB, que só aceita strings.',
    aulas: ['javascript.m03.a03'],
  },
  {
    id: 'api',
    termo: 'API',
    simples: 'Endereço que recebe pedidos e devolve dados para outros programas.',
    tecnico:
      'Interface de comunicação entre sistemas; em web, normalmente HTTP com respostas em JSON.',
    aulas: ['javascript.m03.a04', 'fastapi-api.m01.a01'],
  },
  {
    id: 'teste-automatizado',
    termo: 'Teste automatizado',
    simples: 'Código que confere sozinho se outra parte do código dá o resultado esperado.',
    tecnico:
      'Verificação repetível de entradas e saídas, executada localmente e na integração contínua.',
    aulas: ['javascript.m03.a05', 'engsoft.m01.a03', 'fastapi-api.m01.a05'],
  },
  {
    id: 'select',
    termo: 'SELECT',
    simples: 'Comando do SQL que escolhe quais colunas ler de uma tabela.',
    tecnico: 'Cláusula de projeção de uma consulta; só lê, nunca altera os dados.',
    aulas: ['sql.m01.a01'],
  },
  {
    id: 'where',
    termo: 'WHERE',
    simples: 'Parte da consulta que filtra quais linhas entram no resultado.',
    tecnico: 'Cláusula de seleção de linhas por condições com AND, OR, comparações e LIKE.',
    aulas: ['sql.m01.a02'],
  },
  {
    id: 'group-by',
    termo: 'GROUP BY',
    simples: 'Agrupa linhas iguais para resumi-las, como contar ou somar por grupo.',
    tecnico: 'Cláusula usada com funções de agregação (COUNT, SUM, AVG, MIN, MAX).',
    aulas: ['sql.m01.a04', 'analise-dados.m01.a04', 'python-dados.m01.a04'],
  },
  {
    id: 'join',
    termo: 'JOIN',
    simples: 'Combina linhas de duas tabelas que se relacionam.',
    tecnico: 'Junção por condição ON, geralmente entre chave estrangeira e chave primária.',
    aulas: ['sql.m01.a05', 'python-dados.m01.a04'],
  },
  {
    id: 'chave-estrangeira',
    termo: 'Chave estrangeira',
    simples: 'Coluna que aponta para a chave primária de outra tabela.',
    tecnico: 'Restrição de integridade referencial entre tabelas relacionadas.',
    aulas: ['sql.m01.a05', 'bancos.m01.a03'],
  },
  {
    id: 'null-sql',
    termo: 'NULL',
    simples: 'Marca de valor ausente ou desconhecido em uma coluna.',
    tecnico: 'Não é igual a nada, nem a outro NULL; usa-se IS NULL e IS NOT NULL para testar.',
    aulas: ['sql.m02.a01'],
  },
  {
    id: 'having',
    termo: 'HAVING',
    simples: 'Filtra grupos depois do GROUP BY, usando COUNT, SUM ou AVG.',
    tecnico: 'Executa depois do agrupamento; o WHERE age antes, sobre linhas individuais.',
    aulas: ['sql.m02.a02', 'analise-dados.m01.a04'],
  },
  {
    id: 'left-join',
    termo: 'LEFT JOIN',
    simples: 'Junção que mantém todas as linhas da tabela da esquerda, mesmo sem par.',
    tecnico: 'Colunas da tabela da direita vêm NULL quando não há correspondência.',
    aulas: ['sql.m02.a03'],
  },
  {
    id: 'insert-update',
    termo: 'INSERT e UPDATE',
    simples: 'INSERT cria linhas novas; UPDATE altera linhas que já existem.',
    tecnico: 'O WHERE do UPDATE escolhe as linhas afetadas; sem ele, todas mudam.',
    aulas: ['sql.m02.a04'],
  },
  {
    id: 'delete-sql',
    termo: 'DELETE',
    simples: 'Remove linhas de uma tabela; sem WHERE, remove todas.',
    tecnico:
      'Confira com SELECT antes, use transação e backup; exclusão lógica preserva histórico.',
    aulas: ['sql.m02.a05'],
  },
  {
    id: 'tupla',
    termo: 'Tupla',
    simples: 'Sequência de valores que não pode ser alterada depois de criada.',
    tecnico:
      'Em Python, (1, 2); imutável, permite desempacotamento e pode ser chave de dicionário.',
    aulas: ['python.m02.a02'],
  },
  {
    id: 'conjunto',
    termo: 'Conjunto (set)',
    simples: 'Coleção de valores únicos, sem posição fixa.',
    tecnico:
      'Usa tabela hash; oferece união, interseção e diferença, e testa pertencimento rapidamente.',
    aulas: ['python.m02.a02'],
  },
  {
    id: 'excecao',
    termo: 'Exceção',
    simples: 'Erro que ocorre durante a execução e pode ser tratado pelo programa.',
    tecnico: 'Em Python, tratada com try/except/else/finally e lançada com raise.',
    aulas: ['python.m02.a04', 'cpp.m04.a01'],
  },
  {
    id: 'pip',
    termo: 'pip',
    simples: 'Instalador de bibliotecas do Python.',
    tecnico: 'Baixa pacotes do PyPI; o requirements.txt registra as versões do projeto.',
    aulas: ['python.m02.a05'],
  },
  {
    id: 'ambiente-virtual',
    termo: 'Ambiente virtual',
    simples: 'Pasta isolada com as bibliotecas de um projeto.',
    tecnico: 'Criado com python -m venv; evita conflitos entre versões de projetos diferentes.',
    aulas: ['python.m02.a05'],
  },
  {
    id: 'encapsulamento',
    termo: 'Encapsulamento',
    simples: 'Cada camada da rede acrescenta seu cabeçalho aos dados ao enviar.',
    tecnico: 'No destino os cabeçalhos são removidos em ordem inversa (desencapsulamento).',
    aulas: ['redes.m01.a01'],
  },
  {
    id: 'tabela-de-rotas',
    termo: 'Tabela de rotas',
    simples: 'Lista que diz ao roteador para qual vizinho enviar cada destino.',
    tecnico: 'Vence a rota de maior prefixo; 0.0.0.0/0 é a rota padrão (gateway).',
    aulas: ['redes.m01.a03'],
  },
  {
    id: 'gateway',
    termo: 'Gateway',
    simples: 'Equipamento que leva o tráfego da rede local para outras redes.',
    tecnico: 'Normalmente o roteador, configurado como rota padrão do computador.',
    aulas: ['redes.m01.a03'],
  },
  {
    id: 'tcp',
    termo: 'TCP',
    simples: 'Protocolo de transporte confiável: confirma, reenvia e mantém a ordem.',
    tecnico: 'Abre a conexão com o handshake SYN, SYN-ACK, ACK.',
    aulas: ['redes.m01.a04'],
  },
  {
    id: 'udp',
    termo: 'UDP',
    simples: 'Protocolo de transporte rápido, sem confirmação nem reenvio.',
    tecnico: 'Usado em vídeo ao vivo, jogos e DNS, onde o atraso pesa mais que a perda.',
    aulas: ['redes.m01.a04'],
  },
  {
    id: 'porta-de-rede',
    termo: 'Porta (rede)',
    simples: 'Número que identifica o programa que recebe os dados na máquina.',
    tecnico: '16 bits (0 a 65535); exemplos: 80 HTTP, 443 HTTPS, 22 SSH, 53 DNS.',
    aulas: ['redes.m01.a04'],
  },
  {
    id: 'dhcp',
    termo: 'DHCP',
    simples: 'Serviço que entrega IP, gateway e DNS automaticamente.',
    tecnico:
      'Ciclo DORA: Discover, Offer, Request, Acknowledge; o IP é emprestado por um tempo (lease).',
    aulas: ['redes.m01.a05', 'redescorp.m02.a04'],
  },
  {
    id: 'nat',
    termo: 'NAT',
    simples: 'Troca o IP privado pelo público na saída da rede.',
    tecnico:
      'Mantém uma tabela de tradução (com portas) para devolver as respostas ao dispositivo certo.',
    aulas: ['redes.m01.a05', 'redescorp.m03.a03'],
  },
  {
    id: 'firewall',
    termo: 'Firewall',
    simples: 'Filtro que permite ou bloqueia tráfego conforme regras.',
    tecnico: 'Avalia regras em ordem (a primeira que casa vence); o ideal é negar por padrão.',
    aulas: ['redes.m01.a05', 'redescorp.m03.a03'],
  },
  {
    id: 'vpn',
    termo: 'VPN',
    simples: 'Túnel criptografado que estende uma rede privada pela internet.',
    tecnico:
      'O pacote original é criptografado e encapsulado em outro; protocolos: IPsec, OpenVPN, WireGuard.',
    aulas: ['redes.m02.a04', 'redescorp.m03.a04'],
  },
  {
    id: 'tls',
    termo: 'TLS',
    simples: 'Protocolo que protege o HTTP (HTTPS) com autenticação, sigilo e integridade.',
    tecnico:
      'Usa certificado para a identidade e chave pública para combinar uma chave de sessão simétrica.',
    aulas: ['redes.m02.a03'],
  },
  {
    id: 'certificado-digital',
    termo: 'Certificado digital',
    simples: 'Documento que prova a identidade de um servidor, assinado por uma CA.',
    tecnico: 'Forma uma cadeia de confiança até uma CA raiz instalada no sistema.',
    aulas: ['redes.m02.a03'],
  },
  {
    id: 'icmp-ping',
    termo: 'Ping (ICMP)',
    simples: 'Teste que envia um eco e mede se o destino responde e em quanto tempo.',
    tecnico: 'Mede latência e perda; firewalls podem bloquear o ICMP.',
    aulas: ['redes.m02.a01'],
  },
  {
    id: 'wpa3',
    termo: 'WPA3',
    simples: 'Padrão de segurança de Wi-Fi mais recente e forte.',
    tecnico: 'Usa a troca de chaves SAE, resistente a ataques de dicionário offline.',
    aulas: ['redes.m02.a02'],
  },
  {
    id: 'triade-cia',
    termo: 'Tríade CIA',
    simples: 'Os três pilares da segurança: confidencialidade, integridade e disponibilidade.',
    tecnico: 'Base para analisar ameaças, vulnerabilidades e riscos e escolher defesas.',
    aulas: ['ciberseguranca.m01.a01', 'governanca.m01.a02'],
  },
  {
    id: 'hash-senha',
    termo: 'Hash',
    simples: 'Impressão digital de mão única de um dado, como uma senha.',
    tecnico: 'Para senhas usam-se hashes lentos com sal (bcrypt, scrypt, Argon2).',
    aulas: ['ciberseguranca.m01.a02'],
  },
  {
    id: 'sal',
    termo: 'Sal (salt)',
    simples: 'Texto aleatório misturado à senha antes do hash, único por usuário.',
    tecnico: 'Faz senhas iguais gerarem hashes diferentes e inutiliza tabelas prontas.',
    aulas: ['ciberseguranca.m01.a02'],
  },
  {
    id: 'mfa',
    termo: 'MFA',
    simples: 'Autenticação com mais de um fator: algo que você sabe, tem ou é.',
    tecnico: 'Apps autenticadores e chaves FIDO2 são melhores que códigos por SMS.',
    aulas: ['ciberseguranca.m01.a02'],
  },
  {
    id: 'phishing',
    termo: 'Phishing',
    simples: 'Mensagem falsa que engana a vítima para obter dados ou acesso.',
    tecnico: 'Variações: spear phishing, smishing, vishing e BEC; confira o domínio real do link.',
    aulas: ['ciberseguranca.m01.a03'],
  },
  {
    id: 'injecao-sql',
    termo: 'Injeção de SQL',
    simples: 'Falha em que texto digitado vira parte do comando SQL.',
    tecnico: 'Evita-se com consultas parametrizadas e menor privilégio na conta do banco.',
    aulas: ['ciberseguranca.m01.a04'],
  },
  {
    id: 'backup-321',
    termo: 'Backup 3-2-1',
    simples: 'Regra de backup: 3 cópias, em 2 tipos de mídia, com 1 fora do local.',
    tecnico: 'Protege contra falhas e ransomware; a restauração precisa ser testada.',
    aulas: ['ciberseguranca.m01.a05', 'servcorp.m02.a04'],
  },
  {
    id: 'html',
    termo: 'HTML',
    simples: 'Linguagem que descreve a estrutura e o significado do conteúdo de uma página.',
    tecnico: 'Usa tags e atributos; o navegador a converte na árvore DOM.',
    aulas: ['web.m01.a01'],
  },
  {
    id: 'css',
    termo: 'CSS',
    simples: 'Linguagem que define a aparência da página: cores, tamanhos e posições.',
    tecnico:
      'Regras com seletor e declarações; a cascata resolve conflitos por especificidade e ordem.',
    aulas: ['web.m01.a02'],
  },
  {
    id: 'modelo-de-caixa',
    termo: 'Modelo de caixa',
    simples: 'Todo elemento é uma caixa: conteúdo, padding, borda e margem.',
    tecnico: 'Com box-sizing: border-box a largura inclui padding e borda.',
    aulas: ['web.m01.a02'],
  },
  {
    id: 'flexbox',
    termo: 'Flexbox',
    simples: 'Layout que organiza os filhos de um elemento em linha ou coluna.',
    tecnico: 'justify-content alinha no eixo principal; align-items, no cruzado.',
    aulas: ['web.m01.a03', 'web.m03.a01'],
  },
  {
    id: 'design-responsivo',
    termo: 'Design responsivo',
    simples: 'Página que se adapta a telas de qualquer tamanho.',
    tecnico:
      'Usa meta viewport, unidades relativas, Flexbox ou Grid e media queries (mobile first).',
    aulas: ['web.m01.a03'],
  },
  {
    id: 'acessibilidade-web',
    termo: 'Acessibilidade web',
    simples:
      'Projetar páginas utilizáveis por todos, inclusive por quem usa leitor de tela ou só o teclado.',
    tecnico: 'Guiada pela WCAG (POUR): perceptível, operável, compreensível e robusto.',
    aulas: ['web.m01.a04'],
  },
  {
    id: 'github-pages',
    termo: 'GitHub Pages',
    simples: 'Serviço gratuito que publica páginas estáticas direto de um repositório.',
    tecnico: 'Serve por HTTPS; cada push gera uma nova publicação.',
    aulas: ['web.m01.a05', 'github.m02.a04'],
  },
  {
    id: 'entidade-relacionamento',
    termo: 'Modelo entidade-relacionamento',
    simples:
      'Desenho que mostra o que o banco guarda (entidades) e como as coisas se ligam (relacionamentos).',
    tecnico:
      'Entidades viram tabelas, atributos viram colunas; cardinalidades 1:1, 1:N e N:N (esta exige tabela associativa).',
    aulas: ['bancos.m01.a01'],
  },
  {
    id: 'normalizacao',
    termo: 'Normalização',
    simples: 'Organizar as tabelas para não repetir informação.',
    tecnico:
      '1FN (valores atômicos), 2FN (sem dependência parcial da chave) e 3FN (sem dependência transitiva); reduz anomalias de inserção, atualização e exclusão.',
    aulas: ['bancos.m01.a02'],
  },
  {
    id: 'indice-bd',
    termo: 'Índice',
    simples: 'Estrutura ordenada que acelera buscas, como o índice de um livro.',
    tecnico:
      'Geralmente uma árvore B; troca espaço e escritas mais lentas por leituras rápidas; EXPLAIN mostra se é usado.',
    aulas: ['bancos.m01.a04'],
  },
  {
    id: 'transacao',
    termo: 'Transação',
    simples: 'Conjunto de comandos que acontece por inteiro ou não acontece.',
    tecnico: 'Delimitada por BEGIN e COMMIT ou ROLLBACK; segue as propriedades ACID.',
    aulas: ['bancos.m01.a05'],
  },
  {
    id: 'acid',
    termo: 'ACID',
    simples:
      'Quatro garantias de um banco confiável: atomicidade, consistência, isolamento e durabilidade.',
    tecnico: 'O isolamento tem níveis; a durabilidade vem do log de transações (WAL).',
    aulas: ['bancos.m01.a05'],
  },
  {
    id: 'classe-objeto',
    termo: 'Classe e objeto',
    simples: 'A classe é o molde; o objeto é uma peça criada a partir dele.',
    tecnico:
      'Instância criada com new; atributos ficam em cada instância e métodos definem o comportamento.',
    aulas: ['poo.m01.a01'],
  },
  {
    id: 'heranca',
    termo: 'Herança',
    simples: 'Uma classe receber e especializar o que outra já tem.',
    tecnico: 'extends, super e sobrescrita; relação "é um"; cuidado com acoplamento forte.',
    aulas: ['poo.m01.a03'],
  },
  {
    id: 'polimorfismo',
    termo: 'Polimorfismo',
    simples: 'Mesmo método em objetos diferentes, cada um respondendo do seu jeito.',
    tecnico:
      'Depende de um contrato (interface); em JavaScript, por duck typing; base do padrão Strategy.',
    aulas: ['poo.m01.a04'],
  },
  {
    id: 'composicao',
    termo: 'Composição',
    simples: 'Montar um objeto com outros objetos e delegar trabalho a eles.',
    tecnico:
      'Relação "tem um"; permite injeção de dependência; preferida à herança em muitos casos.',
    aulas: ['poo.m01.a05'],
  },
  {
    id: 'encapsulamento-poo',
    termo: 'Encapsulamento (POO)',
    simples: 'Esconder o estado interno e deixar só uma interface segura à mostra.',
    tecnico: 'Campos privados (#) e métodos que validam preservam as invariantes do objeto.',
    aulas: ['poo.m01.a02'],
  },
  {
    id: 'sprint-scrum',
    termo: 'Sprint',
    simples: 'Ciclo curto do Scrum que entrega algo utilizável.',
    tecnico:
      'Dura de 1 a 4 semanas; começa com planejamento e termina com revisão e retrospectiva.',
    aulas: ['engsoft.m01.a01'],
  },
  {
    id: 'git-versionamento',
    termo: 'Git',
    simples: 'Sistema que guarda a história do código e deixa várias pessoas trabalharem juntas.',
    tecnico:
      'Commits formam um grafo; branches são ponteiros; merge junta ramos; pull request organiza a revisão.',
    aulas: ['engsoft.m01.a02', 'github.m01.a01', 'github.m01.a02'],
  },
  {
    id: 'historia-de-usuario',
    termo: 'História de usuário',
    simples: 'Necessidade escrita como "Como, quero, para", com critérios de aceite.',
    tecnico: 'Boas histórias seguem o INVEST e são priorizadas por valor e esforço.',
    aulas: ['engsoft.m01.a04', 'integrador.m01.a02'],
  },
  {
    id: 'ci-cd',
    termo: 'CI/CD',
    simples: 'Esteira que testa e publica o código automaticamente.',
    tecnico:
      'CI compila e roda testes a cada push; CD entrega ou implanta; se uma etapa falha, a pipeline para.',
    aulas: ['engsoft.m01.a05', 'github.m02.a01'],
  },
  {
    id: 'sla-disponibilidade',
    termo: 'SLA',
    simples: 'Compromisso contratual de quanto tempo o serviço fica no ar.',
    tecnico: 'Mede-se em "noves"; o SLO é a meta interna e o SLA tem multa por descumprimento.',
    aulas: ['infra.m01.a01'],
  },
  {
    id: 'escala-horizontal',
    termo: 'Escala horizontal',
    simples: 'Aumentar a capacidade adicionando mais máquinas.',
    tecnico: 'Exige balanceador de carga e aplicações stateless; é a base do auto scaling.',
    aulas: ['infra.m01.a04'],
  },
  {
    id: 'rpo-rto',
    termo: 'RPO e RTO',
    simples: 'Quanto de dado posso perder e em quanto tempo preciso voltar.',
    tecnico: 'RPO = tempo desde o último backup; RTO = tempo máximo de recuperação.',
    aulas: ['infra.m01.a05', 'servcorp.m04.a05'],
  },
  {
    id: 'aprendizado-de-maquina',
    termo: 'Aprendizado de máquina',
    simples:
      'Fazer o computador descobrir as regras a partir de exemplos, em vez de escrevê-las à mão.',
    tecnico:
      'Pode ser supervisionado, não supervisionado ou por reforço; modelos têm parâmetros ajustados no treino.',
    aulas: ['ia.m01.a01'],
  },
  {
    id: 'knn',
    termo: 'k-NN',
    simples: 'Classifica um ponto novo pelo voto dos k exemplos mais próximos.',
    tecnico: 'Aprendizado preguiçoso baseado em distância; exige normalizar as variáveis.',
    aulas: ['ia.m01.a02'],
  },
  {
    id: 'overfitting',
    termo: 'Overfitting',
    simples: 'Quando o modelo decora o treino e vai mal em dados novos.',
    tecnico:
      'Detecta-se comparando o desempenho no treino e no teste; combate-se com mais dados, regularização e validação cruzada.',
    aulas: ['ia.m01.a03', 'ml-python.m01.a03'],
  },
  {
    id: 'rede-neural',
    termo: 'Rede neural',
    simples: 'Conjunto de neurônios artificiais em camadas que aprende ajustando pesos.',
    tecnico:
      'Cada neurônio faz soma ponderada e ativação; o treino usa descida do gradiente e retropropagação.',
    aulas: ['ia.m01.a04'],
  },
  {
    id: 'llm',
    termo: 'LLM',
    simples: 'Modelo de linguagem que gera texto prevendo o próximo token.',
    tecnico: 'Baseado em Transformers; pode alucinar, ter viés e sofrer injeção de prompt.',
    aulas: ['ia.m01.a05'],
  },
  {
    id: 'ux-experiencia',
    termo: 'UX',
    simples: 'Experiência completa de uma pessoa ao usar um produto.',
    tecnico: 'Inclui pesquisa, fluxo, texto e interface (UI); orientada por Design Thinking.',
    aulas: ['ux.m01.a01'],
  },
  {
    id: 'heuristicas-nielsen',
    termo: 'Heurísticas de Nielsen',
    simples: 'Dez regras práticas para avaliar a usabilidade de uma interface.',
    tecnico:
      'Incluem visibilidade do estado, prevenção de erros, consistência e controle do usuário.',
    aulas: ['ux.m01.a02'],
  },
  {
    id: 'contraste-wcag',
    termo: 'Contraste (WCAG)',
    simples: 'Diferença de luminosidade entre texto e fundo que garante a leitura.',
    tecnico: 'Razão de 1:1 a 21:1; AA pede 4,5:1 para texto normal e 3:1 para texto grande.',
    aulas: ['ux.m01.a03'],
  },
  {
    id: 'design-system',
    termo: 'Design system',
    simples: 'Conjunto de tokens, componentes e regras para manter a consistência.',
    tecnico: 'Variáveis de design viram CSS; documentação e governança são essenciais.',
    aulas: ['ux.m01.a04'],
  },
  {
    id: 'sus-usabilidade',
    termo: 'SUS',
    simples: 'Questionário de 10 itens que mede a usabilidade em uma nota de 0 a 100.',
    tecnico:
      'Itens ímpares somam (r − 1), pares somam (5 − r) e o total é multiplicado por 2,5; 68 é a média.',
    aulas: ['ux.m01.a05'],
  },
  {
    id: 'prompt',
    termo: 'Prompt',
    simples: 'O que você entrega ao modelo de IA: a instrução, o contexto e o formato esperado.',
    tecnico:
      'Entrada textual (instrução, contexto, exemplos e restrições) fornecida a um modelo de linguagem para condicionar a geração.',
    aulas: ['prompt.m01.a01', 'prompt.m01.a02'],
  },
  {
    id: 'token',
    termo: 'Token',
    simples: 'Pedaço de texto que o modelo lê e escreve; custo e limites são medidos em tokens.',
    tecnico:
      'Unidade de texto (palavra ou parte de palavra) usada pelo modelo; define o tamanho do contexto e a cobrança.',
    aulas: ['prompt.m01.a01', 'prompt.m03.a04', 'github.m02.a02', 'llm-rag.m01.a01'],
  },
  {
    id: 'janela-de-contexto',
    termo: 'Janela de contexto',
    simples:
      'Quanto texto o modelo consegue considerar de uma vez, somando o que você envia e o que ele responde.',
    tecnico:
      'Limite máximo de tokens (entrada mais saída) que o modelo processa em uma única interação.',
    aulas: ['prompt.m01.a01', 'prompt.m03.a04', 'llm-rag.m01.a01'],
  },
  {
    id: 'zero-shot',
    termo: 'Zero-shot',
    simples: 'Pedir algo ao modelo sem dar nenhum exemplo.',
    tecnico: 'Prompt que contém apenas a instrução, sem exemplos demonstrativos da tarefa.',
    aulas: ['prompt.m01.a04'],
  },
  {
    id: 'few-shot',
    termo: 'Few-shot',
    simples: 'Pedir algo ao modelo mostrando alguns exemplos do resultado esperado.',
    tecnico:
      'Técnica de aprendizado em contexto em que o prompt inclui poucos exemplos de entrada e saída.',
    aulas: ['prompt.m01.a04'],
  },
  {
    id: 'cadeia-de-pensamento',
    termo: 'Cadeia de pensamento',
    simples: 'Pedir ao modelo que mostre o raciocínio em etapas antes de dar a resposta final.',
    tecnico:
      'Técnica (chain of thought) em que o modelo gera etapas intermediárias de raciocínio, o que melhora a precisão em problemas de várias etapas.',
    aulas: ['prompt.m02.a01'],
  },
  {
    id: 'encadeamento-de-prompts',
    termo: 'Encadeamento de prompts',
    simples: 'Dividir uma tarefa em etapas, usando a saída de um prompt como entrada do próximo.',
    tecnico:
      'Padrão (prompt chaining) em que uma tarefa complexa é decomposta em chamadas sequenciais ao modelo, com validação entre as etapas.',
    aulas: ['prompt.m02.a02'],
  },
  {
    id: 'mensagem-de-sistema',
    termo: 'Mensagem de sistema',
    simples: 'Instruções fixas de uma conversa com o modelo: papel, tom, formato e limites.',
    tecnico:
      'Mensagem de papel system que define o comportamento geral do modelo, separada das mensagens do usuário.',
    aulas: ['prompt.m02.a03'],
  },
  {
    id: 'delimitadores',
    termo: 'Delimitadores',
    simples:
      'Marcas (como tags ou aspas) que separam as instruções do material que o modelo deve processar.',
    tecnico:
      'Marcadores estruturais usados para delimitar seções do prompt e reduzir ambiguidade e risco de injeção.',
    aulas: ['prompt.m02.a05'],
  },
  {
    id: 'saida-estruturada',
    termo: 'Saída estruturada',
    simples:
      'Resposta do modelo em um formato fixo, como JSON com campos definidos, pronta para um programa usar.',
    tecnico:
      'Geração restrita a um esquema (por exemplo, JSON Schema) que garante o formato, mas não a correção dos valores.',
    aulas: ['prompt.m01.a05', 'prompt.m03.a01'],
  },
  {
    id: 'rag',
    termo: 'RAG',
    simples:
      'Técnica que busca trechos de documentos e os coloca no prompt para o modelo responder com base neles.',
    tecnico:
      'Retrieval-Augmented Generation: recupera trechos relevantes de uma base (por similaridade de embeddings) e os injeta no prompt antes da geração.',
    aulas: ['prompt.m03.a02', 'llm-rag.m01.a04', 'llm-rag.m01.a05'],
  },
  {
    id: 'grounding',
    termo: 'Grounding',
    simples:
      'Fazer o modelo responder com base em uma fonte fornecida, e não só no que ele "lembra".',
    tecnico:
      'Ancoragem da resposta em material de referência, com citação do trecho usado e permissão para responder "não encontrei".',
    aulas: ['prompt.m03.a02', 'prompt.m04.a03', 'llm-rag.m01.a05'],
  },
  {
    id: 'chamada-de-ferramenta',
    termo: 'Chamada de ferramenta',
    simples: 'O modelo gera um pedido para executar uma função; quem executa é o seu código.',
    tecnico:
      'Function calling / tool use: o modelo emite uma chamada estruturada (nome e argumentos), a aplicação a executa e devolve o resultado.',
    aulas: ['prompt.m03.a03'],
  },
  {
    id: 'agente-de-ia',
    termo: 'Agente de IA',
    simples:
      'Sistema em que o modelo usa ferramentas em ciclos, decidindo os passos até concluir uma tarefa.',
    tecnico:
      'Laço de decisão em que um modelo planeja, chama ferramentas, observa resultados e repete, com limites de passos, tempo e privilégios.',
    aulas: ['prompt.m03.a03', 'prompt.m04.a02'],
  },
  {
    id: 'temperatura',
    termo: 'Temperatura',
    simples:
      'Parâmetro que controla o quanto as respostas variam: baixa é mais previsível, alta é mais criativa.',
    tecnico:
      'Fator que reescala as probabilidades antes da amostragem do próximo token; valores baixos concentram a escolha nos tokens mais prováveis.',
    aulas: ['prompt.m03.a04'],
  },
  {
    id: 'injecao-de-prompt',
    termo: 'Injeção de prompt',
    simples: 'Ataque em que um texto de entrada tenta mudar as instruções do modelo.',
    tecnico:
      'Ataque em que instruções maliciosas, diretas ou embutidas em conteúdo externo, sobrepõem as instruções originais do sistema.',
    aulas: ['prompt.m04.a02', 'llm-rag.m01.a05'],
  },
  {
    id: 'alucinacao',
    termo: 'Alucinação',
    simples: 'Resposta plausível e confiante, mas falsa ou inventada.',
    tecnico:
      'Geração de conteúdo não fundamentado nos dados ou na realidade, consequência de o modelo prever texto provável, e não necessariamente verdadeiro.',
    aulas: ['prompt.m04.a03', 'llm-rag.m01.a05'],
  },
  {
    id: 'llm-como-juiz',
    termo: 'Modelo como juiz',
    simples: 'Usar um modelo de IA para avaliar respostas de outro, com uma rubrica clara.',
    tecnico:
      'Técnica (LLM-as-judge) de avaliação automática por rubrica, que requer calibração com notas humanas por amostragem.',
    aulas: ['prompt.m04.a01'],
  },
  {
    id: 'teste-de-regressao',
    termo: 'Teste de regressão',
    simples: 'Rodar de novo os mesmos testes depois de uma mudança para ver se algo piorou.',
    tecnico:
      'Reexecução de uma suíte de casos após alterar o prompt, o modelo ou os parâmetros, para detectar degradações.',
    aulas: ['prompt.m04.a01', 'prompt.m04.a04'],
  },
  {
    id: 'assistente-de-ia',
    termo: 'Assistente de IA',
    simples:
      'Aplicativo de conversa, como Claude ou ChatGPT, que usa um modelo de linguagem para ajudar em tarefas.',
    tecnico:
      'Interface sobre um LLM, com ferramentas como busca, arquivos e projetos, e limites de uso conforme o plano.',
    aulas: ['ia.m02.a01'],
  },
  {
    id: 'modelo-de-raciocinio',
    termo: 'Modelo de raciocínio',
    simples: 'Modo que pensa em etapas antes de responder, útil em problemas difíceis.',
    tecnico:
      'Modelo ou modo que gasta tokens extras em etapas internas, com mais custo e latência.',
    aulas: ['ia.m02.a02'],
  },
  {
    id: 'data-de-corte',
    termo: 'Data de corte',
    simples: 'Limite do que o modelo aprendeu no treino; depois dela, ele não sabe.',
    tecnico:
      'Data a partir da qual os dados de treino não incluem informações; fatos posteriores exigem busca.',
    aulas: ['ia.m02.a02'],
  },
  {
    id: 'minimizacao-de-dados',
    termo: 'Minimização de dados',
    simples: 'Usar só os dados realmente necessários.',
    tecnico: 'Princípio da LGPD (necessidade): limitar o tratamento ao mínimo para a finalidade.',
    aulas: ['ia.m02.a03', 'ia.m04.a03'],
  },
  {
    id: 'estudo-ativo',
    termo: 'Estudo ativo',
    simples: 'Aprender tentando lembrar, em vez de só reler.',
    tecnico:
      'Prática de recuperação e feedback, com revisão espaçada, de boa evidência de aprendizado.',
    aulas: ['ia.m02.a04'],
  },
  {
    id: 'projeto-de-assistente',
    termo: 'Projeto (assistente)',
    simples: 'Espaço com conversas, arquivos e instruções de um assunto.',
    tecnico: 'Contexto persistente agrupado por tema, que entra no contexto de cada conversa.',
    aulas: ['ia.m02.a05', 'ia.m03.a05'],
  },
  {
    id: 'embedding',
    termo: 'Embedding',
    simples: 'Lista de números que representa o significado de um texto.',
    tecnico:
      'Vetor denso que coloca textos semelhantes próximos, base da busca semântica e do RAG.',
    aulas: ['ia.m04.a01', 'matematica.m01.a03', 'llm-rag.m01.a02'],
  },
  {
    id: 'atencao',
    termo: 'Atenção',
    simples: 'Mecanismo que pondera quais partes do contexto importam.',
    tecnico: 'Auto-atenção do transformer, que relaciona todos os tokens do contexto.',
    aulas: ['ia.m04.a01'],
  },
  {
    id: 'fine-tuning',
    termo: 'Fine-tuning',
    simples: 'Treino extra do modelo para um estilo ou tarefa.',
    tecnico:
      'Ajuste de pesos com exemplos rotulados; indicado para comportamento, não para fatos que mudam.',
    aulas: ['ia.m04.a02'],
  },
  {
    id: 'lgpd',
    termo: 'LGPD',
    simples: 'Lei brasileira que protege dados pessoais.',
    tecnico:
      'Lei Geral de Proteção de Dados (13.709/2018): finalidade, necessidade, base legal e direitos do titular.',
    aulas: ['ia.m04.a03', 'governanca.m01.a03', 'integrador.m01.a04'],
  },
  {
    id: 'vies-algoritmico',
    termo: 'Viés algorítmico',
    simples: 'Diferença injusta nos resultados de um modelo entre grupos.',
    tecnico:
      'Disparidade sistemática herdada de dados ou critérios; pode ser medida, por exemplo, pela razão entre taxas.',
    aulas: ['ia.m04.a04'],
  },
  {
    id: 'plano-de-adocao-de-ia',
    termo: 'Plano de adoção de IA',
    simples: 'Roteiro para começar a usar IA com segurança e resultado.',
    tecnico: 'Casos de uso priorizados, regras, piloto com métricas e escala após avaliação.',
    aulas: ['ia.m04.a05'],
  },
  {
    id: 'args-kwargs',
    termo: '*args e **kwargs',
    simples: 'Formas de a função aceitar argumentos extras.',
    tecnico: '*args agrupa posicionais extras em tupla e **kwargs, nomeados extras em dicionário.',
    aulas: ['python.m03.a01'],
  },
  {
    id: 'gerador',
    termo: 'Gerador',
    simples: 'Função que entrega valores um de cada vez.',
    tecnico: 'Função com yield que produz valores sob demanda e guarda o estado entre chamadas.',
    aulas: ['python.m03.a02'],
  },
  {
    id: 'compreensao-de-lista',
    termo: 'Compreensão de lista',
    simples: 'Criar uma lista em uma linha a partir de outra.',
    tecnico: 'Sintaxe [expr for x in iteravel if cond] que gera uma coleção.',
    aulas: ['python.m03.a02'],
  },
  {
    id: 'dataclass',
    termo: 'Dataclass',
    simples: 'Classe de dados com código gerado automaticamente.',
    tecnico: 'Decorador que gera __init__, __repr__ e __eq__ a partir de campos anotados.',
    aulas: ['python.m03.a04'],
  },
  {
    id: 'decorador',
    termo: 'Decorador',
    simples: 'Função que envolve outra para somar comportamento.',
    tecnico: 'Função de ordem superior aplicada com @, baseada em closures.',
    aulas: ['python.m04.a01'],
  },
  {
    id: 'gil',
    termo: 'GIL',
    simples: 'Trava que deixa uma thread por vez executar Python.',
    tecnico: 'Global Interpreter Lock do CPython; limita threads em tarefas de CPU.',
    aulas: ['python.m04.a03'],
  },
  {
    id: 'pytest',
    termo: 'pytest',
    simples: 'Ferramenta para escrever e rodar testes em Python.',
    tecnico: 'Framework de testes com assert, fixtures e parametrização.',
    aulas: ['python.m04.a02'],
  },
  {
    id: 'dataframe',
    termo: 'DataFrame',
    simples: 'Tabela de dados do pandas.',
    tecnico: 'Estrutura bidimensional rotulada do pandas, com operações vetorizadas.',
    aulas: ['python.m04.a04', 'python-dados.m01.a03'],
  },
  {
    id: 'fastapi',
    termo: 'FastAPI',
    simples: 'Framework para criar APIs rápidas em Python.',
    tecnico: 'Framework ASGI com validação via Pydantic e documentação automática em /docs.',
    aulas: ['python.m04.a04', 'fastapi-api.m01.a01'],
  },
  {
    id: 'especificidade',
    termo: 'Especificidade',
    simples: 'O peso de um seletor CSS que decide qual regra vence.',
    tecnico: 'Conta (ids, classes, tags); em empate vale a última regra.',
    aulas: ['web.m02.a01'],
  },
  {
    id: 'box-sizing',
    termo: 'box-sizing',
    simples: 'Define se padding e borda entram na largura.',
    tecnico: 'border-box inclui padding e borda em width e height.',
    aulas: ['web.m02.a02'],
  },
  {
    id: 'css-grid',
    termo: 'CSS Grid',
    simples: 'Layout em linhas e colunas.',
    tecnico: 'Modelo bidimensional com fr, repeat, minmax e áreas nomeadas.',
    aulas: ['web.m03.a02'],
  },
  {
    id: 'mobile-first',
    termo: 'Mobile-first',
    simples: 'Começar o CSS pelo celular e ampliar depois.',
    tecnico: 'Estilo base para telas pequenas e @media (min-width) para ampliar.',
    aulas: ['web.m03.a03'],
  },
  {
    id: 'variavel-css',
    termo: 'Variável CSS',
    simples: 'Valor reutilizável, como --cor.',
    tecnico: 'Custom property declarada com -- e lida com var().',
    aulas: ['web.m03.a04'],
  },
  {
    id: 'bem',
    termo: 'BEM',
    simples: 'Convenção de nomes para classes CSS.',
    tecnico: 'Bloco, elemento e modificador: bloco__elemento--modificador.',
    aulas: ['web.m04.a01'],
  },
  {
    id: 'container-query',
    termo: 'Container query',
    simples: 'Regra CSS pelo tamanho do contêiner.',
    tecnico: '@container responde à largura do contêiner de consulta, e não da janela.',
    aulas: ['web.m04.a03'],
  },
  {
    id: 'core-web-vitals',
    termo: 'Core Web Vitals',
    simples: 'Métricas de velocidade e estabilidade de uma página.',
    tecnico: 'LCP, CLS e INP medem carregamento, estabilidade visual e responsividade.',
    aulas: ['web.m04.a04'],
  },
  {
    id: 'jvm',
    termo: 'JVM',
    simples: 'Máquina que executa programas Java.',
    tecnico: 'A Java Virtual Machine carrega e executa bytecode, com JIT e coleta de lixo.',
    aulas: ['java.m01.a01'],
  },
  {
    id: 'bytecode',
    termo: 'Bytecode',
    simples: 'Código intermediário gerado pelo compilador Java.',
    tecnico: 'Instruções em .class independentes de plataforma, executadas pela JVM.',
    aulas: ['java.m01.a01'],
  },
  {
    id: 'interface-java',
    termo: 'Interface (Java)',
    simples: 'Contrato de métodos que uma classe se compromete a ter.',
    tecnico: 'Tipo que declara comportamento sem estado; uma classe pode implementar várias.',
    aulas: ['java.m02.a04'],
  },
  {
    id: 'record-java',
    termo: 'Record',
    simples: 'Classe de dados imutável escrita de forma curta.',
    tecnico: 'Declara campos finais, construtor, equals, hashCode e toString automaticamente.',
    aulas: ['java.m02.a05'],
  },
  {
    id: 'generics',
    termo: 'Generics',
    simples: 'Tipos parametrizados, como List<String>.',
    tecnico: 'Permitem classes e métodos genéricos com segurança de tipos em compilação.',
    aulas: ['java.m03.a03', 'csharp.m03.a03'],
  },
  {
    id: 'stream-java',
    termo: 'Stream',
    simples: 'Sequência de dados processada em etapas.',
    tecnico: 'API funcional com operações intermediárias (map, filter) e terminais (collect, sum).',
    aulas: ['java.m03.a04'],
  },
  {
    id: 'optional-java',
    termo: 'Optional',
    simples: 'Caixa que pode ou não conter um valor.',
    tecnico: 'Contêiner que evita null explícito, com métodos como map, orElse e ifPresent.',
    aulas: ['java.m03.a05'],
  },
  {
    id: 'maven',
    termo: 'Maven',
    simples: 'Ferramenta que gerencia build e dependências.',
    tecnico: 'Usa o pom.xml e um ciclo de vida (compile, test, package) com repositório central.',
    aulas: ['java.m04.a01'],
  },
  {
    id: 'junit',
    termo: 'JUnit',
    simples: 'Biblioteca de testes automatizados para Java.',
    tecnico: 'Framework com @Test e asserções para testes unitários.',
    aulas: ['java.m04.a01'],
  },
  {
    id: 'thread',
    termo: 'Thread',
    simples: 'Linha de execução dentro de um programa.',
    tecnico: 'Unidade de execução concorrente que compartilha o heap com outras threads.',
    aulas: ['java.m04.a02'],
  },
  {
    id: 'condicao-de-corrida',
    termo: 'Condição de corrida',
    simples: 'Erro causado pela ordem de acesso das threads.',
    tecnico:
      'Resultado dependente do escalonamento ao acessar estado compartilhado sem sincronização.',
    aulas: ['java.m04.a02'],
  },
  {
    id: 'garbage-collector',
    termo: 'Coletor de lixo',
    simples: 'Mecanismo que libera memória não usada.',
    tecnico: 'Libera objetos inalcançáveis no heap, com algoritmos como G1 e ZGC.',
    aulas: ['java.m04.a03'],
  },
  {
    id: 'spring-boot',
    termo: 'Spring Boot',
    simples: 'Framework que monta aplicações Java prontas para rodar.',
    tecnico: 'Configuração automática, servidor embutido e injeção de dependências para APIs.',
    aulas: ['java.m04.a04'],
  },
  {
    id: 'dotnet',
    termo: '.NET',
    simples: 'Plataforma que executa programas C#.',
    tecnico: 'Conjunto de runtime (CLR), bibliotecas e SDK multiplataforma para aplicações C#.',
    aulas: ['csharp.m01.a01'],
  },
  {
    id: 'nuget',
    termo: 'NuGet',
    simples: 'Gerenciador de pacotes do .NET.',
    tecnico: 'Repositório e ferramenta que resolvem e instalam dependências declaradas no .csproj.',
    aulas: ['csharp.m04.a01'],
  },
  {
    id: 'linq',
    termo: 'LINQ',
    simples: 'Consultas sobre coleções direto no código.',
    tecnico:
      'Operadores declarativos (Where, Select, GroupBy) com execução tardia sobre IEnumerable e IQueryable.',
    aulas: ['csharp.m03.a02'],
  },
  {
    id: 'async-await',
    termo: 'async e await',
    simples: 'Esperar sem travar o programa.',
    tecnico: 'Modelo baseado em Task que libera a thread durante operações de E/S.',
    aulas: ['csharp.m03.a04'],
  },
  {
    id: 'delegate',
    termo: 'Delegate',
    simples: 'Tipo que representa uma função.',
    tecnico:
      'Tipo de referência que aponta para métodos com uma assinatura, base de eventos e lambdas.',
    aulas: ['csharp.m03.a05'],
  },
  {
    id: 'record-csharp',
    termo: 'Record (C#)',
    simples: 'Tipo de dados imutável comparado pelo conteúdo.',
    tecnico: 'Tipo com igualdade por valor, ToString e expressões with geradas pelo compilador.',
    aulas: ['csharp.m02.a04'],
  },
  {
    id: 'ef-core',
    termo: 'Entity Framework Core',
    simples: 'Biblioteca que liga objetos C# ao banco.',
    tecnico: 'ORM que mapeia entidades para tabelas, traduz LINQ em SQL e gerencia migrações.',
    aulas: ['csharp.m04.a03'],
  },
  {
    id: 'injecao-de-dependencias',
    termo: 'Injeção de dependências',
    simples: 'Receber de fora o que a classe precisa.',
    tecnico:
      'Padrão em que um contêiner cria e injeta as dependências, com tempos de vida transient, scoped e singleton.',
    aulas: ['csharp.m04.a04'],
  },
  {
    id: 'asp-net-core',
    termo: 'ASP.NET Core',
    simples: 'Framework para sites e APIs em C#.',
    tecnico: 'Framework web com pipeline de middleware, Minimal APIs e controllers.',
    aulas: ['csharp.m04.a02'],
  },
  {
    id: 'ponteiro',
    termo: 'Ponteiro',
    simples: 'Variável que guarda o endereço de outro valor.',
    tecnico: 'Objeto que armazena um endereço de memória; nullptr indica ausência de alvo.',
    aulas: ['cpp.m02.a01'],
  },
  {
    id: 'raii',
    termo: 'RAII',
    simples: 'Recurso preso à vida de um objeto.',
    tecnico:
      'Idioma em que o construtor adquire e o destrutor libera o recurso, inclusive durante exceções.',
    aulas: ['cpp.m02.a03'],
  },
  {
    id: 'funcao-virtual',
    termo: 'Função virtual',
    simples: 'Método escolhido pelo tipo real do objeto.',
    tecnico: 'Método declarado com virtual, resolvido em execução por meio da vtable.',
    aulas: ['cpp.m02.a04'],
  },
  {
    id: 'template-cpp',
    termo: 'Template',
    simples: 'Modelo de código genérico em C++.',
    tecnico: 'Mecanismo de programação genérica instanciado em compilação para cada tipo usado.',
    aulas: ['cpp.m03.a01'],
  },
  {
    id: 'stl',
    termo: 'STL',
    simples: 'Biblioteca padrão de contêineres e algoritmos.',
    tecnico:
      'Conjunto de contêineres, iteradores e algoritmos genéricos da biblioteca padrão do C++.',
    aulas: ['cpp.m03.a02'],
  },
  {
    id: 'lambda-cpp',
    termo: 'Lambda (C++)',
    simples: 'Função anônima com captura.',
    tecnico: 'Objeto função gerado pelo compilador, com capturas por valor ou referência.',
    aulas: ['cpp.m03.a03'],
  },
  {
    id: 'ponteiro-inteligente',
    termo: 'Ponteiro inteligente',
    simples: 'Ponteiro que libera a memória sozinho.',
    tecnico: 'Classes como unique_ptr, shared_ptr e weak_ptr que aplicam RAII à posse de memória.',
    aulas: ['cpp.m03.a04'],
  },
  {
    id: 'semantica-de-movimento',
    termo: 'Semântica de movimento',
    simples: 'Transferir recursos em vez de copiar.',
    tecnico: 'Uso de referências rvalue e std::move para mover recursos de objetos temporários.',
    aulas: ['cpp.m03.a05'],
  },
  {
    id: 'cmake',
    termo: 'CMake',
    simples: 'Ferramenta que descreve o build do projeto.',
    tecnico: 'Sistema de build multiplataforma que gera arquivos para compiladores e ferramentas.',
    aulas: ['cpp.m04.a03'],
  },
  {
    id: 'sanitizer',
    termo: 'Sanitizer',
    simples: 'Ferramenta que acha bugs durante a execução.',
    tecnico:
      'Instrumentação do compilador (ASan, UBSan, TSan) que detecta erros de memória, UB e corridas.',
    aulas: ['cpp.m04.a04'],
  },
  {
    id: 'comportamento-indefinido',
    termo: 'Comportamento indefinido',
    simples: 'Situação em que o C++ não garante nenhum resultado.',
    tecnico:
      'Código que viola regras da linguagem, deixando o compilador livre para gerar qualquer comportamento.',
    aulas: ['cpp.m01.a02'],
  },
  {
    id: 'service-desk',
    termo: 'Service desk',
    simples: 'Central que recebe e resolve os pedidos de ajuda de TI.',
    tecnico:
      'Ponto único de contato (SPOC) que registra, classifica, resolve ou escala incidentes e requisições.',
    aulas: ['suporte.m01.a01'],
  },
  {
    id: 'sla',
    termo: 'SLA',
    simples: 'Prazo combinado para atender ou resolver um chamado.',
    tecnico: 'Acordo de nível de serviço que define metas de resposta e resolução.',
    aulas: ['suporte.m01.a01', 'governanca.m01.a05'],
  },
  {
    id: 'triagem',
    termo: 'Triagem',
    simples: 'Classificar o chamado e mandar para a fila certa.',
    tecnico: 'Classificação por tipo, categoria e prioridade (impacto x urgência) com roteamento.',
    aulas: ['suporte.m01.a02'],
  },
  {
    id: 'active-directory',
    termo: 'Active Directory',
    simples: 'Catálogo central de usuários, grupos e computadores.',
    tecnico:
      'Serviço de diretório da Microsoft para autenticação, autorização e políticas em domínio.',
    aulas: ['suporte.m02.a01'],
  },
  {
    id: 'ou-unidade-organizacional',
    termo: 'OU',
    simples: 'Pasta lógica que organiza objetos no AD.',
    tecnico: 'Unidade organizacional usada para delegação e aplicação de GPOs.',
    aulas: ['suporte.m02.a01'],
  },
  {
    id: 'gpo',
    termo: 'GPO',
    simples: 'Regra que chega sozinha a muitos computadores.',
    tecnico: 'Objeto de política de grupo aplicado a sites, domínio ou OUs (LSDOU).',
    aulas: ['suporte.m02.a03'],
  },
  {
    id: 'kerberos',
    termo: 'Kerberos',
    simples: 'Sistema de tickets que prova quem você é na rede.',
    tecnico:
      'Protocolo de autenticação do domínio baseado em tickets e sensível a diferença de horário.',
    aulas: ['suporte.m02.a02'],
  },
  {
    id: 'bitlocker',
    termo: 'BitLocker',
    simples: 'Cadeado do disco inteiro.',
    tecnico:
      'Criptografia de volume do Windows, normalmente apoiada pelo TPM, com chave de recuperação.',
    aulas: ['suporte.m02.a04'],
  },
  {
    id: 'tpm',
    termo: 'TPM',
    simples: 'Chip que guarda chaves com segurança.',
    tecnico: 'Módulo de plataforma confiável usado por BitLocker e inicialização segura.',
    aulas: ['suporte.m02.a04'],
  },
  {
    id: 'ca-raiz',
    termo: 'CA raiz',
    simples: 'Autoridade no topo da confiança dos certificados.',
    tecnico: 'Autoridade certificadora cujo certificado é a âncora da cadeia de confiança.',
    aulas: ['suporte.m02.a05'],
  },
  {
    id: 'click-to-run',
    termo: 'Click-to-Run',
    simples: 'Instalação do Office que se atualiza pela nuvem.',
    tecnico:
      'Tecnologia de instalação por streaming usada no Microsoft 365 Apps e no Office 2016+.',
    aulas: ['suporte.m03.a01'],
  },
  {
    id: 'exchange-online',
    termo: 'Exchange Online',
    simples: 'Caixa de e-mail na nuvem da Microsoft.',
    tecnico: 'Serviço de mensagens do Microsoft 365 com Autodiscover e autenticação moderna.',
    aulas: ['suporte.m03.a02'],
  },
  {
    id: 'smtp-imap-pop',
    termo: 'SMTP, IMAP e POP',
    simples: 'Protocolos que enviam e recebem e-mail.',
    tecnico: 'SMTP envia (587/465); IMAP (993) sincroniza; POP3 (995) baixa mensagens.',
    aulas: ['suporte.m03.a03'],
  },
  {
    id: 'mx-spf-dkim',
    termo: 'MX, SPF e DKIM',
    simples: 'Registros DNS que guiam e autenticam o e-mail.',
    tecnico: 'MX define o destino; SPF e DKIM autenticam o remetente, base do DMARC.',
    aulas: ['suporte.m03.a03'],
  },
  {
    id: 'citrix-vdi',
    termo: 'Citrix e VDI',
    simples: 'Desktop ou aplicativo que roda no servidor.',
    tecnico:
      'Virtualização de desktops e aplicativos com StoreFront, Delivery Controller, VDA e ICA/HDX.',
    aulas: ['suporte.m03.a04'],
  },
  {
    id: 'rdp',
    termo: 'RDP',
    simples: 'Acesso remoto ao Windows.',
    tecnico:
      'Remote Desktop Protocol, porta 3389, que não deve ser exposta diretamente à internet.',
    aulas: ['suporte.m03.a05'],
  },
  {
    id: 'spooler',
    termo: 'Spooler de impressão',
    simples: 'Fila que organiza os trabalhos de impressão.',
    tecnico: 'Serviço do Windows que gerencia trabalhos entre driver e impressora.',
    aulas: ['suporte.m04.a01'],
  },
  {
    id: 'engenharia-social',
    termo: 'Engenharia social',
    simples: 'Enganar pessoas para obter acesso.',
    tecnico: 'Manipulação psicológica para obter credenciais ou ações indevidas.',
    aulas: ['suporte.m04.a04'],
  },
  {
    id: 'fcr',
    termo: 'FCR',
    simples: 'Resolver no primeiro contato.',
    tecnico:
      'First Contact Resolution: percentual de chamados resolvidos sem reabertura ou escalonamento.',
    aulas: ['suporte.m04.a05'],
  },
  {
    id: 'par-trancado',
    termo: 'Par trançado',
    simples: 'Cabo de rede de fios trançados dos pontos de rede.',
    tecnico: 'Cabeamento UTP/STP (Cat5e/6/6a) com canal de até 100 m.',
    aulas: ['redescorp.m01.a01'],
  },
  {
    id: 'fibra-optica',
    termo: 'Fibra óptica',
    simples: 'Cabo que leva luz no lugar de eletricidade.',
    tecnico: 'Meio óptico monomodo (OS2) ou multimodo (OM3/OM4) com módulos SFP.',
    aulas: ['redescorp.m01.a02'],
  },
  {
    id: 'poe',
    termo: 'PoE',
    simples: 'Energia e dados no mesmo cabo de rede.',
    tecnico: 'Power over Ethernet (802.3af/at/bt) com orçamento de potência por switch.',
    aulas: ['redescorp.m01.a02'],
  },
  {
    id: 'stp',
    termo: 'STP',
    simples: 'Evita loops em redes com caminhos redundantes.',
    tecnico: 'Spanning Tree Protocol: bloqueia portas redundantes; RSTP/MSTP são variantes.',
    aulas: ['redescorp.m01.a03'],
  },
  {
    id: 'vlan',
    termo: 'VLAN',
    simples: 'Rede lógica dentro do mesmo switch.',
    tecnico: 'Segmentação de camada 2 com etiquetas 802.1Q em trunks.',
    aulas: ['redescorp.m02.a02'],
  },
  {
    id: 'cidr',
    termo: 'CIDR',
    simples: 'Forma de escrever a rede com um prefixo, como /24.',
    tecnico: 'Notação de prefixo para IPv4; hosts úteis = 2^(32−p) − 2.',
    aulas: ['redescorp.m02.a01'],
  },
  {
    id: 'ospf-bgp',
    termo: 'OSPF e BGP',
    simples: 'Protocolos que ensinam rotas aos roteadores.',
    tecnico: 'OSPF é interno; BGP é usado entre operadoras e redes grandes.',
    aulas: ['redescorp.m02.a03'],
  },
  {
    id: 'sd-wan',
    termo: 'SD-WAN',
    simples: 'Gestão inteligente de vários links entre filiais.',
    tecnico: 'WAN definida por software que escolhe o melhor caminho por aplicação.',
    aulas: ['redescorp.m02.a03'],
  },
  {
    id: 'wifi-6',
    termo: 'Wi-Fi 6',
    simples: 'Geração de Wi-Fi mais eficiente com muitos clientes.',
    tecnico: 'Padrão 802.11ax, com 6E estendendo para a banda de 6 GHz.',
    aulas: ['redescorp.m03.a01'],
  },
  {
    id: '802-1x',
    termo: '802.1X',
    simples: 'Autenticar antes de liberar a rede.',
    tecnico: 'Controle de acesso por porta/SSID com suplicante, autenticador e servidor RADIUS.',
    aulas: ['redescorp.m03.a02'],
  },
  {
    id: 'radius',
    termo: 'RADIUS',
    simples: 'Servidor que decide quem entra na rede.',
    tecnico: 'Protocolo AAA usado por 802.1X e VPN para autenticação centralizada.',
    aulas: ['redescorp.m03.a02'],
  },
  {
    id: 'nac',
    termo: 'NAC',
    simples: 'Controle de acesso que avalia identidade e postura.',
    tecnico: 'Network Access Control: aplica VLAN e política conforme conformidade.',
    aulas: ['redescorp.m03.a02'],
  },
  {
    id: 'dmz',
    termo: 'DMZ',
    simples: 'Zona isolada para serviços expostos à internet.',
    tecnico: 'Segmento de rede entre a internet e a rede interna.',
    aulas: ['redescorp.m03.a05'],
  },
  {
    id: 'zero-trust',
    termo: 'Zero Trust',
    simples: 'Nunca confiar só por estar dentro da rede.',
    tecnico: 'Modelo que verifica identidade, dispositivo e contexto a cada acesso.',
    aulas: ['redescorp.m03.a05'],
  },
  {
    id: 'snmp',
    termo: 'SNMP',
    simples: 'Protocolo para consultar equipamentos de rede.',
    tecnico: 'Simple Network Management Protocol: consultas e traps para monitoramento.',
    aulas: ['redescorp.m04.a03'],
  },
  {
    id: 'spof',
    termo: 'SPOF',
    simples: 'Ponto único que derruba tudo se falhar.',
    tecnico: 'Single point of failure eliminado com redundância.',
    aulas: ['redescorp.m04.a04'],
  },
  {
    id: 'runbook',
    termo: 'Runbook',
    simples: 'Passo a passo para tratar um incidente.',
    tecnico: 'Procedimento operacional documentado e testado para um tipo de incidente.',
    aulas: ['redescorp.m04.a05'],
  },
  {
    id: 'fsmo',
    termo: 'FSMO',
    simples: 'Funções únicas do AD que só um servidor exerce por vez.',
    tecnico:
      'Cinco funções de operações mestras do AD: schema, naming, PDC emulator, RID e infraestrutura.',
    aulas: ['servcorp.m01.a02'],
  },
  {
    id: 'replicacao-ad',
    termo: 'Replicação do AD',
    simples: 'Cópia das mudanças entre os controladores de domínio.',
    tecnico: 'Sincronização multimestre entre DCs dentro e entre sites.',
    aulas: ['servcorp.m01.a02'],
  },
  {
    id: 'dfs',
    termo: 'DFS',
    simples: 'Caminho único para pastas espalhadas em vários servidores.',
    tecnico: 'Distributed File System: namespaces e replicação de arquivos.',
    aulas: ['servcorp.m01.a04'],
  },
  {
    id: 'ntfs',
    termo: 'NTFS',
    simples: 'Sistema de arquivos do Windows com permissões.',
    tecnico:
      'Permissões e herança que, combinadas com o compartilhamento, definem o acesso efetivo.',
    aulas: ['servcorp.m01.a04'],
  },
  {
    id: 'snapshot',
    termo: 'Snapshot',
    simples: 'Foto do estado de uma VM em um momento.',
    tecnico: 'Ponto no tempo da VM que não substitui backup.',
    aulas: ['servcorp.m02.a01'],
  },
  {
    id: 'fslogix',
    termo: 'FSLogix',
    simples: 'Forma de guardar o perfil do usuário em ambientes virtuais.',
    tecnico: 'Container de perfil montado no logon em VDI.',
    aulas: ['servcorp.m02.a02'],
  },
  {
    id: 'iops',
    termo: 'IOPS',
    simples: 'Quantas operações de disco por segundo.',
    tecnico: 'Medida de desempenho de armazenamento junto com throughput e latência.',
    aulas: ['servcorp.m02.a03'],
  },
  {
    id: 'pki',
    termo: 'PKI',
    simples: 'Estrutura que emite e gerencia certificados.',
    tecnico: 'Infraestrutura de chaves públicas com CAs, templates, CRL e OCSP.',
    aulas: ['servcorp.m03.a01'],
  },
  {
    id: 'sso',
    termo: 'SSO',
    simples: 'Entrar uma vez e acessar vários sistemas.',
    tecnico: 'Single Sign-On por SAML, OIDC ou Kerberos.',
    aulas: ['servcorp.m03.a02'],
  },
  {
    id: 'laps',
    termo: 'LAPS',
    simples: 'Senha de administrador local diferente em cada máquina.',
    tecnico: 'Local Administrator Password Solution: senhas únicas e rotativas.',
    aulas: ['servcorp.m03.a03'],
  },
  {
    id: 'siem-edr',
    termo: 'SIEM e EDR',
    simples: 'Sistemas que enxergam e respondem a ataques.',
    tecnico: 'SIEM correlaciona logs; EDR detecta e responde no equipamento.',
    aulas: ['servcorp.m03.a04'],
  },
  {
    id: 'pam',
    termo: 'PAM',
    simples: 'Cofre e controle de contas poderosas.',
    tecnico: 'Privileged Access Management: acesso privilegiado just-in-time com registro.',
    aulas: ['servcorp.m03.a05'],
  },
  {
    id: 'rca',
    termo: 'RCA',
    simples: 'Descobrir a causa de verdade de um problema.',
    tecnico: 'Análise de causa raiz com 5 porquês e linha do tempo.',
    aulas: ['servcorp.m04.a02'],
  },
  {
    id: 'cmdb',
    termo: 'CMDB',
    simples: 'Mapa de tudo que a TI tem e de como se liga.',
    tecnico: 'Banco de itens de configuração e relacionamentos.',
    aulas: ['servcorp.m04.a03'],
  },
  {
    id: 'big-o',
    termo: 'Big-O (complexidade)',
    simples: 'Medida de como o número de passos de um algoritmo cresce quando os dados crescem.',
    tecnico:
      'Notação assintótica que limita superiormente o custo (tempo ou memória) em função do tamanho n da entrada, em geral no pior caso.',
    aulas: ['estruturas.m01.a01'],
  },
  {
    id: 'pilha-lifo',
    termo: 'Pilha (LIFO)',
    simples: 'Estrutura em que o último item a entrar é o primeiro a sair.',
    tecnico:
      'Tipo abstrato de dados com operações push, pop e peek, que segue a ordem last-in, first-out.',
    aulas: ['estruturas.m01.a02'],
  },
  {
    id: 'fila-fifo',
    termo: 'Fila (FIFO)',
    simples: 'Estrutura em que o primeiro item a entrar é o primeiro a sair.',
    tecnico:
      'Tipo abstrato de dados com operações enqueue e dequeue, que segue a ordem first-in, first-out.',
    aulas: ['estruturas.m01.a02'],
  },
  {
    id: 'lista-ligada',
    termo: 'Lista ligada',
    simples: 'Sequência de nós em que cada um aponta para o próximo.',
    tecnico:
      'Estrutura de nós com valor e referência ao próximo (e, na duplamente ligada, ao anterior); inserção nas pontas em O(1) e acesso por posição em O(n).',
    aulas: ['estruturas.m01.a03'],
  },
  {
    id: 'arvore-binaria-busca',
    termo: 'Árvore binária de busca',
    simples: 'Árvore em que os menores ficam à esquerda e os maiores à direita de cada nó.',
    tecnico:
      'Árvore binária com a invariante esquerda < nó < direita; busca e inserção em O(altura), O(log n) se equilibrada.',
    aulas: ['estruturas.m01.a04'],
  },
  {
    id: 'tabela-hash',
    termo: 'Tabela hash',
    simples: 'Estrutura que guarda pares chave-valor e acha o valor direto pela chave.',
    tecnico:
      'Estrutura que usa uma função de hash para mapear chaves a posições, com acesso médio O(1) e tratamento de colisões.',
    aulas: ['estruturas.m01.a05'],
  },
  {
    id: 'caso-de-uso',
    termo: 'Caso de uso',
    simples: 'Descrição de um objetivo que um ator atinge usando o sistema.',
    tecnico:
      'Especificação do comportamento do sistema do ponto de vista de um ator, com fluxo principal, fluxos alternativos e de exceção.',
    aulas: ['engsoft.m02.a01'],
  },
  {
    id: 'diagrama-classes',
    termo: 'Diagrama de classes',
    simples: 'Desenho das classes do sistema e de como elas se relacionam.',
    tecnico:
      'Diagrama estrutural da UML com classes, atributos, métodos e relações de associação, agregação, composição e herança.',
    aulas: ['engsoft.m02.a02'],
  },
  {
    id: 'arquitetura-camadas',
    termo: 'Arquitetura em camadas',
    simples: 'Divisão do sistema em apresentação, negócio e dados.',
    tecnico:
      'Padrão em que cada camada só depende da imediatamente inferior, isolando interface, regras e persistência.',
    aulas: ['engsoft.m02.a03'],
  },
  {
    id: 'estimativa-pert',
    termo: 'Estimativa PERT',
    simples: 'Estimativa que usa o prazo otimista, o provável e o pessimista.',
    tecnico:
      'Média ponderada (O + 4M + P) / 6 de três estimativas, que incorpora a incerteza da tarefa.',
    aulas: ['engsoft.m02.a05'],
  },
  {
    id: 'exposicao-risco',
    termo: 'Exposição ao risco',
    simples: 'Quanto um risco pesa: chance de acontecer vezes o estrago que causa.',
    tecnico: 'Produto da probabilidade pelo impacto, usado para priorizar o tratamento de riscos.',
    aulas: ['engsoft.m02.a05'],
  },
  {
    id: 'entidade-fraca',
    termo: 'Entidade fraca',
    simples: 'Entidade que só é identificada junto com outra, a entidade forte.',
    tecnico:
      'Entidade sem chave própria, identificada pela chave de uma entidade forte combinada com uma chave parcial.',
    aulas: ['bancos.m02.a01'],
  },
  {
    id: 'participacao-total',
    termo: 'Participação total e parcial',
    simples: 'Diz se todos os itens participam de um relacionamento ou só alguns.',
    tecnico:
      'Restrição estrutural do ER: total quando toda ocorrência participa (obrigatório) e parcial quando pode não participar.',
    aulas: ['bancos.m02.a01'],
  },
  {
    id: 'chave-candidata',
    termo: 'Chave candidata',
    simples: 'Conjunto mínimo de colunas que identifica cada linha.',
    tecnico:
      'Superchave mínima: nenhum atributo pode ser removido sem perder a unicidade; a chave primária é escolhida entre as candidatas.',
    aulas: ['bancos.m02.a02'],
  },
  {
    id: 'tabela-associativa',
    termo: 'Tabela associativa',
    simples: 'Tabela que liga duas entidades num relacionamento muitos para muitos.',
    tecnico:
      'Relação criada no mapeamento de N:M, com as chaves estrangeiras das duas entidades e os atributos do relacionamento.',
    aulas: ['bancos.m02.a03'],
  },
  {
    id: 'algebra-relacional',
    termo: 'Álgebra relacional',
    simples: 'Conjunto de operações matemáticas sobre tabelas que sustenta o SQL.',
    tecnico:
      'Linguagem formal de consulta com seleção, projeção, junção, união, interseção, diferença e produto cartesiano.',
    aulas: ['bancos.m02.a04'],
  },
  {
    id: 'nosql',
    termo: 'NoSQL',
    simples: 'Bancos de dados que não usam o modelo de tabelas fixas.',
    tecnico:
      'Família de bancos de chave-valor, documento, colunar e grafo, em geral com esquema flexível e escala horizontal.',
    aulas: ['bancos.m02.a05'],
  },
  {
    id: 'page-fault',
    termo: 'Page fault',
    simples: 'Acesso a uma página de memória que não está na RAM.',
    tecnico:
      'Exceção gerada quando a página referenciada não está num quadro, levando o sistema a carregá-la do disco.',
    aulas: ['so.m01.a03'],
  },
  {
    id: 'deadlock',
    termo: 'Deadlock (impasse)',
    simples: 'Processos esperando uns pelos outros para sempre.',
    tecnico:
      'Estado em que um conjunto de processos está bloqueado em espera circular por recursos, com as quatro condições de Coffman verdadeiras.',
    aulas: ['so.m01.a04'],
  },
  {
    id: 'inode',
    termo: 'Inode',
    simples: 'Estrutura que guarda os dados de controle de um arquivo no Linux.',
    tecnico:
      'Estrutura de metadados (dono, permissões, tamanho, ponteiros para blocos) de um arquivo em sistemas Unix; o nome fica no diretório.',
    aulas: ['so.m01.a05'],
  },
  {
    id: 'journaling',
    termo: 'Journaling',
    simples: 'Diário que protege o sistema de arquivos contra quedas.',
    tecnico:
      'Técnica que registra as operações num diário antes de aplicá-las, permitindo recuperar a consistência após falhas.',
    aulas: ['so.m01.a05'],
  },
  {
    id: 'memoria-virtual',
    termo: 'Memória virtual',
    simples: 'Técnica que dá a cada programa a ilusão de ter a memória só para si.',
    tecnico:
      'Mecanismo em que endereços virtuais são traduzidos em físicos por paginação, permitindo isolamento e uso de disco como extensão da RAM.',
    aulas: ['so.m01.a03'],
  },
  {
    id: 'tipografia-web',
    termo: 'Tipografia web',
    simples: 'Escolha e ajuste de fontes, tamanhos e espaçamentos do texto.',
    tecnico:
      'Conjunto de propriedades CSS (font-family, font-size, line-height, letter-spacing) que define legibilidade; tamanhos em rem respeitam a preferência do usuário.',
    aulas: ['web.m02.a03'],
  },
  {
    id: 'contexto-de-empilhamento',
    termo: 'Contexto de empilhamento (z-index)',
    simples: 'Regra que decide qual elemento fica por cima de qual.',
    tecnico:
      'Agrupamento criado por position com z-index, opacity, transform e outras propriedades; z-index só compete dentro do mesmo contexto.',
    aulas: ['web.m02.a04'],
  },
  {
    id: 'pseudo-classe',
    termo: 'Pseudo-classe',
    simples: 'Seletor que aplica estilo conforme o estado do elemento, como :hover.',
    tecnico:
      'Palavra-chave com dois pontos (:hover, :focus, :nth-child) que seleciona elementos por estado ou posição; pseudo-elementos (::before) criam partes virtuais.',
    aulas: ['web.m02.a05'],
  },
  {
    id: 'transicao-css',
    termo: 'Transição CSS',
    simples: 'Mudança suave entre dois estilos em vez de um salto.',
    tecnico:
      'Propriedade transition que interpola valores (duração, curva, atraso); animações com @keyframes cobrem sequências mais longas.',
    aulas: ['web.m03.a05'],
  },
  {
    id: 'movimento-reduzido',
    termo: 'Movimento reduzido',
    simples: 'Opção do usuário para diminuir animações na tela.',
    tecnico:
      'Preferência detectada por @media (prefers-reduced-motion: reduce), que deve desligar ou simplificar animações para evitar desconforto.',
    aulas: ['web.m04.a02'],
  },
  {
    id: 'landing-page',
    termo: 'Landing page',
    simples: 'Página única feita para apresentar algo e levar a uma ação.',
    tecnico:
      'Página com foco em conversão: título claro, benefícios, prova social e chamada para ação, responsiva e leve.',
    aulas: ['web.m04.a05'],
  },
  {
    id: 'desestruturacao',
    termo: 'Desestruturação',
    simples: 'Jeito curto de tirar valores de objetos e arrays para variáveis.',
    tecnico:
      'Sintaxe const { nome, idade } = pessoa e const [a, b] = lista, com valores padrão e renomeação; o operador spread copia sem mutar.',
    aulas: ['javascript.m02.a02'],
  },
  {
    id: 'try-catch',
    termo: 'try/catch',
    simples: 'Bloco que tenta executar algo e trata o erro se ele acontecer.',
    tecnico:
      'Estrutura de tratamento de exceções com try, catch, finally e throw; erros não tratados interrompem o programa.',
    aulas: ['javascript.m02.a04', 'java.m03.a01', 'csharp.m03.a01', 'python.m02.a04'],
  },
  {
    id: 'renderizacao-estado',
    termo: 'Renderização a partir do estado',
    simples: 'A tela é desenhada a partir de dados, não editada à mão.',
    tecnico:
      'Padrão em que uma função recebe o estado e gera a interface; ao mudar o estado, a tela é redesenhada.',
    aulas: ['javascript.m03.a02'],
  },
  {
    id: 'indentacao',
    termo: 'Indentação',
    simples: 'Recuo das linhas que define quais comandos pertencem a um bloco.',
    tecnico:
      'Em Python, a indentação é sintaxe: quatro espaços por nível delimitam blocos de if, laços e funções.',
    aulas: ['python.m01.a02'],
  },
  {
    id: 'lista-python',
    termo: 'Lista (Python)',
    simples: 'Sequência ordenada e alterável de valores.',
    tecnico:
      'Estrutura list com índices, fatiamento e métodos append, pop e sort; aceita tipos misturados.',
    aulas: ['python.m01.a03'],
  },
  {
    id: 'docstring',
    termo: 'Docstring',
    simples: 'Texto de documentação logo no início de uma função.',
    tecnico:
      'String entre aspas triplas que descreve o que a função faz, acessível por help() e ferramentas de documentação.',
    aulas: ['python.m01.a04'],
  },
  {
    id: 'metodo-de-string',
    termo: 'Método de string',
    simples: 'Função própria de texto, como maiúsculas ou substituir.',
    tecnico:
      'Métodos como upper, strip, split, replace e find; strings são imutáveis e cada método devolve um novo texto.',
    aulas: ['python.m02.a01'],
  },
  {
    id: 'arquivo-texto',
    termo: 'Arquivo de texto',
    simples: 'Dados guardados em disco que o programa lê e escreve.',
    tecnico:
      'Uso de open() com modos r, w e a, preferencialmente dentro de with, que fecha o arquivo sozinho.',
    aulas: ['python.m02.a03'],
  },
  {
    id: 'construtor',
    termo: 'Construtor',
    simples: 'Método que prepara um objeto no momento em que ele nasce.',
    tecnico:
      'Método especial (__init__ no Python, mesmo nome da classe em Java, C# e C++) que inicializa os atributos do objeto.',
    aulas: ['python.m03.a03', 'java.m02.a01', 'csharp.m02.a01', 'cpp.m02.a02'],
  },
  {
    id: 'regex',
    termo: 'Expressão regular',
    simples: 'Padrão que descreve formatos de texto para buscar e validar.',
    tecnico:
      'Sintaxe compacta (re no Python) com classes de caracteres, quantificadores e grupos para busca, validação e extração.',
    aulas: ['python.m03.a05'],
  },
  {
    id: 'automacao-script',
    termo: 'Automação com script',
    simples: 'Programa que faz sozinho uma tarefa repetitiva.',
    tecnico:
      'Script que lê entradas, aplica regras e produz saídas (arquivos, relatórios, chamadas de API), idealmente com logs e tratamento de erros.',
    aulas: ['python.m04.a05', 'ia.m03.a04'],
  },
  {
    id: 'scanner-java',
    termo: 'Scanner',
    simples: 'Classe do Java para ler o que o usuário digita.',
    tecnico:
      'Classe java.util.Scanner, com métodos nextInt, nextLine e similares; precisa ser fechada ou usada em try-with-resources.',
    aulas: ['java.m01.a02'],
  },
  {
    id: 'switch',
    termo: 'switch',
    simples: 'Estrutura que escolhe um caminho entre vários valores possíveis.',
    tecnico:
      'Comando que compara uma expressão com vários casos; usa break (ou setas nas versões novas) para não cair no caso seguinte.',
    aulas: ['java.m01.a03', 'csharp.m01.a03', 'cpp.m01.a03'],
  },
  {
    id: 'indice-fora-limites',
    termo: 'Índice fora dos limites',
    simples: 'Erro ao acessar uma posição que não existe no array.',
    tecnico:
      'Acesso com índice menor que zero ou maior ou igual ao tamanho, que gera exceção em Java e C# e comportamento indefinido em C++.',
    aulas: ['java.m01.a04', 'cpp.m01.a04'],
  },
  {
    id: 'sobrecarga-de-metodo',
    termo: 'Sobrecarga de método',
    simples: 'Vários métodos com o mesmo nome e parâmetros diferentes.',
    tecnico:
      'Overload: o compilador escolhe a versão pelos tipos e pela quantidade de argumentos; o tipo de retorno não distingue.',
    aulas: ['java.m01.a05', 'csharp.m01.a05'],
  },
  {
    id: 'static-java',
    termo: 'static',
    simples: 'Membro que pertence à classe, não a cada objeto.',
    tecnico:
      'Campo ou método compartilhado por todas as instâncias, acessado pelo nome da classe; não usa this.',
    aulas: ['java.m02.a02', 'csharp.m02.a05'],
  },
  {
    id: 'sobrescrita',
    termo: 'Sobrescrita (override)',
    simples: 'A classe filha reescreve um método herdado.',
    tecnico:
      'Redefinição de um método da classe pai com a mesma assinatura, base do polimorfismo (@Override em Java, override em C#).',
    aulas: ['java.m02.a03', 'csharp.m02.a02'],
  },
  {
    id: 'try-with-resources',
    termo: 'try-with-resources',
    simples: 'Forma do Java de fechar recursos automaticamente.',
    tecnico: 'Sintaxe try (Recurso r = ...) que chama close() ao sair do bloco, mesmo com exceção.',
    aulas: ['java.m03.a01'],
  },
  {
    id: 'colecoes-java',
    termo: 'Coleções (List, Set, Map)',
    simples: 'Estruturas prontas para guardar vários elementos.',
    tecnico:
      'Interfaces do Java Collections Framework: List mantém ordem e repetidos, Set não repete e Map associa chave a valor.',
    aulas: ['java.m03.a02'],
  },
  {
    id: 'endpoint',
    termo: 'Endpoint',
    simples: 'Endereço de uma API que executa uma operação.',
    tecnico:
      'Combinação de método HTTP e caminho (GET /chamados/1) que expõe um recurso do servidor.',
    aulas: ['java.m04.a05', 'csharp.m04.a05', 'fastapi-api.m01.a01'],
  },
  {
    id: 'var-csharp',
    termo: 'var (tipo inferido)',
    simples: 'Deixa o compilador descobrir o tipo da variável.',
    tecnico:
      'Palavra var com tipagem estática: o tipo é inferido na compilação a partir do valor inicial.',
    aulas: ['csharp.m01.a02'],
  },
  {
    id: 'operador-ternario',
    termo: 'Operador ternário',
    simples: 'Escolhe entre dois valores numa só linha.',
    tecnico:
      'Expressão condicao ? valorSe : valorSenao, que devolve um valor e substitui if-else simples.',
    aulas: ['csharp.m01.a03', 'java.m01.a03'],
  },
  {
    id: 'list-csharp',
    termo: 'List<T>',
    simples: 'Lista que cresce e guarda elementos de um tipo.',
    tecnico:
      'Coleção genérica do .NET, com Add, Remove, Count e acesso por índice, mais flexível que um array.',
    aulas: ['csharp.m01.a04'],
  },
  {
    id: 'ref-out',
    termo: 'Parâmetros ref e out',
    simples: 'Passam uma variável por referência em vez de copiar.',
    tecnico:
      'ref exige valor inicial e permite alterar a variável original; out obriga o método a atribuir o valor antes de retornar.',
    aulas: ['csharp.m01.a05'],
  },
  {
    id: 'propriedade',
    termo: 'Propriedade (get/set)',
    simples: 'Campo com acesso controlado por leitura e escrita.',
    tecnico:
      'Membro com acessadores get e set, que permite validar valores e manter o campo privado.',
    aulas: ['csharp.m02.a01'],
  },
  {
    id: 'classe-abstrata',
    termo: 'Classe abstrata',
    simples: 'Classe que serve de modelo e não pode ser instanciada.',
    tecnico:
      'Classe com membros abstratos que as filhas devem implementar; difere da interface por poder ter estado e código.',
    aulas: ['csharp.m02.a03', 'java.m02.a04'],
  },
  {
    id: 'namespace',
    termo: 'Namespace',
    simples: 'Agrupador de nomes para organizar e evitar conflitos.',
    tecnico:
      'Espaço de nomes (namespace em C#, package em Java) que organiza tipos e evita colisão de nomes.',
    aulas: ['csharp.m02.a05'],
  },
  {
    id: 'excecao-personalizada',
    termo: 'Exceção personalizada',
    simples: 'Tipo de erro criado para o seu domínio.',
    tecnico:
      'Classe que herda de Exception com mensagem e dados próprios, usada para sinalizar erros de regra de negócio.',
    aulas: ['csharp.m03.a01', 'java.m03.a01'],
  },
  {
    id: 'crud',
    termo: 'CRUD',
    simples: 'As quatro operações básicas sobre dados: criar, ler, atualizar e apagar.',
    tecnico:
      'Create, Read, Update, Delete, que mapeiam para POST, GET, PUT ou PATCH e DELETE em APIs REST e para INSERT, SELECT, UPDATE e DELETE em SQL.',
    aulas: ['csharp.m04.a05', 'cpp.m04.a05', 'java.m04.a05'],
  },
  {
    id: 'compilacao',
    termo: 'Compilação',
    simples: 'Tradução do código-fonte para um programa executável.',
    tecnico:
      'Etapas de pré-processamento, compilação, montagem e ligação (linking) que geram o binário a partir do código C++.',
    aulas: ['cpp.m01.a01'],
  },
  {
    id: 'vector-cpp',
    termo: 'std::vector',
    simples: 'Array dinâmico da biblioteca padrão do C++.',
    tecnico:
      'Contêiner contíguo que cresce automaticamente, com push_back, size e acesso por índice; gerencia a própria memória.',
    aulas: ['cpp.m01.a04'],
  },
  {
    id: 'referencia-cpp',
    termo: 'Referência (C++)',
    simples: 'Outro nome para uma variável que já existe.',
    tecnico:
      'Alias declarado com &, que não pode ser nulo nem reatribuído; evita cópias ao passar argumentos.',
    aulas: ['cpp.m01.a05'],
  },
  {
    id: 'destrutor',
    termo: 'Destrutor',
    simples: 'Código que roda quando o objeto deixa de existir.',
    tecnico:
      'Método ~Classe() chamado ao sair do escopo ou com delete, usado para liberar recursos (base do RAII).',
    aulas: ['cpp.m02.a02'],
  },
  {
    id: 'sobrecarga-de-operador',
    termo: 'Sobrecarga de operador',
    simples: 'Dar um significado a +, == ou << para a sua classe.',
    tecnico:
      'Definição de operator+ e similares, que permite que tipos de valor se comportem como os tipos nativos.',
    aulas: ['cpp.m02.a05'],
  },
  {
    id: 'mutex',
    termo: 'Mutex',
    simples: 'Trava que deixa só uma thread entrar por vez.',
    tecnico:
      'Objeto de exclusão mútua (std::mutex) usado com lock_guard para proteger regiões críticas.',
    aulas: ['cpp.m04.a02', 'so.m01.a04', 'python.m04.a03'],
  },
  {
    id: 'diagnostico-sintoma-causa',
    termo: 'Diagnóstico: do sintoma à causa',
    simples: 'Método de ir do que o usuário vê até o que realmente quebrou.',
    tecnico:
      'Ciclo de coletar o sintoma, formular hipóteses, testar uma variável por vez e confirmar a causa antes de aplicar a correção.',
    aulas: ['suporte.m01.a03', 'redescorp.m01.a05'],
  },
  {
    id: 'base-de-conhecimento',
    termo: 'Base de conhecimento',
    simples: 'Biblioteca de soluções que o time consulta e atualiza.',
    tecnico:
      'Conjunto de artigos curtos e pesquisáveis com sintoma, causa e solução, que reduz tempo de atendimento e reincidência.',
    aulas: ['suporte.m01.a04'],
  },
  {
    id: 'visualizador-de-eventos',
    termo: 'Visualizador de Eventos',
    simples: 'Ferramenta do Windows que mostra os registros do sistema.',
    tecnico:
      'Event Viewer: logs de Aplicativo, Sistema e Segurança, com níveis de erro, aviso e informação e IDs de evento.',
    aulas: ['suporte.m01.a05'],
  },
  {
    id: 'gerenciador-de-tarefas',
    termo: 'Gerenciador de Tarefas',
    simples: 'Tela do Windows que mostra o que está usando CPU, memória e disco.',
    tecnico:
      'Ferramenta que lista processos, desempenho e inicialização e permite encerrar processos travados.',
    aulas: ['suporte.m04.a02', 'so.m01.a01'],
  },
  {
    id: 'diagnostico-em-camadas',
    termo: 'Diagnóstico em camadas',
    simples: 'Testar a conexão de baixo para cima: cabo, IP, DNS, serviço.',
    tecnico:
      'Roteiro que verifica a camada física, o endereço IP, o gateway, a resolução de nomes e a aplicação, nessa ordem.',
    aulas: ['suporte.m04.a03', 'redescorp.m04.a01'],
  },
  {
    id: 'crc-erros',
    termo: 'Erros de CRC na porta',
    simples: 'Contagem de quadros corrompidos que chegam a uma porta.',
    tecnico:
      'Contadores de CRC, colisões e descartes numa interface de switch, que indicam cabo, conector ou duplex com problema.',
    aulas: ['redescorp.m01.a04'],
  },
  {
    id: 'modelo-osi',
    termo: 'Modelo OSI',
    simples: 'Divisão da comunicação em sete camadas para organizar o diagnóstico.',
    tecnico:
      'Referência de sete camadas (física, enlace, rede, transporte, sessão, apresentação, aplicação) usada para localizar onde a falha acontece.',
    aulas: ['redescorp.m04.a01', 'redes.m01.a01'],
  },
  {
    id: 'test-netconnection',
    termo: 'Test-NetConnection',
    simples: 'Comando do PowerShell que testa se uma porta responde.',
    tecnico:
      'Cmdlet que combina ping, teste de porta TCP e rota (traceroute), útil para separar problema de rede de problema de serviço.',
    aulas: ['redescorp.m04.a02'],
  },
  {
    id: 'windows-server',
    termo: 'Windows Server',
    simples: 'Sistema operacional da Microsoft para servidores.',
    tecnico:
      'Edição de servidor do Windows, com funções (roles) como AD DS, DNS, DHCP, arquivos e Hyper-V, administrada pelo Gerenciador do Servidor e PowerShell.',
    aulas: ['servcorp.m01.a01'],
  },
  {
    id: 'lsdou',
    termo: 'Precedência de GPO (LSDOU)',
    simples: 'Ordem em que as políticas de grupo são aplicadas.',
    tecnico:
      'Ordem local, site, domínio e OU; a última aplicada vence em conflito, salvo política Enforced ou bloqueio de herança.',
    aulas: ['servcorp.m01.a03'],
  },
  {
    id: 'powershell',
    termo: 'PowerShell',
    simples: 'Terminal da Microsoft que trabalha com objetos.',
    tecnico:
      'Shell e linguagem de script em que comandos (cmdlets) passam objetos pelo pipeline, usada para automatizar a administração do Windows.',
    aulas: ['servcorp.m01.a05'],
  },
  {
    id: 'comandos-linux',
    termo: 'Comandos essenciais do Linux',
    simples: 'Os comandos básicos para navegar e diagnosticar um servidor Linux.',
    tecnico:
      'ls, cd, cat, grep, ps, top, df, systemctl e journalctl, combinados com pipes e redirecionamento.',
    aulas: ['servcorp.m02.a05', 'infra.m01.a02'],
  },
  {
    id: 'capacidade-servidor',
    termo: 'Monitoramento de capacidade',
    simples: 'Acompanhar o uso de recursos para agir antes de faltar.',
    tecnico:
      'Medição de CPU, memória, disco e rede ao longo do tempo, com tendência e limites de alerta para planejar crescimento.',
    aulas: ['servcorp.m04.a01'],
  },
  {
    id: 'resposta-a-incidentes',
    termo: 'Resposta a incidentes',
    simples: 'Passos para conter, investigar e se recuperar de um ataque.',
    tecnico:
      'Ciclo de preparação, detecção, contenção, erradicação, recuperação e lições aprendidas, com papéis e registro definidos.',
    aulas: ['servcorp.m04.a04', 'servcorp.m04.a05'],
  },
  {
    id: 'systemd',
    termo: 'systemd e logs',
    simples: 'Gerenciador de serviços do Linux e seus registros.',
    tecnico:
      'Sistema que inicia e supervisiona serviços (systemctl) e centraliza logs consultados com journalctl.',
    aulas: ['infra.m01.a02'],
  },
  {
    id: 'revisao-humana',
    termo: 'Revisão humana',
    simples: 'Conferir o que a IA produziu antes de usar.',
    tecnico:
      'Etapa obrigatória de checagem de fatos, tom e riscos, porque a IA pode errar com segurança aparente.',
    aulas: ['ia.m03.a01', 'ia.m03.a02'],
  },
  {
    id: 'codigo-gerado-por-ia',
    termo: 'Código gerado por IA',
    simples: 'Código sugerido por um assistente que precisa ser revisado.',
    tecnico:
      'Trechos produzidos por modelos que devem passar por leitura, testes e revisão de segurança antes de entrar no projeto.',
    aulas: ['ia.m03.a03', 'prompt.m03.a05'],
  },
  {
    id: 'especificidade-prompt',
    termo: 'Especificidade do prompt',
    simples: 'Quanto o prompt diz de forma precisa o que se quer.',
    tecnico:
      'Qualidade de indicar tarefa, contexto, formato, tamanho e critérios de sucesso, reduzindo ambiguidade.',
    aulas: ['prompt.m01.a03'],
  },
  {
    id: 'iteracao-de-prompt',
    termo: 'Iteração de prompt',
    simples: 'Melhorar o prompt em rodadas, a partir do resultado.',
    tecnico: 'Ciclo de testar, observar falhas, ajustar uma coisa por vez e comparar versões.',
    aulas: ['prompt.m02.a04'],
  },
  {
    id: 'playbook-de-prompts',
    termo: 'Playbook de prompts',
    simples: 'Coleção organizada de prompts testados para reutilizar.',
    tecnico:
      'Documento com prompts, quando usar, entradas esperadas, exemplos de saída e avaliação.',
    aulas: ['prompt.m04.a05'],
  },
  {
    id: 'media',
    termo: 'Média',
    simples: 'Soma dos valores dividida pela quantidade deles.',
    tecnico: 'Medida de tendência central, sensível a valores extremos.',
    aulas: ['matematica.m01.a01', 'analise-dados.m01.a03'],
  },
  {
    id: 'mediana',
    termo: 'Mediana',
    simples: 'O valor do meio de uma lista ordenada.',
    tecnico: 'Medida de tendência central robusta a outliers; o percentil 50.',
    aulas: ['matematica.m01.a01', 'analise-dados.m01.a03'],
  },
  {
    id: 'desvio-padrao',
    termo: 'Desvio padrão',
    simples: 'Quanto os valores costumam se afastar da média.',
    tecnico:
      'Raiz quadrada da variância, que é a média dos quadrados das diferenças em relação à média.',
    aulas: ['matematica.m01.a01'],
  },
  {
    id: 'outlier',
    termo: 'Outlier',
    simples: 'Um valor muito afastado do resto.',
    tecnico: 'Observação atípica que pode ser erro de medição ou evento raro relevante.',
    aulas: ['matematica.m01.a01', 'analise-dados.m01.a03'],
  },
  {
    id: 'probabilidade',
    termo: 'Probabilidade',
    simples: 'Número de 0 a 1 que diz o quão provável é algo.',
    tecnico: 'Medida de incerteza; em casos equiprováveis, favoráveis dividido por possíveis.',
    aulas: ['matematica.m01.a02'],
  },
  {
    id: 'teorema-de-bayes',
    termo: 'Teorema de Bayes',
    simples: 'Regra para atualizar uma crença quando chega uma evidência nova.',
    tecnico: 'P(A|B) = P(B|A)·P(A)/P(B); combina a probabilidade a priori com a verossimilhança.',
    aulas: ['matematica.m01.a02'],
  },
  {
    id: 'produto-escalar',
    termo: 'Produto escalar',
    simples: 'Multiplicar dois vetores posição por posição e somar.',
    tecnico: 'Soma dos produtos das coordenadas correspondentes; mede o alinhamento entre vetores.',
    aulas: ['matematica.m01.a03'],
  },
  {
    id: 'similaridade-cosseno',
    termo: 'Similaridade do cosseno',
    simples: 'Mede o quanto dois vetores apontam para o mesmo lado.',
    tecnico: 'Produto escalar dividido pelo produto das normas; varia de −1 a 1.',
    aulas: ['matematica.m01.a03', 'llm-rag.m01.a02'],
  },
  {
    id: 'matriz',
    termo: 'Matriz',
    simples: 'Tabela de números em linhas e colunas.',
    tecnico: 'Arranjo bidimensional; representa dados e transformações lineares.',
    aulas: ['matematica.m01.a04'],
  },
  {
    id: 'derivada',
    termo: 'Derivada',
    simples: 'A inclinação de uma função num ponto.',
    tecnico: 'Taxa de variação instantânea de uma função em relação a sua variável.',
    aulas: ['matematica.m01.a05'],
  },
  {
    id: 'gradiente-descendente',
    termo: 'Gradiente descendente',
    simples: 'Método que desce a ladeira do erro em passos pequenos.',
    tecnico:
      'Algoritmo iterativo que atualiza parâmetros no sentido oposto ao gradiente da função de perda.',
    aulas: ['matematica.m01.a05', 'ml-python.m01.a02'],
  },
  {
    id: 'taxa-de-aprendizagem',
    termo: 'Taxa de aprendizagem',
    simples: 'O tamanho do passo ao treinar um modelo.',
    tecnico: 'Hiperparâmetro que escala a atualização dos pesos a cada iteração.',
    aulas: ['matematica.m01.a05', 'ml-python.m01.a02'],
  },
  {
    id: 'itil',
    termo: 'ITIL',
    simples: 'Boas práticas para gerir serviços de TI.',
    tecnico:
      'Conjunto de práticas de gestão de serviços de TI voltado à entrega de valor; o ITIL 4 usa um sistema de valor de serviço.',
    aulas: ['governanca.m01.a01'],
  },
  {
    id: 'incidente-ti',
    termo: 'Incidente (gestão de serviços)',
    simples: 'Algo parou ou piorou e precisa voltar o mais rápido possível.',
    tecnico:
      'Interrupção não planejada ou redução de qualidade de um serviço; a meta é restabelecer a operação.',
    aulas: ['governanca.m01.a01'],
  },
  {
    id: 'problema-ti',
    termo: 'Problema (gestão de serviços)',
    simples: 'A causa raiz de incidentes que se repetem.',
    tecnico:
      'Causa de um ou mais incidentes; trata-se para eliminar a origem e evitar recorrência.',
    aulas: ['governanca.m01.a01'],
  },
  {
    id: 'gestao-de-mudancas',
    termo: 'Gestão de mudanças',
    simples: 'Controle de alterações planejadas no ambiente de TI.',
    tecnico: 'Prática que avalia risco, autoriza e coordena mudanças, com plano de retorno.',
    aulas: ['governanca.m01.a01'],
  },
  {
    id: 'governanca-de-ti',
    termo: 'Governança de TI',
    simples: 'A direção que define objetivos e cobra resultados da TI.',
    tecnico:
      'Conjunto de estruturas e processos que alinham a TI à estratégia do negócio e monitoram desempenho e riscos.',
    aulas: ['governanca.m01.a02'],
  },
  {
    id: 'cobit',
    termo: 'COBIT',
    simples: 'Modelo que liga os objetivos do negócio aos da TI.',
    tecnico: 'Framework de governança e gestão de TI com objetivos, processos e indicadores.',
    aulas: ['governanca.m01.a02'],
  },
  {
    id: 'iso-27001',
    termo: 'ISO 27001',
    simples: 'Norma internacional de gestão de segurança da informação.',
    tecnico:
      'Norma de requisitos para um SGSI, certificável por auditoria; os controles são detalhados na ISO 27002.',
    aulas: ['governanca.m01.a02'],
  },
  {
    id: 'sgsi',
    termo: 'SGSI',
    simples: 'Sistema de gestão de segurança da informação.',
    tecnico:
      'Conjunto de políticas, processos e controles, com melhoria contínua, para proteger a informação.',
    aulas: ['governanca.m01.a02'],
  },
  {
    id: 'pdca',
    termo: 'PDCA',
    simples: 'Ciclo de melhoria: planejar, fazer, verificar e agir.',
    tecnico: 'Método iterativo de melhoria contínua (Plan, Do, Check, Act).',
    aulas: ['governanca.m01.a02'],
  },
  {
    id: 'dado-pessoal',
    termo: 'Dado pessoal',
    simples: 'Informação que identifica ou pode identificar uma pessoa.',
    tecnico:
      'Informação relacionada a pessoa natural identificada ou identificável, conforme a LGPD.',
    aulas: ['governanca.m01.a03'],
  },
  {
    id: 'titular-de-dados',
    termo: 'Titular de dados',
    simples: 'A pessoa a quem os dados se referem.',
    tecnico: 'Pessoa natural a quem se referem os dados pessoais tratados.',
    aulas: ['governanca.m01.a03'],
  },
  {
    id: 'base-legal',
    termo: 'Base legal',
    simples: 'Justificativa prevista em lei para tratar dados pessoais.',
    tecnico:
      'Hipótese legal que autoriza o tratamento, como consentimento, obrigação legal ou execução de contrato.',
    aulas: ['governanca.m01.a03'],
  },
  {
    id: 'anpd',
    termo: 'ANPD',
    simples: 'Autoridade que fiscaliza a LGPD no Brasil.',
    tecnico:
      'Autoridade Nacional de Proteção de Dados, responsável por orientar, fiscalizar e aplicar sanções.',
    aulas: ['governanca.m01.a03'],
  },
  {
    id: 'risco-ti',
    termo: 'Risco',
    simples: 'Chance de um evento ruim acontecer vezes o dano que causaria.',
    tecnico: 'Combinação de probabilidade e impacto de um evento incerto sobre os objetivos.',
    aulas: ['governanca.m01.a04'],
  },
  {
    id: 'matriz-de-riscos',
    termo: 'Matriz de riscos',
    simples: 'Tabela que classifica riscos por probabilidade e impacto.',
    tecnico: 'Ferramenta qualitativa que cruza probabilidade e impacto para priorizar tratamento.',
    aulas: ['governanca.m01.a04'],
  },
  {
    id: 'risco-residual',
    termo: 'Risco residual',
    simples: 'O risco que sobra depois dos controles.',
    tecnico: 'Risco remanescente após a aplicação das medidas de tratamento.',
    aulas: ['governanca.m01.a04'],
  },
  {
    id: 'kpi',
    termo: 'KPI',
    simples: 'Número que mostra se uma meta está sendo cumprida.',
    tecnico: 'Indicador-chave de desempenho, medido de forma regular e comparado a uma meta.',
    aulas: ['governanca.m01.a05'],
  },
  {
    id: 'disponibilidade-noves',
    termo: 'Disponibilidade em noves',
    simples: 'Percentual de tempo em que o serviço funciona, contado em noves.',
    tecnico:
      'Métrica de disponibilidade: 99,9% (três noves) permite cerca de 43 minutos de indisponibilidade por mês.',
    aulas: ['governanca.m01.a05'],
  },
  {
    id: 'tps',
    termo: 'TPS (sistema de processamento de transações)',
    simples: 'Sistema que registra cada venda, pedido ou pagamento no momento em que acontece.',
    tecnico:
      'Sistema que captura e processa as transações da operação diária, com foco em rapidez e integridade dos dados.',
    aulas: ['sio.m01.a01'],
  },
  {
    id: 'mis',
    termo: 'MIS (sistema de informação gerencial)',
    simples: 'Sistema que resume os dados em relatórios para a gerência acompanhar o negócio.',
    tecnico:
      'Sistema que agrega dados transacionais em relatórios periódicos de apoio ao nível tático.',
    aulas: ['sio.m01.a01'],
  },
  {
    id: 'dss',
    termo: 'DSS (sistema de apoio à decisão)',
    simples: 'Sistema que ajuda a decidir comparando cenários e simulando resultados.',
    tecnico:
      'Sistema interativo que combina dados, modelos e análise para apoiar decisões semiestruturadas.',
    aulas: ['sio.m01.a01'],
  },
  {
    id: 'erp',
    termo: 'ERP',
    simples: 'Sistema único que reúne vendas, estoque, financeiro e outros setores da empresa.',
    tecnico:
      'Sistema integrado de gestão em módulos que compartilham um banco de dados comum (Enterprise Resource Planning).',
    aulas: ['sio.m01.a02'],
  },
  {
    id: 'cadastro-mestre',
    termo: 'Cadastro mestre',
    simples: 'O registro único de um cliente, produto ou fornecedor usado por todos os setores.',
    tecnico:
      'Conjunto de dados de referência mantido em um só lugar para evitar duplicidade e divergência.',
    aulas: ['sio.m01.a02'],
  },
  {
    id: 'crm',
    termo: 'CRM',
    simples: 'Sistema que guarda todo o relacionamento da empresa com cada cliente.',
    tecnico:
      'Sistema de gestão do relacionamento com clientes, integrando marketing, vendas e atendimento.',
    aulas: ['sio.m01.a03'],
  },
  {
    id: 'funil-de-vendas',
    termo: 'Funil de vendas',
    simples:
      'As etapas pelas quais um contato passa até virar cliente, e onde parte das pessoas desiste.',
    tecnico:
      'Modelo que representa o pipeline comercial em etapas sucessivas com taxas de conversão entre elas.',
    aulas: ['sio.m01.a03'],
  },
  {
    id: 'churn',
    termo: 'Churn',
    simples: 'Percentual de clientes que cancelam em um período.',
    tecnico: 'Taxa de cancelamento ou perda de clientes em determinado intervalo de tempo.',
    aulas: ['sio.m01.a03'],
  },
  {
    id: 'bi',
    termo: 'BI (Business Intelligence)',
    simples: 'Reunir dados da empresa e mostrá-los em painéis para decidir melhor.',
    tecnico:
      'Conjunto de processos, tecnologias e práticas que transformam dados em informação para a tomada de decisão.',
    aulas: ['sio.m01.a04'],
  },
  {
    id: 'etl',
    termo: 'ETL',
    simples:
      'Extrair os dados das fontes, limpar e padronizar, e carregar em um repositório de análise.',
    tecnico:
      'Processo de extração, transformação e carga de dados em um destino analítico (Extract, Transform, Load).',
    aulas: ['sio.m01.a04', 'engenharia-dados.m01.a01'],
  },
  {
    id: 'data-warehouse',
    termo: 'Data warehouse',
    simples: 'Repositório com dados históricos de várias fontes, organizado para análises.',
    tecnico:
      'Banco de dados analítico, integrado e histórico, geralmente em modelo dimensional (estrela).',
    aulas: ['sio.m01.a04'],
  },
  {
    id: 'dashboard',
    termo: 'Dashboard',
    simples: 'Painel visual com os principais indicadores da empresa.',
    tecnico:
      'Interface que apresenta indicadores e gráficos de forma consolidada para acompanhamento e decisão.',
    aulas: ['sio.m01.a04'],
  },
  {
    id: 'gargalo',
    termo: 'Gargalo',
    simples: 'A etapa mais lenta de um processo, que limita quanto ele entrega.',
    tecnico:
      'Etapa com menor capacidade em um fluxo em série, que determina a vazão do processo inteiro.',
    aulas: ['sio.m01.a05'],
  },
  {
    id: 'bpmn',
    termo: 'BPMN',
    simples: 'Jeito padrão de desenhar processos de negócio em diagramas.',
    tecnico:
      'Notação gráfica padronizada (Business Process Model and Notation) para modelar processos com tarefas, eventos e decisões.',
    aulas: ['sio.m01.a05'],
  },
  {
    id: 'triplice-restricao',
    termo: 'Tríplice restrição',
    simples: 'Escopo, prazo e custo: mexer em um afeta os outros dois.',
    tecnico:
      'Modelo que relaciona escopo, prazo e custo, com a qualidade como resultado do equilíbrio entre eles.',
    aulas: ['projetos.m01.a01'],
  },
  {
    id: 'eap',
    termo: 'EAP (estrutura analítica do projeto)',
    simples: 'Divisão do escopo em partes cada vez menores, até os pacotes de trabalho.',
    tecnico:
      'Decomposição hierárquica do trabalho do projeto, que segue a regra dos 100% do escopo.',
    aulas: ['projetos.m01.a01'],
  },
  {
    id: 'scope-creep',
    termo: 'Scope creep',
    simples: 'O escopo que vai crescendo sem controle durante o projeto.',
    tecnico: 'Aumento não controlado do escopo sem ajuste de prazo, custo ou recursos.',
    aulas: ['projetos.m01.a01', 'integrador.m01.a01'],
  },
  {
    id: 'caminho-critico',
    termo: 'Caminho crítico',
    simples: 'A sequência mais longa de tarefas dependentes, que define o prazo do projeto.',
    tecnico: 'Caminho de maior duração no diagrama de rede do cronograma, com folga zero.',
    aulas: ['projetos.m01.a02'],
  },
  {
    id: 'folga',
    termo: 'Folga',
    simples: 'Quanto uma tarefa pode atrasar sem atrasar o projeto.',
    tecnico: 'Diferença entre o início mais tarde e o início mais cedo de uma atividade.',
    aulas: ['projetos.m01.a02'],
  },
  {
    id: 'pert',
    termo: 'PERT',
    simples: 'Estimar com três cenários e tirar uma média que pesa o mais provável.',
    tecnico: 'Técnica de estimativa com média (O + 4M + P) ÷ 6 e desvio aproximado (P − O) ÷ 6.',
    aulas: ['projetos.m01.a03'],
  },
  {
    id: 'valor-agregado',
    termo: 'Valor agregado (EVM)',
    simples: 'Comparar o que foi entregue com o que foi planejado e com o que foi gasto.',
    tecnico:
      'Técnica de controle que usa VP, VA e CR para calcular desvios e índices de prazo e custo.',
    aulas: ['projetos.m01.a04'],
  },
  {
    id: 'idc-idp',
    termo: 'IDC e IDP',
    simples:
      'Índices que dizem se o projeto está dentro do custo (IDC) e do prazo (IDP): abaixo de 1 é alerta.',
    tecnico: 'IDC = VA ÷ CR (custo) e IDP = VA ÷ VP (prazo).',
    aulas: ['projetos.m01.a04'],
  },
  {
    id: 'sprint',
    termo: 'Sprint',
    simples: 'Ciclo curto de trabalho do Scrum que termina com uma entrega.',
    tecnico: 'Intervalo fixo de 1 a 4 semanas em que o time entrega um incremento do produto.',
    aulas: ['engsoft.m02.a04', 'projetos.m01.a05'],
  },
  {
    id: 'backlog',
    termo: 'Backlog',
    simples: 'Lista priorizada de tudo o que falta fazer no produto.',
    tecnico: 'Lista ordenada de itens de trabalho mantida pelo Product Owner.',
    aulas: ['projetos.m01.a05', 'integrador.m01.a01'],
  },
  {
    id: 'velocidade',
    termo: 'Velocidade (velocity)',
    simples: 'Quantos pontos o time entrega em média por sprint.',
    tecnico: 'Média de pontos de histórias concluídas por sprint, usada para prever prazos.',
    aulas: ['projetos.m01.a05'],
  },
  {
    id: 'kanban',
    termo: 'Kanban',
    simples:
      'Quadro de colunas com limite de itens em andamento, para o trabalho fluir sem sobrecarga.',
    tecnico:
      'Método de fluxo contínuo que visualiza o trabalho e limita o trabalho em progresso (WIP).',
    aulas: ['projetos.m01.a05'],
  },
  {
    id: 'proposta-de-valor',
    termo: 'Proposta de valor',
    simples: 'O problema do cliente que você resolve e o benefício que ele recebe.',
    tecnico:
      'Declaração do valor que o produto entrega a um segmento de clientes e que o diferencia das alternativas.',
    aulas: ['carreira.m01.a01'],
  },
  {
    id: 'business-model-canvas',
    termo: 'Business Model Canvas',
    simples: 'Quadro de nove blocos que descreve como um negócio funciona.',
    tecnico:
      'Ferramenta que resume segmentos, proposta de valor, canais, relacionamento, receitas, recursos, atividades, parcerias e custos.',
    aulas: ['carreira.m01.a01'],
  },
  {
    id: 'custo-fixo-variavel',
    termo: 'Custo fixo e variável',
    simples: 'Fixo não muda com as vendas; variável cresce a cada venda.',
    tecnico:
      'Custos fixos independem do volume de produção; custos variáveis são proporcionais a ele.',
    aulas: ['carreira.m01.a02'],
  },
  {
    id: 'margem-contribuicao',
    termo: 'Margem de contribuição',
    simples: 'O que sobra de cada venda depois dos custos variáveis.',
    tecnico:
      'Preço de venda menos custo variável unitário; contribui para cobrir os custos fixos e gerar lucro.',
    aulas: ['carreira.m01.a02'],
  },
  {
    id: 'ponto-de-equilibrio',
    termo: 'Ponto de equilíbrio',
    simples: 'A quantidade de vendas em que o negócio não tem lucro nem prejuízo.',
    tecnico:
      'Volume em que a margem de contribuição total iguala o custo fixo: custo fixo ÷ margem unitária.',
    aulas: ['carreira.m01.a02'],
  },
  {
    id: 'mvp',
    termo: 'MVP (produto mínimo viável)',
    simples: 'A menor versão do produto que permite testar uma ideia com clientes reais.',
    tecnico:
      'Versão com o mínimo de funcionalidades necessário para validar uma hipótese e aprender.',
    aulas: ['carreira.m01.a03'],
  },
  {
    id: 'pivo',
    termo: 'Pivô',
    simples: 'Mudar a estratégia do negócio depois de aprender com os testes.',
    tecnico:
      'Mudança estruturada de uma parte da estratégia com base em evidências, mantendo o aprendizado acumulado.',
    aulas: ['carreira.m01.a03'],
  },
  {
    id: 'metrica-de-vaidade',
    termo: 'Métrica de vaidade',
    simples: 'Número que parece bom mas não mostra resultado real, como curtidas.',
    tecnico:
      'Indicador que não se relaciona a comportamento ou resultado do negócio e não orienta decisões.',
    aulas: ['carreira.m01.a03'],
  },
  {
    id: 'licenca-software',
    termo: 'Licença de software',
    simples: 'As regras que dizem o que se pode fazer com um programa ou código.',
    tecnico:
      'Instrumento pelo qual o titular dos direitos autorais autoriza ou restringe uso, modificação e distribuição.',
    aulas: ['carreira.m01.a04'],
  },
  {
    id: 'copyleft',
    termo: 'Copyleft',
    simples: 'Licença que exige que obras derivadas também sejam abertas, como a GPL.',
    tecnico:
      'Mecanismo de licenciamento que condiciona a distribuição de derivados à mesma licença livre.',
    aulas: ['carreira.m01.a04'],
  },
  {
    id: 'minimizacao-dados',
    termo: 'Minimização de dados',
    simples: 'Coletar e guardar só os dados necessários para a finalidade.',
    tecnico:
      'Princípio da LGPD de limitar o tratamento ao mínimo necessário para atingir a finalidade.',
    aulas: ['carreira.m01.a04'],
  },
  {
    id: 'portfolio',
    termo: 'Portfólio',
    simples: 'Conjunto de projetos que mostram o que você sabe fazer.',
    tecnico:
      'Coleção de trabalhos (repositórios, sites, estudos de caso) usada para demonstrar competências.',
    aulas: ['carreira.m01.a05'],
  },
  {
    id: 'horas-produtivas',
    termo: 'Horas produtivas',
    simples: 'As horas do mês que realmente podem ser cobradas do cliente.',
    tecnico:
      'Parcela do tempo de trabalho efetivamente faturável, descontadas reuniões, administração e estudo.',
    aulas: ['carreira.m01.a05'],
  },
  {
    id: 'readme',
    termo: 'README',
    simples: 'Texto de entrada do projeto: o que é, como rodar e o que foi decidido.',
    tecnico:
      'Arquivo (geralmente README.md) na raiz do repositório que apresenta e documenta o projeto.',
    aulas: ['integrador.m01.a05', 'github.m02.a04'],
  },
  {
    id: 'moscow',
    termo: 'MoSCoW',
    simples: 'Jeito de priorizar em: deve, deveria, poderia e não agora.',
    tecnico:
      "Técnica de priorização que classifica requisitos em Must, Should, Could e Won't have (por enquanto).",
    aulas: ['integrador.m01.a01'],
  },
  {
    id: 'criterio-de-aceite',
    termo: 'Critério de aceite',
    simples: 'Condição que dá para verificar para saber se uma história está pronta.',
    tecnico:
      'Condição objetiva e testável que um item de trabalho deve satisfazer para ser aceito.',
    aulas: ['integrador.m01.a02'],
  },
  {
    id: 'epico',
    termo: 'Épico',
    simples: 'História grande demais, que precisa ser dividida em histórias menores.',
    tecnico:
      'Item de backlog amplo que agrupa várias histórias de usuário e se desdobra ao longo de várias iterações.',
    aulas: ['integrador.m01.a02'],
  },
  {
    id: 'commit-atomico',
    termo: 'Commit atômico',
    simples: 'Um commit com uma única mudança e uma única intenção.',
    tecnico:
      'Registro no controle de versão que agrupa apenas alterações relacionadas, facilitando revisão e reversão.',
    aulas: ['integrador.m01.a03'],
  },
  {
    id: 'integracao-continua',
    termo: 'Integração contínua',
    simples: 'Verificar o projeto automaticamente (testes, build) a cada envio.',
    tecnico:
      'Prática de integrar alterações com frequência, executando automaticamente compilação e testes a cada mudança.',
    aulas: ['integrador.m01.a03'],
  },
  {
    id: 'checklist',
    termo: 'Checklist',
    simples: 'Lista de itens para marcar e não esquecer nenhum passo.',
    tecnico:
      'Lista de verificação usada para garantir que critérios de qualidade e segurança foram cumpridos.',
    aulas: ['integrador.m01.a04'],
  },
  {
    id: 'dados-sinteticos',
    termo: 'Dados sintéticos',
    simples: 'Dados inventados, usados em demonstrações sem expor ninguém.',
    tecnico:
      'Dados gerados artificialmente que imitam a estrutura de dados reais sem conter informações pessoais.',
    aulas: ['integrador.m01.a04'],
  },
  {
    id: 'minimo-privilegio',
    termo: 'Menor privilégio',
    simples: 'Dar a cada pessoa ou programa só o acesso de que precisa.',
    tecnico:
      'Princípio de segurança em que cada entidade recebe apenas as permissões necessárias à sua função.',
    aulas: ['integrador.m01.a04'],
  },
  {
    id: 'pitch',
    termo: 'Pitch',
    simples: 'Apresentação curta que conta o problema e a solução.',
    tecnico: 'Exposição breve e objetiva de um projeto ou ideia, normalmente de 3 a 5 minutos.',
    aulas: ['integrador.m01.a05'],
  },
  {
    id: 'roadmap',
    termo: 'Roadmap',
    simples: 'Mapa dos próximos passos planejados para o projeto.',
    tecnico: 'Plano de alto nível das evoluções futuras de um produto, ordenadas por prioridade.',
    aulas: ['integrador.m01.a05'],
  },
  {
    id: 'dicionario-de-dados',
    termo: 'Dicionário de dados',
    simples: 'Descrição de cada coluna: nome, tipo e significado.',
    tecnico:
      'Documento que registra nome, tipo, unidade e significado de cada campo de um conjunto de dados.',
    aulas: ['analise-dados.m01.a01'],
  },
  {
    id: 'variavel-categorica',
    termo: 'Variável categórica',
    simples: 'Coluna com rótulos que separam os registros em grupos.',
    tecnico: 'Variável cujos valores são categorias, nominais ou ordinais, em vez de quantidades.',
    aulas: ['analise-dados.m01.a01'],
  },
  {
    id: 'variavel-numerica',
    termo: 'Variável numérica',
    simples: 'Coluna com valores medidos ou contados.',
    tecnico:
      'Variável quantitativa, discreta ou contínua, sobre a qual fazem sentido somas e médias.',
    aulas: ['analise-dados.m01.a01'],
  },
  {
    id: 'valor-ausente',
    termo: 'Valor ausente',
    simples: 'Campo sem informação em um registro.',
    tecnico: 'Valor faltante (null, vazio, NaN) que exige decisão: remover, preencher ou marcar.',
    aulas: ['analise-dados.m01.a02', 'python-dados.m01.a01', 'python-dados.m01.a05'],
  },
  {
    id: 'imputacao',
    termo: 'Imputação',
    simples: 'Preencher valores ausentes com uma estimativa.',
    tecnico:
      'Substituição de valores ausentes por média, mediana, moda ou regra de negócio, com efeitos sobre a variabilidade.',
    aulas: ['analise-dados.m01.a02'],
  },
  {
    id: 'deduplicacao',
    termo: 'Deduplicação',
    simples: 'Remover registros repetidos.',
    tecnico: 'Eliminação de registros duplicados com base em uma chave bem definida.',
    aulas: ['analise-dados.m01.a02'],
  },
  {
    id: 'iqr',
    termo: 'Intervalo interquartil (IQR)',
    simples: 'Diferença entre o terceiro e o primeiro quartil.',
    tecnico:
      'IQR = Q3 − Q1; valores fora de Q1 − 1,5·IQR e Q3 + 1,5·IQR são tratados como atípicos.',
    aulas: ['analise-dados.m01.a03'],
  },
  {
    id: 'agregacao',
    termo: 'Agregação',
    simples: 'Resumir vários valores em um só.',
    tecnico:
      'Operação como contagem, soma, média, mínimo ou máximo aplicada a um conjunto de registros ou a cada grupo.',
    aulas: ['analise-dados.m01.a04'],
  },
  {
    id: 'correlacao',
    termo: 'Correlação',
    simples: 'Medida de quanto duas variáveis andam juntas.',
    tecnico: 'Coeficiente de Pearson, de −1 a 1, que mede relação linear; não prova causalidade.',
    aulas: ['analise-dados.m01.a05'],
  },
  {
    id: 'causalidade',
    termo: 'Causalidade',
    simples: 'Quando uma variável provoca mudança em outra.',
    tecnico:
      'Relação de causa e efeito, que exige experimento ou método de inferência causal e não decorre apenas de correlação.',
    aulas: ['analise-dados.m01.a05'],
  },
  {
    id: 'confundidor',
    termo: 'Variável confundidora',
    simples: 'Terceira variável que afeta as outras duas.',
    tecnico:
      'Variável que influencia tanto a causa suposta quanto o efeito e cria correlações sem causa direta.',
    aulas: ['analise-dados.m01.a05'],
  },
  {
    id: 'numpy',
    termo: 'NumPy',
    simples: 'Biblioteca do Python para fazer contas com muitos números de uma vez.',
    tecnico:
      'Biblioteca de arrays n-dimensionais homogêneos (ndarray) com operações vetorizadas em C.',
    aulas: ['python-dados.m01.a02'],
  },
  {
    id: 'vetorizacao',
    termo: 'Vetorização',
    simples: 'Aplicar uma conta a todos os elementos de uma vez, sem escrever o laço.',
    tecnico:
      'Expressar operações sobre arrays inteiros, executadas em laços otimizados, em vez de iterar elemento a elemento em Python.',
    aulas: ['python-dados.m01.a02'],
  },
  {
    id: 'mascara-booleana',
    termo: 'Máscara booleana',
    simples: 'Lista de verdadeiro e falso usada para escolher linhas ou elementos.',
    tecnico:
      'Array de booleanos com o mesmo tamanho do alvo, resultante de uma condição, usado para filtrar: a[a > 10].',
    aulas: ['python-dados.m01.a02', 'python-dados.m01.a03'],
  },
  {
    id: 'series-pandas',
    termo: 'Series',
    simples: 'Uma coluna do pandas, com rótulos nas linhas.',
    tecnico:
      'Vetor unidimensional rotulado do pandas; um DataFrame é um conjunto de Series com o mesmo índice.',
    aulas: ['python-dados.m01.a03'],
  },
  {
    id: 'merge-pandas',
    termo: 'merge (pandas)',
    simples: 'Junta duas tabelas pela coluna em comum.',
    tecnico:
      'Junção de DataFrames por chave, com how = inner, left, right ou outer; equivale ao JOIN do SQL.',
    aulas: ['python-dados.m01.a04'],
  },
  {
    id: 'regressao-linear',
    termo: 'Regressão linear',
    simples: 'Encontrar a reta que melhor resume a relação entre duas coisas.',
    tecnico:
      'Modelo y = a·x + b ajustado por mínimos quadrados, que minimiza a soma dos erros ao quadrado.',
    aulas: ['ml-python.m01.a01'],
  },
  {
    id: 'conjunto-de-teste',
    termo: 'Conjunto de teste',
    simples: 'Dados guardados para avaliar o modelo em exemplos que ele nunca viu.',
    tecnico:
      'Subconjunto isolado do treino usado uma vez no final para estimar o erro de generalização.',
    aulas: ['ml-python.m01.a03'],
  },
  {
    id: 'matriz-de-confusao',
    termo: 'Matriz de confusão',
    simples: 'Tabela que conta acertos e erros de um classificador.',
    tecnico:
      'Contagem de verdadeiros e falsos positivos e negativos, base de precisão, revocação e F1.',
    aulas: ['ml-python.m01.a04'],
  },
  {
    id: 'precisao-e-revocacao',
    termo: 'Precisão e revocação',
    simples:
      'Precisão: dos marcados, quantos eram certos. Revocação: dos certos, quantos foram achados.',
    tecnico:
      'Precisão = VP/(VP+FP); revocação = VP/(VP+FN). O limiar de decisão troca uma pela outra.',
    aulas: ['ml-python.m01.a04'],
  },
  {
    id: 'k-means',
    termo: 'k-means',
    simples: 'Algoritmo que separa os dados em k grupos sozinho, sem rótulos.',
    tecnico:
      'Alterna atribuição ao centroide mais próximo e recálculo dos centroides pela média, minimizando a inércia.',
    aulas: ['ml-python.m01.a05'],
  },
  {
    id: 'rota',
    termo: 'Rota',
    simples: 'A combinação de verbo (GET, POST) e endereço que uma API reconhece.',
    tecnico: 'Par método HTTP e caminho ligado a uma função; o roteador casa o pedido com a rota.',
    aulas: ['fastapi-api.m01.a01'],
  },
  {
    id: 'parametro-de-caminho',
    termo: 'Parâmetro de caminho',
    simples: 'Parte do endereço que identifica qual item você quer, como o 42 em /itens/42.',
    tecnico: 'Segmento variável da rota ({item_id}) extraído e convertido pelo tipo anotado.',
    aulas: ['fastapi-api.m01.a02'],
  },
  {
    id: 'pydantic',
    termo: 'Pydantic',
    simples: 'Biblioteca que confere se os dados têm o formato certo.',
    tecnico:
      'Biblioteca de validação por modelos tipados, usada pelo FastAPI para corpo, consulta e respostas.',
    aulas: ['fastapi-api.m01.a03'],
  },
  {
    id: 'codigo-de-status',
    termo: 'Código de status HTTP',
    simples: 'Número que resume o resultado do pedido: 200 deu certo, 404 não achou.',
    tecnico:
      'Classes 2xx (sucesso), 4xx (erro do cliente) e 5xx (erro do servidor) na resposta HTTP.',
    aulas: ['fastapi-api.m01.a04'],
  },
  {
    id: 'validacao-de-entrada',
    termo: 'Validação de entrada',
    simples: 'Conferir os dados recebidos antes de usá-los.',
    tecnico:
      'Verificação de presença, tipo e limites no servidor; nunca confie só na validação do cliente.',
    aulas: ['fastapi-api.m01.a03', 'fastapi-api.m01.a02'],
  },
  {
    id: 'github',
    termo: 'GitHub',
    simples: 'Site que hospeda repositórios Git e ajuda equipes a colaborar.',
    tecnico:
      'Plataforma de hospedagem de repositórios Git com pull requests, issues, Actions, Pages e recursos de segurança.',
    aulas: ['github.m01.a02'],
  },
  {
    id: 'branch',
    termo: 'Branch',
    simples: 'Uma linha de trabalho separada, para mexer sem atrapalhar o resto.',
    tecnico: 'Ponteiro móvel com nome para um commit; criar uma branch não copia arquivos.',
    aulas: ['github.m01.a01'],
  },
  {
    id: 'pull-request',
    termo: 'Pull request',
    simples: 'Pedido para juntar suas mudanças ao projeto, com revisão de outras pessoas.',
    tecnico:
      'Proposta de mesclagem entre branches com discussão, revisão e verificações automáticas.',
    aulas: ['github.m01.a03'],
  },
  {
    id: 'fork',
    termo: 'Fork',
    simples: 'Sua própria cópia de um repositório de outra pessoa.',
    tecnico:
      'Cópia de um repositório na sua conta, usada para propor mudanças sem permissão de escrita no original.',
    aulas: ['github.m01.a02'],
  },
  {
    id: 'conflito-de-merge',
    termo: 'Conflito de merge',
    simples: 'Quando duas pessoas mudaram o mesmo trecho e o Git não sabe qual escolher.',
    tecnico:
      'Situação do merge de três vias em que ambos os lados alteraram o mesmo trecho para valores diferentes.',
    aulas: ['github.m01.a04'],
  },
  {
    id: 'issue',
    termo: 'Issue',
    simples: 'Registro de uma tarefa, bug ou ideia no repositório.',
    tecnico:
      'Item de acompanhamento com etiquetas, responsáveis e marcos, que pode ser fechado por um pull request.',
    aulas: ['github.m01.a04'],
  },
  {
    id: 'github-actions',
    termo: 'GitHub Actions',
    simples: 'Robô do GitHub que roda tarefas automáticas, como testes, a cada mudança.',
    tecnico:
      'Sistema de automação baseado em workflows YAML com gatilhos, jobs e steps executados em runners.',
    aulas: ['github.m02.a01'],
  },
  {
    id: 'versionamento-semantico',
    termo: 'Versionamento semântico',
    simples: 'Jeito de numerar versões (1.4.2) em que cada número conta o tipo de mudança.',
    tecnico:
      'Esquema MAJOR.MINOR.PATCH: quebra de compatibilidade, funcionalidade nova compatível e correção.',
    aulas: ['github.m02.a03'],
  },
  {
    id: 'chunking',
    termo: 'Chunking',
    simples: 'Dividir um documento longo em pedaços menores para poder buscar só o que importa.',
    tecnico:
      'Segmentação de documentos em trechos (chunks), geralmente com sobreposição, que serão indexados e recuperados individualmente.',
    aulas: ['llm-rag.m01.a03'],
  },
  {
    id: 'busca-semantica',
    termo: 'Busca semântica',
    simples: 'Busca que acha textos pelo significado, não só pelas mesmas palavras.',
    tecnico:
      'Recuperação baseada na proximidade entre embeddings da consulta e dos documentos, tipicamente por similaridade de cosseno.',
    aulas: ['llm-rag.m01.a02'],
  },
  {
    id: 'recuperacao-top-k',
    termo: 'Recuperação top-k',
    simples: 'Escolher os k trechos mais parecidos com a pergunta para entregar ao modelo.',
    tecnico:
      'Etapa do RAG que pontua os candidatos e devolve os k de maior relevância; avaliada por métricas como recall@k.',
    aulas: ['llm-rag.m01.a04'],
  },
  {
    id: 'prompt-com-contexto',
    termo: 'Prompt com contexto',
    simples: 'Pergunta enviada ao modelo junto com os trechos de apoio e a instrução de usá-los.',
    tecnico:
      'Prompt composto por instrução, contexto numerado e pergunta, que fundamenta a resposta e permite citações e recusa.',
    aulas: ['llm-rag.m01.a05'],
  },
  {
    id: 'qualidade-de-dados',
    termo: 'Qualidade de dados',
    simples: 'Conferir se o dado está completo, válido e sem repetições antes de usá-lo.',
    tecnico:
      'Conjunto de regras (completude, validade, unicidade, consistência) aplicadas a cada execução de um pipeline, com contagem de falhas e limites de parada.',
    aulas: ['engenharia-dados.m01.a02'],
  },
  {
    id: 'particionamento',
    termo: 'Particionamento',
    simples: 'Separar os dados em pastas por uma chave, como o mês, para ler só o necessário.',
    tecnico:
      'Divisão física de um conjunto de dados por valores de uma chave, permitindo podar leituras em consultas que filtram por ela.',
    aulas: ['engenharia-dados.m01.a03'],
  },
  {
    id: 'upsert',
    termo: 'Upsert',
    simples: 'Atualizar o registro se o id já existe e inserir se não existe.',
    tecnico:
      'Operação de escrita por chave que combina update e insert, base de cargas incrementais idempotentes (MERGE, ON CONFLICT).',
    aulas: ['engenharia-dados.m01.a04'],
  },
  {
    id: 'idempotencia',
    termo: 'Idempotência',
    simples: 'Rodar a mesma operação de novo dá o mesmo resultado, sem bagunçar nada.',
    tecnico:
      'Propriedade de uma operação ou pipeline cuja reexecução com a mesma entrada produz o mesmo estado final.',
    aulas: ['engenharia-dados.m01.a04'],
  },
  {
    id: 'dag',
    termo: 'DAG',
    simples: 'Desenho de tarefas e dependências em que as setas nunca voltam para trás.',
    tecnico:
      'Grafo dirigido acíclico usado por orquestradores para definir a ordem de execução de tarefas; a ordenação topológica fornece uma ordem válida.',
    aulas: ['engenharia-dados.m01.a05'],
  },
  {
    id: 'vue-js',
    termo: 'Vue.js',
    simples: 'Framework JavaScript que atualiza a tela sozinho quando os dados mudam.',
    tecnico:
      'Framework de interfaces progressivo baseado em componentes e reatividade; compila templates em funções de renderização sobre um DOM virtual.',
    aulas: ['vue.m01.a01'],
  },
  {
    id: 'reatividade',
    termo: 'Reatividade',
    simples: 'A tela acompanha os dados: mudou o dado, a tela se atualiza.',
    tecnico:
      'Mecanismo que rastreia as dependências de cada trecho da interface e o recalcula quando os dados de que depende mudam (no Vue 3, baseado em Proxy).',
    aulas: ['vue.m01.a01', 'vue.m01.a03'],
  },
  {
    id: 'diretiva',
    termo: 'Diretiva',
    simples: 'Atributo especial do Vue, como v-if ou v-for, que manda no HTML.',
    tecnico:
      'Atributo com prefixo v- que aplica comportamento reativo a um elemento (v-if, v-for, v-bind, v-on, v-model).',
    aulas: ['vue.m01.a02'],
  },
  {
    id: 'computed',
    termo: 'Propriedade computed',
    simples: 'Valor calculado a partir de outros dados, recalculado só quando eles mudam.',
    tecnico:
      'Valor derivado e em cache, avaliado de forma preguiçosa e invalidado quando suas dependências reativas mudam; deve ser puro.',
    aulas: ['vue.m01.a03'],
  },
  {
    id: 'props-e-eventos',
    termo: 'Props e eventos',
    simples: 'Props levam dados do pai ao filho; eventos levam avisos do filho ao pai.',
    tecnico:
      'Contrato de comunicação entre componentes: props somente leitura descem, eventos (emit) sobem, preservando uma única fonte da verdade.',
    aulas: ['vue.m01.a04'],
  },
  {
    id: 'estados-de-tela',
    termo: 'Estados de tela (carregando, erro, vazio, lista)',
    simples:
      'Os quatro jeitos que uma tela de dados pode estar: carregando, com erro, vazia ou com a lista.',
    tecnico:
      'Modelagem explícita do ciclo de uma chamada assíncrona na interface, tratando de forma distinta pendente, falha, sucesso sem dados e sucesso com dados.',
    aulas: ['vue.m01.a05'],
  },
  {
    id: 'sql-server',
    termo: 'SQL Server',
    simples: 'O banco de dados relacional da Microsoft, muito usado em sistemas .NET.',
    tecnico:
      'Sistema gerenciador de banco de dados relacional da Microsoft, que usa o dialeto T-SQL e se integra ao ecossistema .NET.',
    aulas: ['sql-server.m01.a01'],
  },
  {
    id: 't-sql',
    termo: 'T-SQL (Transact-SQL)',
    simples: 'O SQL do SQL Server, com variáveis, condições e procedures a mais.',
    tecnico:
      'Extensão procedural do SQL com variáveis, controle de fluxo, tratamento de erro e objetos programáveis; usa TOP em vez de LIMIT.',
    aulas: ['sql-server.m01.a01', 'sql-server.m01.a02'],
  },
  {
    id: 'rollback',
    termo: 'ROLLBACK',
    simples: 'Comando que desfaz tudo o que uma transação alterou.',
    tecnico:
      'Reverte as modificações de uma transação ao estado anterior ao BEGIN TRANSACTION, preservando a atomicidade em caso de erro.',
    aulas: ['sql-server.m01.a03'],
  },
  {
    id: 'stored-procedure',
    termo: 'Stored procedure',
    simples: 'Rotina com nome guardada no banco e chamada com EXEC.',
    tecnico:
      'Bloco de T-SQL parametrizado, armazenado e executado no servidor; centraliza regras, reduz tráfego e permite controle de permissões.',
    aulas: ['sql-server.m01.a04'],
  },
  {
    id: 'sargable',
    termo: 'SARGable',
    simples: 'Filtro escrito de um jeito que permite usar o índice.',
    tecnico:
      'Predicado que o otimizador consegue resolver por seek em um índice; funções aplicadas à coluna e curingas no início do LIKE o inviabilizam.',
    aulas: ['sql-server.m01.a05'],
  },
  {
    id: 'web-forms',
    termo: 'Web Forms',
    simples: 'Modelo antigo do ASP.NET em que a página tem controles e eventos, como no desktop.',
    tecnico:
      'Modelo de páginas .aspx com controles de servidor, code-behind, ciclo de vida e ViewState, executado no .NET Framework sob o IIS.',
    aulas: ['aspnet-legado.m01.a01'],
  },
  {
    id: 'postback-viewstate',
    termo: 'Postback e ViewState',
    simples:
      'Postback é a página voltar ao servidor; ViewState é o estado guardado na própria página.',
    tecnico:
      'Ciclo em que a página envia a si mesma ao servidor, restaurando o estado dos controles de um campo oculto (ViewState).',
    aulas: ['aspnet-legado.m01.a01'],
  },
  {
    id: 'asp-net-mvc',
    termo: 'ASP.NET MVC e Razor',
    simples: 'Padrão que separa dados, tela e controle; o Razor mistura HTML e C# nas telas.',
    tecnico:
      'Framework que divide a aplicação em model, view e controller, com rotas que mapeiam URLs a actions e views Razor (.cshtml).',
    aulas: ['aspnet-legado.m01.a02'],
  },
  {
    id: 'web-config',
    termo: 'Web.config',
    simples: 'Arquivo XML com a configuração do sistema, como conexões e opções.',
    tecnico:
      'Arquivo de configuração do ASP.NET (.NET Framework) com appSettings e connectionStrings; transformações por ambiente sobrescrevem valores.',
    aulas: ['aspnet-legado.m01.a03'],
  },
  {
    id: 'ado-net',
    termo: 'ADO.NET',
    simples: 'Jeito clássico do .NET de falar com o banco usando conexão, comando e leitor.',
    tecnico:
      'API de acesso a dados do .NET (SqlConnection, SqlCommand, SqlDataReader) que usa parâmetros tipados para evitar SQL injection.',
    aulas: ['aspnet-legado.m01.a04'],
  },
  {
    id: 'strangler',
    termo: 'Padrão strangler',
    simples: 'Modernizar um sistema aos poucos, trocando uma parte de cada vez.',
    tecnico:
      'Estratégia de migração incremental em que um proxy direciona funcionalidades ao sistema novo até o legado poder ser desligado.',
    aulas: ['aspnet-legado.m01.a05'],
  },
  {
    id: 'node-js',
    termo: 'Node.js',
    simples: 'JavaScript rodando fora do navegador, no servidor ou no terminal.',
    tecnico:
      'Ambiente de execução de JavaScript baseado no motor V8, com módulos embutidos (fs, http) e o gerenciador de pacotes npm.',
    aulas: ['nodejs.m01.a01'],
  },
  {
    id: 'event-loop',
    termo: 'Event loop',
    simples: 'O laço que chama as funções preparadas quando as respostas chegam.',
    tecnico:
      'Mecanismo de uma thread que executa o código síncrono, depois as microtarefas (Promises) e por fim as macrotarefas (timers e I/O).',
    aulas: ['nodejs.m01.a02'],
  },
  {
    id: 'middleware-express',
    termo: 'Middleware (Express)',
    simples: 'Função que roda antes da rota, em esteira, e passa adiante com next().',
    tecnico:
      'Função (req, res, next) registrada no Express; executa na ordem de registro e pode encerrar a requisição ou chamar next().',
    aulas: ['nodejs.m01.a03'],
  },
  {
    id: 'api-rest',
    termo: 'API REST',
    simples: 'Jeito de expor recursos por URLs e verbos HTTP, trocando JSON.',
    tecnico:
      'Estilo de API em que recursos são identificados por URLs e manipulados por GET, POST, PUT/PATCH e DELETE, com códigos de status padronizados.',
    aulas: ['nodejs.m01.a04'],
  },
  {
    id: 'variaveis-ambiente',
    termo: 'Variáveis de ambiente',
    simples: 'Valores de configuração fora do código, que mudam por ambiente.',
    tecnico:
      'Pares nome/valor do processo (process.env), sempre em texto, usados para portas, conexões e segredos sem alterar o código.',
    aulas: ['nodejs.m01.a05'],
  },
  {
    id: 'flutter-dart',
    termo: 'Flutter e Dart',
    simples: 'Kit do Google para apps de celular com um código só, escrito em Dart.',
    tecnico:
      'Framework de interface multiplataforma em Dart, com compilação nativa em produção e recarga rápida (hot reload) no desenvolvimento.',
    aulas: ['flutter.m01.a01'],
  },
  {
    id: 'null-safety',
    termo: 'Null safety',
    simples: 'Regra que separa o que nunca é nulo do que pode ser, direto no tipo.',
    tecnico:
      'Recurso do Dart em que tipos não aceitam nulo por padrão; o sufixo ? declara tipos anuláveis e operadores como ?? e ?. tratam o nulo.',
    aulas: ['flutter.m01.a01'],
  },
  {
    id: 'widget-flutter',
    termo: 'Widget',
    simples: 'Cada peça da interface do Flutter; a tela é uma árvore deles.',
    tecnico:
      'Descrição imutável de parte da interface; StatelessWidget não guarda estado e StatefulWidget guarda estado, e o método build devolve a árvore.',
    aulas: ['flutter.m01.a02'],
  },
  {
    id: 'gerenciamento-estado',
    termo: 'Gerenciamento de estado',
    simples: 'Jeito de guardar os dados do app fora das telas e fazer as telas reagirem.',
    tecnico:
      'Padrões e bibliotecas (setState, Provider, Riverpod, Bloc) que mantêm o estado, de preferência imutável, e notificam os widgets quando ele muda.',
    aulas: ['flutter.m01.a04'],
  },
  {
    id: 'future-dart',
    termo: 'Future e async/await',
    simples: 'Valor que chega depois, como a Promise do JavaScript.',
    tecnico:
      'Objeto do Dart que representa o resultado de uma operação assíncrona; await o espera dentro de uma função async.',
    aulas: ['flutter.m01.a05'],
  },
  {
    id: 'claude-modelos',
    termo: 'Família de modelos Claude',
    simples: 'Os tamanhos do Claude: Haiku (rápido), Sonnet (equilíbrio) e Opus (mais capaz).',
    tecnico:
      'Linha de modelos da Anthropic organizada por capacidade, custo e latência; cada geração traz nomes, preços e janelas de contexto próprios, consultáveis na documentação.',
    aulas: ['claude.m01.a01'],
  },
  {
    id: 'janela-contexto',
    termo: 'Janela de contexto',
    simples: 'O limite de texto (em tokens) que o modelo consegue considerar de uma vez.',
    tecnico:
      'Número máximo de tokens, somando entrada e saída, que cabem em uma requisição; contexto longo custa mais e pede organização.',
    aulas: ['claude.m01.a03'],
  },
  {
    id: 'raciocinio-adaptativo',
    termo: 'Raciocínio adaptativo e esforço',
    simples: 'O modelo decide quanto pensar; o esforço orienta a profundidade.',
    tecnico:
      'Modo de raciocínio em que o modelo ajusta o tempo de reflexão, guiado pelo parâmetro de esforço; max_tokens continua sendo o teto rígido.',
    aulas: ['claude.m01.a03'],
  },
  {
    id: 'tool-use-mcp',
    termo: 'Tool use e MCP',
    simples: 'O Claude pedindo ações ao seu código; MCP padroniza essa conexão.',
    tecnico:
      'Ciclo em que o modelo emite tool_use, o programa executa a ação e devolve tool_result; o Model Context Protocol é o padrão aberto para servidores de ferramentas e dados.',
    aulas: ['claude.m02.a02'],
  },
  {
    id: 'claude-code-agentes',
    termo: 'Agentes e Claude Code',
    simples: 'Um agente age em laço; o Claude Code é o agente de programação do Claude.',
    tecnico:
      'Agente é um modelo em laço de planejar, usar ferramentas e observar; o Claude Code combina CLAUDE.md, permissões, Skills, subagentes, hooks e MCP.',
    aulas: ['claude.m02.a03'],
  },
  {
    id: 'tokens-design',
    termo: 'Tokens de design',
    simples: 'Variáveis nomeadas (cores, espaços, durações) que guardam a identidade visual.',
    tecnico:
      'Valores de design nomeados e reutilizáveis, normalmente como variáveis CSS (custom properties), lidos com var(); mudar o token atualiza o sistema inteiro.',
    aulas: ['claude.m03.a01'],
  },
  {
    id: 'easing-curva',
    termo: 'Curva de animação (easing)',
    simples: 'A forma como a velocidade muda durante um movimento.',
    tecnico:
      'Função que mapeia o tempo normalizado (0 a 1) no progresso da animação, como linear, ease-out ou curvas suaves; define o sentimento do movimento.',
    aulas: ['claude.m03.a02'],
  },
  {
    id: 'glassmorphism',
    termo: 'Vidro fosco (glassmorphism)',
    simples: 'Painel translúcido com desfoque do que está atrás.',
    tecnico:
      'Efeito visual feito com fundo semitransparente e backdrop-filter: blur(); exige contraste do texto e plano B para navegadores sem suporte.',
    aulas: ['claude.m03.a03'],
  },
  {
    id: 'delta-time',
    termo: 'Delta time',
    simples: 'O tempo entre um quadro e o anterior.',
    tecnico:
      'Intervalo medido a cada quadro do laço de animação (requestAnimationFrame) usado para mover objetos em função do tempo, independente da taxa de quadros.',
    aulas: ['claude.m03.a04'],
  },
  {
    id: 'microinteracao',
    termo: 'Microinteração',
    simples: 'Um pequeno feedback visual a uma ação da pessoa.',
    tecnico:
      'Resposta breve e com propósito a um evento (clique, envio, erro), como um botão que afunda ou uma marca de salvo; faz parte da linguagem de movimento.',
    aulas: ['claude.m03.a05'],
  },
  {
    id: 'prefers-reduced-motion',
    termo: 'Movimento reduzido',
    simples: 'Preferência do usuário por menos animações.',
    tecnico:
      'Media query (prefers-reduced-motion: reduce) que permite trocar movimentos grandes por efeitos suaves; segundo a MDN é Baseline amplamente disponível desde janeiro de 2020.',
    aulas: ['claude.m03.a06'],
  },
  {
    id: 'clamp-fluido',
    termo: 'Escala fluida (clamp)',
    simples: 'Um valor que cresce com a tela, entre um mínimo e um máximo.',
    tecnico:
      'Função CSS clamp(min, ideal, max) que limita um valor e permite tipografia e espaços responsivos sem saltos.',
    aulas: ['claude.m03.a07'],
  },
  {
    id: 'contraste-razao-wcag',
    termo: 'Contraste WCAG',
    simples: 'A diferença de brilho entre texto e fundo.',
    tecnico:
      'Razão entre luminâncias relativas, (claro + 0,05) / (escuro + 0,05); a WCAG AA pede 4,5:1 para texto normal e 3:1 para texto grande.',
    aulas: ['claude.m03.a08'],
  },
  {
    id: 'bento-grid',
    termo: 'Bento grid',
    simples: 'Layout de blocos de tamanhos variados em grade.',
    tecnico:
      'Organização em CSS Grid com blocos que ocupam várias colunas ou linhas (grid-column: span N), reduzida a uma coluna em telas pequenas.',
    aulas: ['claude.m03.a09'],
  },
  {
    id: 'parallax-tilt',
    termo: 'Parallax e tilt',
    simples: 'Camadas que se movem diferente ou cartões que inclinam.',
    tecnico:
      'Efeitos de interação ligados à rolagem ou ao cursor, feitos com transform; precisam de alternativa para teclado, toque e movimento reduzido.',
    aulas: ['claude.m03.a10'],
  },
  {
    id: 'perspectiva-3d',
    termo: 'Perspectiva e shaders',
    simples: 'Profundidade 3D e programas de pixel na placa de vídeo.',
    tecnico:
      'Na projeção em perspectiva, a posição projetada é a posição vezes foco / (foco + z); shaders são programas executados na GPU que calculam a cor de cada pixel.',
    aulas: ['claude.m03.a11'],
  },
  {
    id: 'guia-estilo',
    termo: 'Guia de estilo visual',
    simples: 'Tokens e regras de identidade guardados para reutilizar.',
    tecnico:
      'Documento ou arquivo com tokens de design, estilos e restrições que mantém a coerência visual entre telas e conversas com o Claude.',
    aulas: ['claude.m03.a12'],
  },
  {
    id: 'prompt-claude-xml',
    termo: 'Prompt estruturado (contexto, exemplos e XML)',
    simples:
      'Um pedido bem organizado: objetivo claro, contexto, exemplos e partes separadas por marcas.',
    tecnico:
      'Prática de escrever o pedido com objetivo, contexto, restrições e exemplos, separando cada parte com tags (como XML) para que o modelo distinga instruções de dados e responda no formato desejado.',
    aulas: ['claude.m01.a02'],
  },
  {
    id: 'projetos-artefatos-claude',
    termo: 'Projetos e artefatos',
    simples:
      'Projeto guarda arquivos e instruções do assunto; artefato é o resultado que o Claude entrega ao lado da conversa.',
    tecnico:
      'No aplicativo, o projeto reúne conhecimento e instruções persistentes para várias conversas; o artefato é um conteúdo autônomo (página, documento, código) gerado em painel próprio, que pode ser revisado e reutilizado.',
    aulas: ['claude.m01.a04'],
  },
  {
    id: 'api-mensagens-claude',
    termo: 'API de mensagens e system prompt',
    simples: 'A forma de usar o Claude por código: você envia mensagens e recebe a resposta.',
    tecnico:
      'Interface em que o programa envia uma lista de mensagens (usuário e assistente), um system prompt com as regras gerais e parâmetros como modelo e limite de tokens; a resposta pode vir completa ou em fluxo (streaming), e o custo é medido em tokens de entrada e saída.',
    aulas: ['claude.m02.a01'],
  },
  {
    id: 'avaliacao-seguranca-ia',
    termo: 'Avaliação e uso responsável de IA',
    simples:
      'Testar as respostas do modelo e usá-lo com cuidado com segurança, privacidade e erros.',
    tecnico:
      'Conjunto de práticas para medir a qualidade das respostas com casos de teste (avaliações), revisar resultados antes de agir, proteger dados pessoais e segredos, reduzir riscos como injeção de prompt e reconhecer que o modelo pode errar.',
    aulas: ['claude.m02.a04'],
  },
  {
    id: 'caso-de-teste',
    termo: 'Caso de teste',
    simples: 'Um roteiro com passos, dados e o resultado esperado para conferir uma regra.',
    tecnico:
      'Conjunto de pré-condições, entradas, passos e resultado esperado, elaborado para verificar um requisito ou objetivo de teste.',
    aulas: ['testes.m01.a03'],
  },
  {
    id: 'valor-limite',
    termo: 'Análise de valor limite',
    simples: 'Testar as bordas de um intervalo, onde os erros costumam aparecer.',
    tecnico:
      'Técnica de caixa-preta que seleciona valores nos limites de cada partição de equivalência e nos vizinhos imediatos.',
    aulas: ['testes.m01.a03'],
  },
  {
    id: 'particao-equivalencia',
    termo: 'Partição de equivalência',
    simples: 'Dividir as entradas em grupos que o sistema trata do mesmo jeito.',
    tecnico:
      'Técnica de caixa-preta em que o domínio de entrada é dividido em classes esperadas de comportamento equivalente, testando um valor por classe.',
    aulas: ['testes.m01.a03'],
  },
  {
    id: 'defeito-falha',
    termo: 'Defeito e falha',
    simples: 'Defeito é o problema no código; falha é o erro que o usuário vê.',
    tecnico:
      'Defeito (bug) é uma imperfeição em um artefato; falha é o desvio observado do comportamento esperado durante a execução.',
    aulas: ['testes.m01.a01'],
  },
  {
    id: 'teste-regressao',
    termo: 'Teste de regressão',
    simples: 'Conferir se o que já funcionava continua funcionando depois de uma mudança.',
    tecnico:
      'Teste que verifica se mudanças introduziram defeitos em partes já testadas do software.',
    aulas: ['testes.m01.a02'],
  },
  {
    id: 'teste-instavel',
    termo: 'Teste instável (flaky)',
    simples: 'Um teste que passa e falha sem que o sistema tenha mudado.',
    tecnico:
      'Teste automatizado com resultados não determinísticos para o mesmo código e ambiente, geralmente por sincronização, dados ou ambiente.',
    aulas: ['testes.m01.a04'],
  },
  {
    id: 'severidade-prioridade',
    termo: 'Severidade e prioridade',
    simples: 'Severidade é o impacto do defeito; prioridade é a ordem de correção.',
    tecnico:
      'Severidade mede o efeito técnico e de negócio do defeito; prioridade indica a urgência de correção definida com as partes interessadas.',
    aulas: ['testes.m01.a05'],
  },
  {
    id: 'codigo-status-http',
    termo: 'Código de status HTTP',
    simples:
      'Um número que resume o resultado do pedido: 2xx sucesso, 4xx erro de quem pediu, 5xx erro do servidor.',
    tecnico:
      'Código de três dígitos na resposta HTTP que classifica o resultado em informativo, sucesso, redirecionamento, erro do cliente ou erro do servidor.',
    aulas: ['apis-micro.m01.a01'],
  },
  {
    id: 'autenticacao-autorizacao',
    termo: 'Autenticação e autorização',
    simples: 'Autenticar é provar quem você é; autorizar é conferir o que você pode fazer.',
    tecnico:
      'Autenticação verifica a identidade de um sujeito; autorização decide se o sujeito autenticado pode executar uma ação sobre um recurso.',
    aulas: ['apis-micro.m01.a03'],
  },
  {
    id: 'microsservicos',
    termo: 'Microsserviços',
    simples: 'Um sistema dividido em serviços pequenos, cada um com uma responsabilidade.',
    tecnico:
      'Estilo arquitetural em que a aplicação é composta por serviços independentes, com dados próprios, publicáveis e escaláveis separadamente e comunicando-se por rede.',
    aulas: ['apis-micro.m01.a04'],
  },
  {
    id: 'circuit-breaker',
    termo: 'Circuit breaker',
    simples:
      'Para de chamar um serviço que falha várias vezes seguidas, para não piorar o problema.',
    tecnico:
      'Padrão de resiliência que interrompe chamadas a uma dependência após falhas consecutivas e testa periodicamente sua recuperação.',
    aulas: ['apis-micro.m01.a05'],
  },
  {
    id: 'requisito-funcional-nao-funcional',
    termo: 'Requisito funcional e não funcional',
    simples:
      'Funcional é o que o sistema faz; não funcional é como ele faz, como desempenho e segurança.',
    tecnico:
      'Requisito funcional especifica comportamento ou função do sistema; requisito não funcional especifica atributos de qualidade e restrições.',
    aulas: ['requisitos.m01.a01'],
  },
  {
    id: 'elicitacao',
    termo: 'Elicitação de requisitos',
    simples:
      'Descobrir o que as pessoas realmente precisam, com entrevistas, observação e protótipos.',
    tecnico:
      'Atividade de engenharia de requisitos que obtém necessidades das partes interessadas por técnicas como entrevistas, questionários, observação e oficinas.',
    aulas: ['requisitos.m01.a02'],
  },
  {
    id: 'criterio-aceite',
    termo: 'Critério de aceite',
    simples:
      'A condição que diz quando um requisito está pronto, muitas vezes no formato Dado, Quando, Então.',
    tecnico:
      'Condição verificável que um requisito ou história deve satisfazer para ser aceito pelas partes interessadas.',
    aulas: ['requisitos.m01.a03'],
  },
  {
    id: 'historia-usuario',
    termo: 'História de usuário',
    simples: 'Uma frase curta: Como papel, quero ação, para benefício.',
    tecnico:
      'Descrição concisa de uma necessidade na perspectiva do usuário, usada em métodos ágeis como convite à conversa e base de critérios de aceite.',
    aulas: ['requisitos.m01.a04'],
  },
  {
    id: 'rastreabilidade-requisitos',
    termo: 'Rastreabilidade de requisitos',
    simples: 'Ligar cada requisito à sua origem, ao código e aos testes.',
    tecnico:
      'Capacidade de acompanhar um requisito em suas origens e em seus desdobramentos (projeto, código e testes), normalmente por uma matriz de rastreabilidade.',
    aulas: ['requisitos.m01.a05'],
  },
  {
    id: 'devops',
    termo: 'DevOps',
    simples:
      'Cultura e práticas para que desenvolvimento e operação entreguem juntos, com frequência e segurança.',
    tecnico:
      'Conjunto de cultura, práticas e ferramentas que integra desenvolvimento e operações, apoiado em automação, medição e compartilhamento (CALMS) e avaliado por métricas como as da pesquisa DORA.',
    aulas: ['devops.m01.a01'],
  },
  {
    id: 'pipeline',
    termo: 'Pipeline de CI/CD',
    simples: 'Sequência automática de etapas que constrói, testa e entrega uma mudança.',
    tecnico:
      'Fluxo automatizado e versionado de etapas (obter código, construir, testar, analisar, empacotar e implantar) disparado por eventos do repositório, que interrompe na primeira falha.',
    aulas: ['devops.m01.a02'],
  },
  {
    id: 'implantacao-canario',
    termo: 'Implantação canário',
    simples: 'Liberar a versão nova para poucos usuários primeiro e observar antes de ampliar.',
    tecnico:
      'Estratégia de liberação gradual em que uma fração do tráfego é direcionada à nova versão enquanto indicadores de erro e desempenho são comparados, permitindo ampliar ou reverter.',
    aulas: ['devops.m01.a03'],
  },
  {
    id: 'feature-flag',
    termo: 'Feature flag',
    simples: 'Chave de configuração que liga ou desliga uma funcionalidade sem nova implantação.',
    tecnico:
      'Mecanismo que separa a implantação do código da liberação da funcionalidade, permitindo ativação gradual, testes com grupos e desligamento rápido.',
    aulas: ['devops.m01.a03'],
  },
  {
    id: 'infraestrutura-como-codigo',
    termo: 'Infraestrutura como código',
    simples: 'Descrever servidores e redes em arquivos versionados, em vez de configurar à mão.',
    tecnico:
      'Prática de definir e provisionar infraestrutura por arquivos declarativos ou scripts versionados, com planos revisáveis, reprodutibilidade e detecção de drift.',
    aulas: ['devops.m01.a04'],
  },
  {
    id: 'slo-sli',
    termo: 'SLI e SLO',
    simples: 'O indicador medido e a meta que o serviço promete cumprir.',
    tecnico:
      'SLI é a medida de um aspecto do serviço percebido pelo usuário (como a taxa de sucesso); SLO é o valor-alvo desse indicador em um período, e a diferença para 100% forma o orçamento de erro.',
    aulas: ['devops.m01.a05'],
  },
  {
    id: 'observabilidade',
    termo: 'Observabilidade',
    simples: 'Entender o que acontece dentro do sistema pelos sinais que ele emite.',
    tecnico:
      'Capacidade de inferir o estado interno de um sistema a partir de logs, métricas e rastros distribuídos, apoiando a detecção e o diagnóstico de incidentes.',
    aulas: ['devops.m01.a05'],
  },
  {
    id: 'inclusao-digital',
    termo: 'Inclusão digital',
    simples:
      'Garantir que as pessoas tenham acesso à tecnologia, saibam usá-la e tirem proveito dela.',
    tecnico:
      'Conjunto de ações que reduzem a exclusão digital nas dimensões de acesso (conexão e equipamento), habilidade (letramento digital) e uso significativo.',
    aulas: ['sociedade.m01.a01'],
  },
  {
    id: 'ods-esg',
    termo: 'ODS e ESG',
    simples:
      'Os 17 objetivos da ONU para 2030 e os critérios ambientais, sociais e de governança das empresas.',
    tecnico:
      'Os Objetivos de Desenvolvimento Sustentável compõem a Agenda 2030 da ONU; ESG (ambiental, social e governança) é o conjunto de critérios usado para avaliar o desempenho sustentável de organizações.',
    aulas: ['sociedade.m01.a02'],
  },
  {
    id: 'ti-verde',
    termo: 'TI verde',
    simples: 'Usar a tecnologia de forma a gastar menos energia e gerar menos lixo.',
    tecnico:
      'Práticas que reduzem o impacto ambiental da tecnologia em todo o ciclo de vida (fabricação, uso e descarte), incluindo eficiência energética, extensão da vida útil e reciclagem.',
    aulas: ['sociedade.m01.a03'],
  },
  {
    id: 'logistica-reversa',
    termo: 'Logística reversa',
    simples: 'O caminho de volta de produtos usados para o fabricante ou para a reciclagem.',
    tecnico:
      'Instrumento da política de resíduos sólidos que obriga a cadeia de fabricação e comércio a recolher produtos após o uso, como eletroeletrônicos, para destinação ambientalmente adequada.',
    aulas: ['sociedade.m01.a03'],
  },
  {
    id: 'acessibilidade-digital',
    termo: 'Acessibilidade digital',
    simples: 'Fazer sistemas que todas as pessoas consigam usar, inclusive com deficiência.',
    tecnico:
      'Projeto de sistemas conforme diretrizes como a WCAG, baseadas nos princípios perceptível, operável, compreensível e robusto, compatíveis com tecnologias assistivas.',
    aulas: ['sociedade.m01.a05'],
  },
  {
    id: 'ctfl',
    termo: 'CTFL (Certified Tester Foundation Level)',
    simples: 'Certificação de entrada em testes de software, oferecida pelo ISTQB.',
    tecnico:
      'Exame de múltipla escolha baseado no programa (syllabus) do ISTQB: 40 questões, 60 minutos e 65% para aprovação na versão 4.0. No Brasil, é aplicado pelo BSTQB.',
    aulas: ['ctfl.m01.a08'],
  },
  {
    id: 'teste-estatico',
    termo: 'Teste estático',
    simples: 'Achar defeitos examinando artefatos, sem executar o software.',
    tecnico:
      'Conjunto de revisões (feitas por pessoas) e análise estática (feita por ferramentas) aplicadas a requisitos, código e outros produtos de trabalho.',
    aulas: ['ctfl.m01.a04'],
  },
  {
    id: 'tabela-de-decisao',
    termo: 'Tabela de decisão',
    simples: 'Quadro que combina condições para mostrar as ações esperadas em cada regra.',
    tecnico:
      'Técnica de caixa-preta que lista combinações de condições e as ações resultantes; cada coluna é uma regra, e a cobertura é a proporção de regras viáveis testadas.',
    aulas: ['ctfl.m01.a05'],
  },
  {
    id: 'cobertura-de-decisao',
    termo: 'Cobertura de decisão',
    simples: 'Quanto das saídas verdadeiro e falso de cada decisão o teste percorreu.',
    tecnico:
      'Proporção de resultados de decisão executados pelos testes. Cobertura de decisão de 100% implica cobertura de instrução de 100%, mas o inverso não vale.',
    aulas: ['ctfl.m01.a06'],
  },
  {
    id: 'analise-de-risco-produto',
    termo: 'Risco de produto',
    simples:
      'Chance de o produto falhar em algo importante, combinada ao estrago que isso causaria.',
    tecnico:
      'Risco relacionado à qualidade do produto, avaliado por probabilidade e impacto e usado para priorizar e aprofundar os testes.',
    aulas: ['ctfl.m01.a07'],
  },
];
