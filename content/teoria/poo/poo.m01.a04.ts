import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'poo.m01.a04',
  resumo:
    'Polimorfismo e interfaces: mesmo comando, comportamentos diferentes, duck typing, interfaces e classes abstratas, programar para a interface, sobrecarga x sobrescrita e princípio da substituição.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um comando, vários comportamentos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Polimorfismo** (do grego, "muitas formas") significa que **o mesmo comando pode se comportar de modo diferente conforme o objeto** que o recebe. Você manda `forma.area()` sem precisar saber se é círculo ou retângulo: cada um calcula do seu jeito. O código que **usa** os objetos fica simples e não precisa ser alterado quando surge um novo tipo.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um **controle remoto universal**: o botão "ligar" funciona na TV, no ar-condicionado e no som, e cada aparelho faz o que lhe cabe. Quem aperta o botão não precisa conhecer os detalhes de cada um.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Polimorfismo', texto: 'Mesma mensagem, respostas diferentes.' },
                {
                  termo: 'Interface',
                  texto: 'Contrato: lista de métodos que um tipo promete oferecer.',
                },
                {
                  termo: 'Duck typing',
                  texto: '"Se anda e grasna como pato, é pato": basta ter os métodos.',
                },
                {
                  termo: 'Programar para a interface',
                  texto: 'Depender do contrato, não da classe concreta.',
                },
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
          titulo: 'Polimorfismo na prática',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from abc import ABC, abstractmethod\n\nclass Notificador(ABC):                      # interface (contrato)\n    @abstractmethod\n    def enviar(self, destino, mensagem): ...\n\nclass Email(Notificador):\n    def enviar(self, destino, mensagem):\n        print(f"[e-mail] para {destino}: {mensagem}")\n\nclass SMS(Notificador):\n    def enviar(self, destino, mensagem):\n        print(f"[sms] para {destino}: {mensagem}")\n\nclass Teams(Notificador):\n    def enviar(self, destino, mensagem):\n        print(f"[teams] para {destino}: {mensagem}")\n\ndef avisar(canais, destino, texto):          # não sabe qual canal é cada um\n    for canal in canais:\n        canal.enviar(destino, texto)\n\navisar([Email(), SMS(), Teams()], "ana", "Seu chamado foi fechado")',
              legenda: 'Para acrescentar o WhatsApp, cria-se uma nova classe; `avisar` não muda.',
            },
          ],
        },
        {
          titulo: 'Formas de polimorfismo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Como funciona', 'Exemplo'],
              linhas: [
                [
                  'Por sobrescrita (subtipo)',
                  'filhas redefinem método da base',
                  '`Gerente.pagamento()`',
                ],
                [
                  'Por interface',
                  'classes diferentes cumprem o mesmo contrato',
                  '`Email` e `SMS` implementam `enviar`',
                ],
                ['Duck typing', 'basta ter o método, sem declarar interface', 'Python, JavaScript'],
                [
                  'Sobrecarga (overload)',
                  'mesmo nome, parâmetros diferentes',
                  'Java e C#; em Python, usa-se valores padrão',
                ],
                [
                  'Paramétrico (genéricos)',
                  'código que funciona para qualquer tipo',
                  '`List<T>`, `list[int]`',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Sobrescrita** troca o comportamento herdado (decidido na execução). **Sobrecarga** são várias versões do mesmo nome (decidida na compilação, em linguagens que a suportam). Não confunda.',
            },
          ],
        },
        {
          titulo: 'Interface x classe abstrata',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Interface', 'Classe abstrata'],
              linhas: [
                ['conteúdo', 'só o contrato (métodos sem corpo)', 'contrato + código comum'],
                [
                  'herança',
                  'uma classe pode implementar várias',
                  'em Java e C#, herda-se de uma só',
                ],
                ['estado (atributos)', 'em geral não tem', 'pode ter'],
                [
                  'quando usar',
                  'capacidades ("pode ser enviado", "pode ser comparado")',
                  'família de classes com código em comum',
                ],
              ],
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
          titulo: 'Duck typing em ação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Impressora:\n    def exportar(self, dados):\n        print("Imprimindo:", dados)\n\nclass ArquivoCSV:\n    def exportar(self, dados):\n        print("Gravando CSV:", ",".join(map(str, dados)))\n\ndef relatorio(destino, dados):\n    destino.exportar(dados)       # basta ter o método exportar\n\nrelatorio(Impressora(), [1, 2, 3])\nrelatorio(ArquivoCSV(), [1, 2, 3])',
              legenda:
                'Sem herança nem interface declarada, funciona por ter o método. Prático, mas os erros só aparecem na execução.',
            },
          ],
        },
        {
          titulo: 'Substituir sem surpresas (princípio de Liskov)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma filha deve poder **substituir** a base sem quebrar o código que a usa. Se `avisar()` espera um `Notificador` e recebe um `SMS`, nada deve dar errado. Isso exige que as filhas **respeitem o contrato**: não lançar erros inesperados, não exigir condições mais rígidas, não devolver resultados incompatíveis. Se uma subclasse precisa dizer "esse método eu não suporto", provavelmente a hierarquia está errada.',
            },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o contrato',
                  texto: 'Quais métodos e que garantias o tipo oferece.',
                },
                {
                  titulo: 'Escreva o código que usa o contrato',
                  texto: 'Sem testar o tipo concreto (`isinstance`) a cada passo.',
                },
                {
                  titulo: 'Implemente variações',
                  texto: 'Cada classe cumpre o contrato do seu jeito.',
                },
                {
                  titulo: 'Teste todas com o mesmo teste',
                  texto:
                    'Um conjunto de testes para a interface vale para todas as implementações.',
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
                'Polimorfismo é o que permite **trocar peças sem reescrever o sistema**: mudar o banco de dados, o provedor de e-mail ou a forma de pagamento. Também facilita os **testes**: em vez do serviço real (que envia e-mails de verdade), usa-se um falso que apenas registra as chamadas. Por isso você encontrará interfaces em quase toda arquitetura profissional, de aplicações .NET e Java a serviços em Python.',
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
                '**Cadeias de `if tipo == ...`** no lugar de polimorfismo: cada novo tipo exige mexer em vários lugares.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Subclasse que quebra o contrato**, lançando `NotImplementedError` em métodos herdados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Interfaces gigantes**, obrigando classes a implementar métodos que não usam. Prefira várias interfaces pequenas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar em duck typing sem testes:** um nome de método errado só falha na execução.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Abstração demais:** não crie interface para algo que só terá uma implementação previsível; acrescente quando a variação aparecer.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um sistema calcula o frete por transportadora. A primeira versão tinha um `if` por empresa dentro da função de cálculo. A cada nova transportadora, mexia-se em uma função grande e arriscada. Refatorando, criou-se a interface `Frete` com `calcular(pedido)`, e uma classe por transportadora. Acrescentar uma nova passou a significar criar um arquivo e registrá-la, sem tocar nas existentes, o que reduziu bugs e facilitou testes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: despacho dinâmico',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em `canal.enviar(...)`, o programa só sabe, na hora da execução, qual classe é o `canal`. Ele consulta a **tabela de métodos** da classe real do objeto (em linguagens como Java e C#, chamada de *vtable*) e invoca a versão correta. É o **despacho dinâmico**, que torna o polimorfismo possível. O custo é pequeno e, para a imensa maioria das aplicações, irrelevante frente ao ganho de flexibilidade.',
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
                ['Polimorfismo', 'mesma chamada, comportamentos diferentes'],
                ['Interface', 'contrato de métodos'],
                ['Duck typing', 'basta ter o método'],
                ['Sobrescrita x sobrecarga', 'redefinir x várias versões do nome'],
                ['Liskov', 'a filha substitui a base sem surpresas'],
                ['Evite', 'cadeias de `if tipo`'],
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
                  'O que é polimorfismo?',
                  'o mesmo comando se comporta diferente conforme o objeto',
                ],
                ['Para que serve uma interface?', 'definir um contrato que várias classes cumprem'],
                ['O que é duck typing?', 'usar o objeto pelo que ele faz, não pelo tipo declarado'],
                [
                  'Qual a diferença entre sobrescrita e sobrecarga?',
                  'sobrescrita redefine na filha; sobrecarga são versões com parâmetros diferentes',
                ],
                [
                  'Como o polimorfismo ajuda nos testes?',
                  'permite trocar o serviço real por um falso',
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
                'Próxima aula: **Composição e bom projeto**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
