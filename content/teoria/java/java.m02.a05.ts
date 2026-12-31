import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m02.a05',
  resumo:
    'Java POO: enums com atributos e métodos, records, pacotes e imports, organização de projeto, tipos selados, classes aninhadas e modelagem de domínio com tipos que não permitem valores inválidos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tipos para o domínio',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Bons programas usam **tipos que expressam o problema**. Em vez de `String status` aceitando qualquer texto, um **enum** lista os valores possíveis. Em vez de uma classe cheia de getters e `equals`, um **record** declara um **portador de dados** em uma linha. E os **pacotes** organizam as classes em uma estrutura clara. Esses recursos tornam o código mais seguro (o compilador recusa o inválido) e mais curto.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um enum é um **menu fechado**: o garçom só aceita pedidos que estão no cardápio. Um record é uma **ficha de cadastro** preenchida: guarda dados e não muda.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public enum Status { ABERTO, EM_ATENDIMENTO, FECHADO }\n\npublic record Chamado(int id, String titulo, Status status) { }\n\nChamado c = new Chamado(1, "Rede lenta", Status.ABERTO);\nSystem.out.println(c);                 // Chamado[id=1, titulo=Rede lenta, status=ABERTO]\nSystem.out.println(c.titulo());        // acessor gerado automaticamente',
              legenda:
                'O record gera construtor, acessores, `equals`, `hashCode` e `toString` automaticamente.',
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
          titulo: 'Enums',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public enum Prioridade {\n    BAIXA(72), MEDIA(24), ALTA(8), CRITICA(1);\n\n    private final int prazoHoras;\n    Prioridade(int prazoHoras) { this.prazoHoras = prazoHoras; }\n\n    public int getPrazoHoras() { return prazoHoras; }\n    public boolean exigePlantao() { return this == CRITICA; }\n}\n\nPrioridade p = Prioridade.valueOf("ALTA");       // de texto para enum\nfor (Prioridade x : Prioridade.values()) { }     // percorre todas\nswitch (p) {\n    case CRITICA, ALTA -> System.out.println("Urgente");\n    default -> System.out.println("Normal");\n}',
              legenda:
                'Um enum é uma classe com um conjunto **fixo** de instâncias, que pode ter atributos, construtor e métodos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Detalhe'],
              linhas: [
                ['`values()`', 'array com todas as constantes'],
                ['`valueOf(String)`', 'converte texto; lança exceção se não existir'],
                ['`name()` e `ordinal()`', 'nome e posição (evite depender do `ordinal`)'],
                ['`EnumMap` / `EnumSet`', 'coleções muito eficientes para enums'],
                ['comparação', 'pode usar `==`'],
              ],
            },
          ],
        },
        {
          titulo: 'Records',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public record Ponto(double x, double y) {\n    public Ponto {                                   // construtor compacto: validação\n        if (Double.isNaN(x) || Double.isNaN(y)) throw new IllegalArgumentException("NaN");\n    }\n    public double distanciaDe(Ponto o) {\n        return Math.hypot(x - o.x, y - o.y);\n    }\n    public static Ponto origem() { return new Ponto(0, 0); }\n}',
              legenda:
                'Records são **imutáveis**, podem ter métodos, construtores compactos e membros `static`, mas não estendem outras classes.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Use record para...', 'Use classe para...'],
              linhas: [
                ['dados simples e imutáveis', 'objetos com comportamento e estado mutável'],
                [
                  'DTOs, respostas de API, chaves de mapa',
                  'entidades com identidade e ciclo de vida',
                ],
                ['valores (CPF, Dinheiro, Coordenada)', 'classes com muita lógica interna'],
              ],
            },
          ],
        },
        {
          titulo: 'Pacotes e imports',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Detalhe'],
              linhas: [
                ['`package br.com.empresa.chamados;`', 'primeira linha: onde a classe mora'],
                ['estrutura de pastas', 'segue o nome do pacote (`br/com/empresa/chamados/`)'],
                ['`import java.util.List;`', 'traz uma classe de outro pacote'],
                ['`import java.util.*;`', 'todas as classes do pacote (menos recomendado)'],
                ['`import static java.lang.Math.*;`', 'importa membros estáticos'],
                ['`java.lang`', 'importado automaticamente (`String`, `Math`...)'],
                ['nome reverso de domínio', 'evita colisão: `com.empresa.projeto`'],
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
          titulo: 'Modelando com tipos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public sealed interface Pagamento permits Cartao, Pix, Boleto { }\npublic record Cartao(String final4, int parcelas) implements Pagamento { }\npublic record Pix(String chave) implements Pagamento { }\npublic record Boleto(String codigoBarras) implements Pagamento { }\n\nstatic String descrever(Pagamento p) {\n    return switch (p) {                                        // o compilador confere todos os casos\n        case Cartao c  -> "Cartão final " + c.final4() + " em " + c.parcelas() + "x";\n        case Pix x     -> "Pix para " + x.chave();\n        case Boleto b  -> "Boleto " + b.codigoBarras();\n    };\n}',
              legenda:
                'Com `sealed`, o `switch` não precisa de `default`, e o compilador avisa se esquecermos de um novo tipo de pagamento.',
            },
          ],
        },
        {
          titulo: 'Estrutura de um projeto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'src/main/java/br/com/empresa/chamados/\n    modelo/        Chamado.java, Status.java, Prioridade.java\n    servico/       ServicoChamados.java\n    repositorio/   RepositorioChamados.java\n    app/           Principal.java\nsrc/test/java/br/com/empresa/chamados/\n    servico/       ServicoChamadosTest.java',
              legenda:
                'Organize por responsabilidade (modelo, serviço, repositório) ou por funcionalidade; o importante é ser consistente.',
            },
          ],
        },
        {
          titulo: 'Como pensar nos tipos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Procure `String` e `int` "mágicos"',
                  texto: 'Status, tipo, perfil: candidatos a enum.',
                },
                {
                  titulo: 'Procure grupos de dados que andam juntos',
                  texto: 'Rua, cidade, CEP: candidatos a record.',
                },
                {
                  titulo: 'Dê nomes do domínio',
                  texto: '`Cpf`, `Dinheiro`, `Email` dizem mais que `String` e `double`.',
                },
                {
                  titulo: 'Valide na criação',
                  texto: 'O construtor do record impede valores inválidos.',
                },
                {
                  titulo: 'Agrupe em pacotes coerentes',
                  texto: 'Evite dependências circulares entre pacotes.',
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
                'Em projetos reais, enums e records aparecem em todo lugar: status de pedidos, perfis de usuário, respostas de APIs, objetos de transferência de dados. O benefício é prático: menos código repetitivo, menos bugs de digitação e revisões mais rápidas. A estrutura de pacotes, por sua vez, é a primeira coisa que você vê ao abrir um projeto desconhecido: uma organização clara reduz muito o tempo para entender onde cada coisa fica.',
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
                '**Guardar o `ordinal()` do enum no banco:** reordenar as constantes corrompe os dados. Grave o **nome**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`valueOf` com texto inválido:** lança `IllegalArgumentException`. Valide ou capture.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Enum com `switch` sem tratar novos valores:** ao adicionar uma constante, esquecemos de atualizar. Prefira `switch` com expressão (o compilador avisa).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Records com atributos mutáveis** (listas, arrays): a imutabilidade é só superficial. Copie na criação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Pacotes gigantes** com tudo junto, ou **ciclos** entre pacotes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Nome de pacote diferente da pasta:** o compilador reclama de classes "não encontradas".',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Record não é entidade de banco** com identidade mutável; para JPA e frameworks que precisam de construtor vazio e setters, use classes.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um sistema guardava o status do pedido como `String` e já havia gravado "cancelado", "Cancelado" e "CANCELADO". Relatórios contavam três grupos diferentes. A equipe criou um enum `StatusPedido`, migrou os dados com uma consulta de normalização e passou a usar o enum no código e como `STRING` no banco (mapeamento do JPA). O compilador passou a barrar valores inventados, e o relatório voltou a bater.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que o compilador gera',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **enum** é compilado como uma classe `final` que estende `java.lang.Enum`, com um objeto estático para cada constante, criado uma única vez; por isso `==` funciona e a serialização é segura. Um **record** é compilado como uma classe `final` que estende `java.lang.Record`, com campos `private final`, construtor canônico, acessores e implementações de `equals`, `hashCode` e `toString` baseadas em **todos** os componentes. Entender isso evita surpresas: um record não pode herdar de outra classe, e dois records com os mesmos valores são `equals`.',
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
                ['Enum', 'conjunto fixo de valores, com campos e métodos'],
                ['Record', 'dados imutáveis em uma linha'],
                ['`sealed`', 'conjunto fechado de subtipos'],
                ['Pacote', 'organiza e evita colisão de nomes'],
                ['`import`', 'traz classes de outros pacotes'],
                ['Tipos de domínio', 'tornam o inválido impossível'],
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
                  'Quando usar um enum?',
                  'quando os valores possíveis são um conjunto fixo e conhecido',
                ],
                [
                  'O que um record gera automaticamente?',
                  'construtor, acessores, equals, hashCode e toString',
                ],
                [
                  'Por que não gravar `ordinal()` no banco?',
                  'reordenar o enum corrompe os dados; grave o nome',
                ],
                [
                  'O que garante o `sealed` em um `switch`?',
                  'que todos os subtipos foram tratados',
                ],
                ['Para que servem os pacotes?', 'organizar classes e evitar conflitos de nomes'],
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
                'Próxima aula: **Java: exceções e try-with-resources**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
