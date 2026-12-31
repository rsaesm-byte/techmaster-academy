import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m03.a05',
  resumo:
    'Java: String imutável, StringBuilder, métodos de texto, formatação, text blocks, API java.time (LocalDate, LocalDateTime, Duration, Period, ZonedDateTime), formatação de datas, e Optional para representar ausência de valor.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Texto, tempo e ausência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Três assuntos aparecem em quase todo sistema: **texto** (nomes, mensagens, arquivos), **tempo** (prazos, vencimentos, fusos) e **ausência de valor** (campos opcionais, buscas sem resultado). Java traz soluções modernas para cada um: a classe `String` e o `StringBuilder`, a API `java.time` e a classe `Optional`.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '`String` é uma **etiqueta impressa**: não se altera, se imprime outra. `StringBuilder` é a **lousa**, onde você escreve e apaga até ficar pronto. `Optional` é uma **caixa que pode estar vazia**, e que obriga você a olhar dentro antes de usar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Necessidade', 'Classe'],
              linhas: [
                ['texto imutável', '`String`'],
                ['montar texto em partes', '`StringBuilder`'],
                ['data (sem hora)', '`LocalDate`'],
                ['data e hora (sem fuso)', '`LocalDateTime`'],
                ['instante com fuso', '`ZonedDateTime`, `Instant`'],
                ['intervalo em dias/meses', '`Period`'],
                ['intervalo em horas/minutos', '`Duration`'],
                ['valor que pode faltar', '`Optional<T>`'],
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
          titulo: 'Strings',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'String s = "  Chamado #42: Rede lenta  ";\ns.trim();                         // "Chamado #42: Rede lenta" (strip() é o moderno)\ns.length();\ns.toUpperCase();\ns.contains("Rede");               // true\ns.replace("lenta", "caiu");\ns.substring(2, 9);                // do índice 2 ao 8\n"a,b,c".split(",");               // ["a", "b", "c"]\nString.join(" | ", "a", "b");     // "a | b"\n"abc".equals("ABC");              // false  | equalsIgnoreCase -> true\n" ".isBlank();                    // true\n"ha".repeat(3);                   // "hahaha"\nString.format("R$ %,.2f", 1234.5);    // "R$ 1.234,50" (conforme o idioma)\n\nString json = """\n    {\n      "id": 42,\n      "titulo": "Rede lenta"\n    }\n    """;                          // text block: várias linhas sem escapes',
              legenda:
                '`String` é **imutável**: todo método devolve uma nova `String`; a original não muda.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Use', 'Motivo'],
              linhas: [
                ['concatenar poucas vezes', '`+`', 'legível; o compilador otimiza'],
                [
                  'concatenar em laço',
                  '`StringBuilder`',
                  'evita criar milhares de Strings intermediárias',
                ],
                ['comparar', '`equals`', '`==` compara referências'],
                ['texto em várias linhas', 'text block `"""`', 'sem `\\n` e aspas escapadas'],
              ],
            },
          ],
        },
        {
          titulo: 'Datas com java.time',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'import java.time.*;\nimport java.time.format.DateTimeFormatter;\nimport java.time.temporal.ChronoUnit;\n\nLocalDate hoje = LocalDate.now();\nLocalDate venc = LocalDate.of(2026, 3, 15);\nLocalDate prazo = hoje.plusDays(10).minusMonths(1);\nlong dias = ChronoUnit.DAYS.between(hoje, venc);\nboolean vencido = venc.isBefore(hoje);\nPeriod p = Period.between(hoje, venc);            // anos, meses, dias\n\nLocalDateTime agora = LocalDateTime.now();\nDuration d = Duration.between(agora, agora.plusHours(5));   // 5 horas\n\nvar fmt = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");\nString texto = agora.format(fmt);                  // "05/01/2026 14:30"\nLocalDate lida = LocalDate.parse("15/03/2026", DateTimeFormatter.ofPattern("dd/MM/yyyy"));\n\nZonedDateTime sp = ZonedDateTime.now(ZoneId.of("America/Sao_Paulo"));',
              legenda:
                'Todos os tipos de `java.time` são **imutáveis**: `plusDays` devolve uma nova data.',
            },
          ],
        },
        {
          titulo: 'Optional',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'Optional<Cliente> achado = repositorio.buscarPorId("123");\n\nString nome = achado.map(Cliente::nome).orElse("desconhecido");\nCliente c = achado.orElseThrow(() -> new IllegalStateException("Cliente não encontrado"));\nachado.ifPresent(cli -> System.out.println(cli.nome()));\nboolean existe = achado.isPresent();\n\nOptional<String> vazio = Optional.empty();\nOptional<String> talvez = Optional.ofNullable(textoQuePodeSerNulo);',
              legenda:
                '`Optional` é para **retornos de métodos** que podem não ter valor; não para campos ou parâmetros.',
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
          titulo: 'Cálculo de vencimento e atraso',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'import java.math.*;\nimport java.time.*;\nimport java.time.temporal.ChronoUnit;\n\npublic class Multa {\n    static BigDecimal calcular(BigDecimal valor, LocalDate vencimento, LocalDate pagamento) {\n        long diasAtraso = ChronoUnit.DAYS.between(vencimento, pagamento);\n        if (diasAtraso <= 0) return BigDecimal.ZERO;\n        BigDecimal multa = valor.multiply(new BigDecimal("0.02"));                    // 2%\n        BigDecimal juros = valor.multiply(new BigDecimal("0.00033"))\n                                .multiply(BigDecimal.valueOf(diasAtraso));            // ao dia\n        return multa.add(juros).setScale(2, RoundingMode.HALF_UP);\n    }\n\n    public static void main(String[] args) {\n        var v = new BigDecimal("1000.00");\n        System.out.println(calcular(v, LocalDate.of(2026, 1, 10), LocalDate.of(2026, 1, 20)));  // 23.30\n    }\n}',
              legenda:
                'Valores monetários com `BigDecimal` e datas com `java.time`: a combinação certa para sistemas financeiros.',
            },
          ],
        },
        {
          titulo: 'Montando textos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'var sb = new StringBuilder();\nfor (int i = 1; i <= 3; i++) {\n    sb.append("Item ").append(i).append(\'\\n\');\n}\nsb.insert(0, "Lista:\\n");\nString resultado = sb.toString();\n\nString relatorio = "Chamado %d - %s (%s)".formatted(42, "Rede lenta", "ABERTO");',
              legenda: '`formatted` (Java 15+) é a versão de instância de `String.format`.',
            },
          ],
        },
        {
          titulo: 'Como lidar com ausência',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Prefira retornar `Optional`',
                  texto: 'Em métodos de busca que podem não achar.',
                },
                { titulo: 'Nunca retorne `null` para coleções', texto: 'Devolva lista vazia.' },
                {
                  titulo: 'Use `map` e `orElse`',
                  texto: 'Evite `if (opt.isPresent()) opt.get()`.',
                },
                {
                  titulo: 'Valide entradas obrigatórias cedo',
                  texto: '`Objects.requireNonNull(x, "mensagem")`.',
                },
                {
                  titulo: 'Não passe `Optional` como parâmetro',
                  texto: 'Use sobrecarga ou o próprio `null` documentado.',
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
                'Datas e textos são fontes campeãs de bugs em sistemas reais: fusos horários, horário de verão, formatos regionais, acentos e codificação. A recomendação prática é: guardar e trafegar datas em **UTC** (`Instant`) ou como `LocalDate` quando só importa o dia, converter para o fuso do usuário **apenas na exibição**, e nunca montar datas com texto "na mão". Para ausência, `Optional` torna explícito no contrato do método que o resultado pode não existir.',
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
            { tipo: 'destaque', variante: 'erro', texto: '**Comparar Strings com `==`.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Concatenar em laço grande com `+`:** desempenho péssimo; use `StringBuilder`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `java.util.Date` e `Calendar`:** APIs antigas e problemáticas; prefira `java.time`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Formatar com `MM` e `mm` trocados:** `MM` é mês, `mm` é minuto (e `HH` é 0-23, `hh` 1-12).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar o fuso horário** em horários marcados: "9h" para quem?',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`Optional.get()` sem verificar:** lança exceção, igual a um `null`. Use `orElse`, `orElseThrow`, `map`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`Optional` em campos de entidades e em parâmetros:** não foi projetado para isso.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Formatos de data são sensíveis a idioma:** use `Locale` explícito quando o resultado for exibido a pessoas de outras regiões.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um agendador de rotinas executava às 2h, e duas vezes por ano falhava: no dia em que o horário de verão começava, "2h" não existia; no dia em que terminava, existia duas vezes. A solução foi guardar os horários como `Instant` em UTC, calculados a partir de uma regra com `ZoneId`, e testar explicitamente os dias de mudança. Muitos sistemas só descobrem esse tipo de bug depois do primeiro incidente.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o pool de Strings e a imutabilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Literais de texto como `"abc"` são guardados em um **pool de Strings**: a JVM reaproveita o mesmo objeto sempre que o literal se repete, e por isso `"abc" == "abc"` pode dar `true`, enquanto `new String("abc") == "abc"` dá `false`, o que torna o `==` enganoso. A imutabilidade permite esse compartilhamento com segurança, torna `String` ideal como chave de `HashMap` (o hash pode ser calculado uma vez) e a deixa segura entre threads. O custo é a criação de objetos novos a cada modificação, que o `StringBuilder` evita.',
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
                ['`String`', 'imutável; compare com `equals`'],
                ['`StringBuilder`', 'monta texto em laços'],
                ['`java.time`', '`LocalDate`, `Duration`, `ZonedDateTime`'],
                ['Formato', '`dd/MM/yyyy HH:mm`'],
                ['`Optional`', 'retorno que pode faltar'],
                ['Fuso', 'guarde em UTC, converta na exibição'],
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
                  'Por que `String` é imutável?',
                  'para ser compartilhada com segurança e usada como chave',
                ],
                ['Quando usar `StringBuilder`?', 'para montar texto em laços ou muitas partes'],
                ['Qual API de datas usar?', '`java.time`'],
                ['Qual a diferença entre `MM` e `mm`?', 'MM é mês e mm é minuto'],
                [
                  'Como evitar `NullPointerException` em buscas?',
                  'retornando `Optional` e usando `map`/`orElse`',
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
                'Próxima aula: **Maven, Gradle e testes com JUnit**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
