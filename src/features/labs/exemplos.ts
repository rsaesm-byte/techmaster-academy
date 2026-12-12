export interface Exemplo {
  nome: string;
  descricao: string;
  codigo: string;
}

const CLASSE_P = 'class Pessoa {\n    String nome;\n    int idade;\n}\n';
const ANIMAL =
  'class Animal {\n    String nome;\n    void falar() {\n        System.out.println("...");\n    }\n}\n';

/** Exemplos por laboratório (a faixa de "lições" de cada um). O primeiro é o código inicial. */
export const EXEMPLOS: Record<string, Exemplo[]> = {
  variaveis: [
    {
      nome: 'Idade do próximo ano',
      descricao: 'Uma variável calculada a partir de outra.',
      codigo: 'int idade = 25;\nint proximaIdade = idade + 1;\nSystem.out.println(proximaIdade);',
    },
    {
      nome: 'Trocar dois valores',
      descricao: 'Por que precisamos de uma variável auxiliar.',
      codigo:
        'int a = 1;\nint b = 2;\nint t = a;\na = b;\nb = t;\nSystem.out.println(a);\nSystem.out.println(b);',
    },
    {
      nome: 'Operadores',
      descricao: 'Soma, multiplicação, divisão inteira e resto.',
      codigo:
        'int x = 10;\nx += 5;\nx = x * 2;\nSystem.out.println(x);\nSystem.out.println(x / 7);\nSystem.out.println(x % 7);',
    },
  ],
  condicionais: [
    {
      nome: 'Aprovado ou reprovado',
      descricao: 'Um if com else.',
      codigo:
        'int nota = 70;\nif (nota >= 60) {\n    System.out.println("Aprovado");\n} else {\n    System.out.println("Reprovado");\n}',
    },
    {
      nome: 'Faixas de nota',
      descricao: 'Vários ramos: else if.',
      codigo:
        'int nota = 75;\nif (nota >= 90) {\n    System.out.println("A");\n} else if (nota >= 70) {\n    System.out.println("B");\n} else {\n    System.out.println("C");\n}',
    },
    {
      nome: 'Par ou ímpar',
      descricao: 'O resto da divisão decide.',
      codigo:
        'int n = 7;\nif (n % 2 == 0) {\n    System.out.println("par");\n} else {\n    System.out.println("ímpar");\n}',
    },
  ],
  repeticoes: [
    {
      nome: 'Contar até 3',
      descricao: 'O laço for clássico.',
      codigo: 'for (int i = 0; i < 4; i++) {\n    System.out.println(i);\n}',
    },
    {
      nome: 'Soma acumulada',
      descricao: 'Uma variável que cresce a cada volta.',
      codigo:
        'int soma = 0;\nfor (int i = 1; i <= 5; i++) {\n    soma += i;\n}\nSystem.out.println(soma);',
    },
    {
      nome: 'While: dobrar até passar de 20',
      descricao: 'Repete enquanto a condição for verdadeira.',
      codigo: 'int n = 1;\nwhile (n < 20) {\n    n = n * 2;\n}\nSystem.out.println(n);',
    },
  ],
  objetos: [
    {
      nome: 'Duas setas, um objeto',
      descricao: 'b = a: as duas variáveis apontam para o mesmo objeto.',
      codigo: `${CLASSE_P}Pessoa a = new Pessoa();\na.nome = "Ana";\na.idade = 20;\nPessoa b = a;\nb.idade = 21;\nSystem.out.println(a.idade);`,
    },
    {
      nome: 'Dois objetos independentes',
      descricao: 'Cada new cria um objeto novo.',
      codigo: `${CLASSE_P}Pessoa a = new Pessoa();\nPessoa b = new Pessoa();\na.idade = 20;\nb.idade = 30;\nSystem.out.println(a.idade);\nSystem.out.println(b.idade);`,
    },
    {
      nome: 'Comparar com ==',
      descricao: '== compara a seta, não o conteúdo.',
      codigo: `${CLASSE_P}Pessoa a = new Pessoa();\nPessoa b = new Pessoa();\nPessoa c = a;\nSystem.out.println(a == b);\nSystem.out.println(a == c);`,
    },
  ],
  arrays: [
    {
      nome: 'Soma das notas',
      descricao: 'Percorrer o array com for.',
      codigo:
        'int[] notas = {7, 4, 9};\nint soma = 0;\nfor (int i = 0; i < notas.length; i++) {\n    soma += notas[i];\n}\nSystem.out.println(soma);',
    },
    {
      nome: 'Maior valor',
      descricao: 'Guardar o maior encontrado até agora.',
      codigo:
        'int[] v = {3, 8, 5};\nint maior = v[0];\nfor (int i = 1; i < v.length; i++) {\n    if (v[i] > maior) {\n        maior = v[i];\n    }\n}\nSystem.out.println(maior);',
    },
    {
      nome: 'Dobrar cada posição',
      descricao: 'Escrever no array dentro do laço.',
      codigo:
        'int[] v = {1, 2, 3};\nfor (int i = 0; i < v.length; i++) {\n    v[i] = v[i] * 2;\n}\nSystem.out.println(v[2]);',
    },
  ],
  metodos: [
    {
      nome: 'Dobro',
      descricao: 'Um método com parâmetro e retorno.',
      codigo:
        'static int dobro(int n) {\n    int r = n * 2;\n    return r;\n}\nint a = 5;\nint b = dobro(a);\nSystem.out.println(b);',
    },
    {
      nome: 'Um método chama outro',
      descricao: 'A pilha de chamadas cresce.',
      codigo:
        'static int dobro(int n) {\n    return n * 2;\n}\nstatic int quadruplo(int n) {\n    return dobro(dobro(n));\n}\nSystem.out.println(quadruplo(3));',
    },
  ],
  recursao: [
    {
      nome: 'Fatorial',
      descricao: 'O método chama a si mesmo.',
      codigo:
        'static int fatorial(int n) {\n    if (n <= 1) {\n        return 1;\n    }\n    return n * fatorial(n - 1);\n}\nSystem.out.println(fatorial(4));',
    },
    {
      nome: 'Soma de 1 a n',
      descricao: 'Caso base e passo recursivo.',
      codigo:
        'static int soma(int n) {\n    if (n <= 0) {\n        return 0;\n    }\n    return n + soma(n - 1);\n}\nSystem.out.println(soma(4));',
    },
  ],
  excecoes: [
    {
      nome: 'Divisão por zero',
      descricao: 'try, catch e finally.',
      codigo:
        'static int dividir(int a, int b) {\n    return a / b;\n}\ntry {\n    int r = dividir(10, 0);\n    System.out.println(r);\n} catch (ArithmeticException e) {\n    System.out.println("Erro: " + e.getMessage());\n} finally {\n    System.out.println("fim");\n}',
    },
    {
      nome: 'Lançar a própria exceção',
      descricao: 'throw new ... com mensagem.',
      codigo:
        'static int idade(int n) {\n    if (n < 0) {\n        throw new IllegalArgumentException("idade negativa");\n    }\n    return n;\n}\ntry {\n    System.out.println(idade(-1));\n} catch (IllegalArgumentException e) {\n    System.out.println(e.getMessage());\n}',
    },
  ],
  heranca: [
    {
      nome: 'Cachorro é um Animal',
      descricao: 'Variável Animal, objeto Cachorro.',
      codigo: `${ANIMAL}class Cachorro extends Animal {\n    void falar() {\n        System.out.println("Au au");\n    }\n}\nAnimal a = new Cachorro();\na.nome = "Rex";\na.falar();`,
    },
    {
      nome: 'Herdando sem sobrescrever',
      descricao: 'O método do pai é usado como está.',
      codigo: `${ANIMAL}class Peixe extends Animal {\n}\nAnimal a = new Peixe();\na.falar();`,
    },
    {
      nome: 'super.falar()',
      descricao: 'O filho reaproveita o método do pai.',
      codigo: `${ANIMAL}class Gato extends Animal {\n    void falar() {\n        super.falar();\n        System.out.println("Miau");\n    }\n}\nAnimal a = new Gato();\na.falar();`,
    },
  ],
  interfaces: [
    {
      nome: 'Cachorro cumpre o contrato',
      descricao: 'Uma interface e uma classe que a implementa.',
      codigo:
        'interface Falante {\n    void falar();\n}\nclass Cachorro implements Falante {\n    void falar() {\n        System.out.println("Au au");\n    }\n}\nFalante f = new Cachorro();\nf.falar();',
    },
    {
      nome: 'Uma variável, várias classes',
      descricao: 'A mesma variável aceita qualquer implementação.',
      codigo:
        'interface Falante {\n    void falar();\n}\nclass Cachorro implements Falante {\n    void falar() {\n        System.out.println("Au au");\n    }\n}\nclass Pato implements Falante {\n    void falar() {\n        System.out.println("Quack");\n    }\n}\nFalante f = new Cachorro();\nf.falar();\nf = new Pato();\nf.falar();',
    },
  ],
  gc: [
    {
      nome: 'Troca de seta',
      descricao: 'a = b deixa o primeiro objeto sem referência.',
      codigo:
        'class Pessoa {\n    String nome;\n}\nPessoa a = new Pessoa();\nPessoa b = new Pessoa();\na = b;\nSystem.gc();',
    },
    {
      nome: 'Apelido mantém vivo',
      descricao: 'Enquanto houver uma seta, o objeto é alcançável.',
      codigo:
        'class Pessoa {\n    String nome;\n}\nPessoa a = new Pessoa();\nPessoa b = a;\na = null;\nSystem.gc();',
    },
    {
      nome: 'Tudo null',
      descricao: 'Sem nenhuma referência, o objeto fica elegível.',
      codigo:
        'class Pessoa {\n    String nome;\n}\nPessoa a = new Pessoa();\nPessoa b = a;\na = null;\nb = null;\nSystem.gc();',
    },
  ],
  eventloop: [
    {
      nome: 'Timer contra promessa',
      descricao: 'Microtarefas vencem tarefas.',
      codigo:
        'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");',
    },
    {
      nome: 'Timers com tempos diferentes',
      descricao: 'Quem vence primeiro sai primeiro.',
      codigo:
        'setTimeout(() => console.log("lento"), 100);\nsetTimeout(() => console.log("rapido"), 10);\nconsole.log("agora");',
    },
    {
      nome: 'Promessas encadeadas',
      descricao: 'Cada .then espera o anterior terminar.',
      codigo:
        'Promise.resolve().then(() => console.log("1")).then(() => console.log("3"));\nqueueMicrotask(() => console.log("2"));\nconsole.log("0");',
    },
    {
      nome: 'Promessa dentro de timer',
      descricao: 'Microtarefas rodam antes da próxima tarefa.',
      codigo:
        'setTimeout(() => { console.log("t1"); Promise.resolve().then(() => console.log("m")); }, 0);\nsetTimeout(() => console.log("t2"), 0);',
    },
  ],
  http: [
    {
      nome: 'GET lista',
      descricao: 'Pedir todos os produtos.',
      codigo: 'GET /produtos HTTP/1.1\nHost: api.loja.test\nAccept: application/json',
    },
    {
      nome: 'POST criar',
      descricao: 'Enviar um JSON e criar um recurso.',
      codigo:
        'POST /produtos HTTP/1.1\nHost: api.loja.test\nContent-Type: application/json\n\n{"nome": "Lápis", "preco": 2}',
    },
    {
      nome: 'DELETE (com token)',
      descricao: 'Apagar exige o cabeçalho Authorization.',
      codigo: 'DELETE /produtos/1 HTTP/1.1\nHost: api.loja.test\nAuthorization: Bearer segredo123',
    },
    {
      nome: 'Sem Host',
      descricao: 'O servidor recusa: 400.',
      codigo: 'GET /produtos HTTP/1.1',
    },
  ],
  ponteiros: [
    {
      nome: 'Escrever pelo ponteiro',
      descricao: '*p muda a variável apontada.',
      codigo: 'int x = 10;\nint* p = &x;\n*p = 20;\nstd::cout << x;',
    },
    {
      nome: 'Dois ponteiros, um alvo',
      descricao: 'Aliasing: p e q enxergam a mesma variável.',
      codigo: 'int a = 5;\nint* p = &a;\nint* q = p;\n*q = 9;\nstd::cout << *p;',
    },
    {
      nome: 'Trocar o alvo',
      descricao: 'O ponteiro muda de variável; os ints ficam como estão.',
      codigo: 'int a = 1;\nint b = 2;\nint* p = &a;\nstd::cout << *p;\np = &b;\nstd::cout << *p;',
    },
    {
      nome: 'Erro: nullptr',
      descricao: 'Desreferenciar nullptr derruba o programa.',
      codigo: 'int x = 1;\nint* p = nullptr;\nstd::cout << *p;',
    },
  ],
  heapcpp: [
    {
      nome: 'new e delete certinhos',
      descricao: 'Aloca, usa, libera e zera o ponteiro.',
      codigo: 'int* p = new int(5);\nstd::cout << *p;\ndelete p;\np = nullptr;',
    },
    {
      nome: 'Esqueceu o delete',
      descricao: 'Vazamento de memória: o bloco nunca volta.',
      codigo: 'int* p = new int(10);\nstd::cout << *p;',
    },
    {
      nome: 'Perdeu o único ponteiro',
      descricao: 'Reatribuir p deixa o primeiro bloco órfão.',
      codigo: 'int* p = new int(1);\np = new int(2);\nstd::cout << *p;\ndelete p;',
    },
    {
      nome: 'Erro: ponteiro pendurado',
      descricao: 'Usar o bloco depois do delete.',
      codigo: 'int* p = new int(3);\ndelete p;\nstd::cout << *p;',
    },
    {
      nome: 'Erro: delete duplo',
      descricao: 'Liberar o mesmo bloco duas vezes.',
      codigo: 'int* p = new int(3);\nint* q = p;\ndelete p;\ndelete q;',
    },
  ],
  raii: [
    {
      nome: 'unique_ptr libera sozinho',
      descricao: 'O bloco termina e a memória volta, sem delete.',
      codigo: '{\n    std::unique_ptr<int> p = std::make_unique<int>(5);\n    std::cout << *p;\n}',
    },
    {
      nome: 'Ponteiro comum vaza',
      descricao: 'O mesmo código com new: o bloco do heap fica órfão.',
      codigo: '{\n    int* p = new int(5);\n    std::cout << *p;\n}',
    },
    {
      nome: 'Transferir a posse com move',
      descricao: 'Só um dono por vez: a origem vira nullptr.',
      codigo:
        '{\n    std::unique_ptr<int> a = std::make_unique<int>(1);\n    std::unique_ptr<int> b = std::move(a);\n    std::cout << *b;\n}',
    },
    {
      nome: 'reset() libera na hora',
      descricao: 'Liberar antes do fim do bloco.',
      codigo:
        '{\n    std::unique_ptr<int> p = std::make_unique<int>(8);\n    std::cout << *p;\n    p.reset();\n}',
    },
    {
      nome: 'Erro: copiar unique_ptr',
      descricao: 'Não compila em C++ de verdade: só um dono.',
      codigo:
        '{\n    std::unique_ptr<int> a = std::make_unique<int>(1);\n    std::unique_ptr<int> b = a;\n}',
    },
    {
      nome: 'Erro: usar depois do move',
      descricao: 'A origem do move ficou vazia (nullptr).',
      codigo:
        '{\n    std::unique_ptr<int> a = std::make_unique<int>(1);\n    std::unique_ptr<int> b = std::move(a);\n    std::cout << *a;\n}',
    },
  ],
  phishing: [
    { nome: 'Conta bloqueada', descricao: 'Um e-mail "do banco" com urgência.', codigo: 'banco' },
    { nome: 'Extrato mensal', descricao: 'Um aviso comum e legítimo.', codigo: 'extrato' },
    { nome: 'Folha de pagamento', descricao: 'Um "RH" com anexo.', codigo: 'rh' },
  ],
  buscalinear: [
    {
      nome: 'Achar o 20 (3 comparações)',
      descricao: 'O exemplo clássico: o alvo está na posição 3.',
      codigo: '12, 7, 20, 4\n20',
    },
    {
      nome: 'Achar logo no começo',
      descricao: 'Melhor caso: 1 comparação, mesmo com vetor grande.',
      codigo: '9, 14, 3, 8, 21, 6\n9',
    },
    {
      nome: 'Pior caso: só no fim',
      descricao: 'O alvo está na última posição: uma comparação por elemento.',
      codigo: '3, 8, 1, 9, 5\n5',
    },
    {
      nome: 'Alvo ausente',
      descricao: 'Sem o alvo, a busca precisa olhar todos os elementos.',
      codigo: '12, 7, 20, 4\n99',
    },
    {
      nome: 'Vetor vazio',
      descricao: 'Nada para comparar: 0 comparações e "não encontrou".',
      codigo: '\n5',
    },
    {
      nome: 'Erro: texto no vetor',
      descricao: 'O vetor aceita só números inteiros.',
      codigo: '12, sete, 20\n20',
    },
  ],
  ad: [
    {
      nome: 'Liberar máquina bloqueada',
      descricao: 'O processo completo: Bloqueio → Realocação → SP.',
      codigo: 'mover PC-0231 Realocacao\nunidade mover PC-0231 SP\ngpo PC-0231',
    },
    {
      nome: 'Ver políticas herdadas',
      descricao: 'Compare o que SP e RJ recebem da OU de cima.',
      codigo: 'gpo PC-0105\ngpo PC-0310',
    },
    {
      nome: 'Bloquear uma máquina',
      descricao: 'Ao entrar na OU Bloqueio, a máquina ganha "Bloquear logon".',
      codigo: 'mover PC-0105 Bloqueio\ngpo PC-0105',
    },
    {
      nome: 'Erro: pular a Realocação',
      descricao: 'O Suporte não leva da Bloqueio direto para a unidade.',
      codigo: 'mover PC-0231 SP',
    },
    {
      nome: 'Erro: papel errado',
      descricao: 'Da Realocação para a unidade quem move é o TI da unidade.',
      codigo: 'mover PC-0231 Realocacao\nmover PC-0231 SP',
    },
  ],
  subredes: [
    {
      nome: 'Dividir em 4 (/26)',
      descricao: 'Dois bits emprestados: 4 sub-redes de 62 equipamentos.',
      codigo: '192.168.10.0/24\n26',
    },
    {
      nome: 'Dividir em 2 (/25)',
      descricao: 'Um bit emprestado: 2 sub-redes de 126 equipamentos.',
      codigo: '192.168.10.0/24\n25',
    },
    {
      nome: 'Dividir em 8 (/27)',
      descricao: 'Três bits emprestados: 8 sub-redes de 30 equipamentos.',
      codigo: '192.168.10.0/24\n27',
    },
    {
      nome: 'Rede grande: /16 em /20',
      descricao: 'Uma 10.1.0.0/16 em 16 sub-redes de 4.094 equipamentos.',
      codigo: '10.1.0.0/16\n20',
    },
    {
      nome: 'Erro: prefixo menor que o original',
      descricao: 'Dividir exige prefixo MAIOR; /22 numa /24 não faz sentido.',
      codigo: '192.168.10.0/24\n22',
    },
  ],
  hash: [
    {
      nome: 'Vazamento sem sal',
      descricao: 'Hashes iguais denunciam senhas iguais.',
      codigo: 'qwerty\nsem',
    },
    {
      nome: 'Com sal',
      descricao: 'Cada conta ganha um hash próprio, mas senha fraca ainda cai.',
      codigo: 'qwerty\nsal',
    },
    {
      nome: 'Senha forte com sal',
      descricao: 'A Dani passa a resistir ao dicionário.',
      codigo: 'Gato-Azul-Pula-7!\nsal',
    },
    {
      nome: 'Frase longa sem sal',
      descricao: 'Resiste, mas ana e caio continuam repetidos.',
      codigo: 'cafe com leite no domingo\nsem',
    },
  ],
  injecao: [
    {
      nome: 'Login normal',
      descricao: 'Usuário e senha certos: nada de estranho.',
      codigo: 'ana\nana123',
    },
    {
      nome: "Truque do ' OR '1'='1",
      descricao: 'A condição vira sempre verdadeira.',
      codigo: "ana\nx' OR '1'='1",
    },
    {
      nome: 'Comentário que corta a senha',
      descricao: 'O -- faz o banco ignorar o resto.',
      codigo: "admin'--\nqualquer",
    },
    {
      nome: 'Aspas soltas',
      descricao: 'Quebra a sintaxe e denuncia a falha.',
      codigo: "ana'\nx",
    },
  ],
  git: [
    {
      nome: 'Merge fast-forward',
      descricao: 'Só um ramo andou: o merge apenas avança a etiqueta.',
      codigo:
        'git init\ntouch a.txt\ngit add a.txt\ngit commit -m "primeiro"\ngit switch -c feature\ntouch b.txt\ngit add b.txt\ngit commit -m "segundo"\ngit switch main\ngit merge feature',
    },
    {
      nome: 'Merge com divergência',
      descricao: 'Os dois ramos ganham commits: nasce um commit de merge.',
      codigo:
        'git init\ntouch a.txt\ngit add a.txt\ngit commit -m "base"\ngit switch -c feature\ntouch b.txt\ngit add b.txt\ngit commit -m "da feature"\ngit switch main\ntouch c.txt\ngit add c.txt\ngit commit -m "do main"\ngit merge feature',
    },
    {
      nome: 'Ramo sem merge',
      descricao: 'O commit fica só no ramo; o main não o enxerga.',
      codigo:
        'git init\ntouch a.txt\ngit add a.txt\ngit commit -m "base"\ngit branch teste\ngit switch teste\ntouch x.txt\ngit add x.txt\ngit commit -m "so no teste"\ngit switch main\ngit log',
    },
  ],
  estruturas: [
    {
      nome: 'LIFO contra FIFO',
      descricao: 'A pilha e a fila recebem os mesmos itens.',
      codigo:
        'Stack<Integer> pilha = new Stack<>();\nQueue<Integer> fila = new LinkedList<>();\npilha.push(1);\npilha.push(2);\npilha.push(3);\nfila.add(1);\nfila.add(2);\nfila.add(3);\nSystem.out.println(pilha.pop());\nSystem.out.println(fila.poll());',
    },
    {
      nome: 'Fila de atendimento',
      descricao: 'Quem chega primeiro é atendido primeiro.',
      codigo:
        'Queue<Integer> fila = new LinkedList<>();\nfila.add(101);\nfila.add(102);\nfila.add(103);\nSystem.out.println(fila.poll());\nSystem.out.println(fila.peek());\nSystem.out.println(fila.size());',
    },
    {
      nome: 'Desfazer com pilha',
      descricao: 'O último passo é o primeiro a ser desfeito.',
      codigo:
        'Stack<Integer> desfazer = new Stack<>();\ndesfazer.push(10);\ndesfazer.push(20);\nSystem.out.println(desfazer.pop());\nSystem.out.println(desfazer.isEmpty());',
    },
  ],
};
