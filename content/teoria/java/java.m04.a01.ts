import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m04.a01',
  resumo:
    'Java profissional: Maven e Gradle, estrutura de projeto, pom.xml, dependências e escopos, ciclo de vida, testes com JUnit 5, asserções, testes parametrizados, Mockito, cobertura e testes no CI.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Projeto de verdade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Projetos Java reais não são um arquivo solto: têm **estrutura padronizada**, **dependências** de bibliotecas, **build automatizado** e **testes**. Duas ferramentas dominam: **Maven** (configuração declarativa em XML, `pom.xml`) e **Gradle** (scripts em Groovy ou Kotlin). Elas baixam as bibliotecas, compilam, testam e empacotam o projeto com um comando. Para testar, o padrão é o **JUnit 5**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O Maven é como uma **cozinha com receita padrão**: todos sabem onde ficam os ingredientes (dependências), a ordem dos passos (compilar, testar, empacotar) e onde servir o prato (o `.jar`).',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'meu-projeto/\n├── pom.xml                       (ou build.gradle)\n├── src/\n│   ├── main/java/...             código de produção\n│   ├── main/resources/           configurações (application.properties)\n│   └── test/java/...             testes\n└── target/                       arquivos gerados (compilados, .jar) - não versionar',
              legenda:
                'A estrutura `src/main` e `src/test` é um padrão seguido por Maven, Gradle e IDEs.',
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
          titulo: 'O pom.xml',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '<project>\n  <modelVersion>4.0.0</modelVersion>\n  <groupId>br.com.empresa</groupId>\n  <artifactId>chamados</artifactId>\n  <version>1.0.0</version>\n  <properties>\n    <maven.compiler.release>21</maven.compiler.release>\n  </properties>\n  <dependencies>\n    <dependency>\n      <groupId>org.junit.jupiter</groupId>\n      <artifactId>junit-jupiter</artifactId>\n      <version>5.10.2</version>\n      <scope>test</scope>\n    </dependency>\n  </dependencies>\n</project>',
              legenda:
                'Cada biblioteca é identificada por **groupId, artifactId e versão** (as "coordenadas").',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Escopo', 'Disponível em', 'Exemplo'],
              linhas: [
                [
                  '`compile` (padrão)',
                  'compilação, testes, execução',
                  'bibliotecas usadas pelo código',
                ],
                ['`test`', 'só nos testes', 'JUnit, Mockito'],
                ['`provided`', 'compilação e testes; fornecida pelo ambiente', 'API de servlets'],
                ['`runtime`', 'só na execução', 'driver JDBC'],
              ],
            },
          ],
        },
        {
          titulo: 'Comandos e ciclo de vida do Maven',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'mvn clean            # apaga target/\nmvn compile          # compila\nmvn test             # compila e roda os testes\nmvn package          # gera o .jar em target/\nmvn verify           # inclui testes de integração e verificações\nmvn dependency:tree  # mostra as dependências (diretas e transitivas)',
              legenda: 'Cada fase executa as anteriores: `package` roda `compile` e `test` antes.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['', 'Maven', 'Gradle'],
              linhas: [
                [
                  'configuração',
                  'XML declarativo (`pom.xml`)',
                  'script Groovy/Kotlin (`build.gradle`)',
                ],
                [
                  'curva de aprendizado',
                  'mais simples, convenções rígidas',
                  'mais flexível e rápido, mais complexo',
                ],
                ['uso comum', 'empresas, projetos Spring', 'Android, projetos grandes'],
                ['comando de teste', '`mvn test`', '`./gradlew test`'],
              ],
            },
          ],
        },
        {
          titulo: 'Testes com JUnit 5',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'import org.junit.jupiter.api.*;\nimport org.junit.jupiter.params.ParameterizedTest;\nimport org.junit.jupiter.params.provider.CsvSource;\nimport static org.junit.jupiter.api.Assertions.*;\n\nclass CalculadoraTest {\n    @Test\n    void somaDoisNumeros() {\n        assertEquals(5, new Calculadora().somar(2, 3));\n    }\n\n    @Test\n    void divisaoPorZeroLancaExcecao() {\n        var ex = assertThrows(ArithmeticException.class, () -> new Calculadora().dividir(1, 0));\n        assertTrue(ex.getMessage().contains("zero"));\n    }\n\n    @ParameterizedTest\n    @CsvSource({"2,3,5", "0,0,0", "-1,1,0"})\n    void somaVariosCasos(int a, int b, int esperado) {\n        assertEquals(esperado, new Calculadora().somar(a, b));\n    }\n}',
              legenda:
                'O teste segue o padrão **Arrange, Act, Assert**: preparar, executar, verificar.',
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
          titulo: 'Testando regras de negócio',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'class ContaBancariaTest {\n    private ContaBancaria conta;\n\n    @BeforeEach\n    void preparar() {\n        conta = new ContaBancaria();\n        conta.depositar(100);\n    }\n\n    @Test\n    void saqueReduzSaldo() {\n        conta.sacar(30);\n        assertEquals(70.0, conta.getSaldo(), 0.001);       // tolerância para double\n    }\n\n    @Test\n    void saqueMaiorQueSaldoNaoPermitido() {\n        assertThrows(IllegalStateException.class, () -> conta.sacar(500));\n        assertEquals(100.0, conta.getSaldo(), 0.001);       // estado preservado\n    }\n}',
              legenda:
                '`@BeforeEach` cria um estado novo para cada teste, evitando que um dependa do outro.',
            },
          ],
        },
        {
          titulo: 'Dublês com Mockito',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'import static org.mockito.Mockito.*;\n\n@Test\nvoid fecharChamadoNotificaSolicitante() {\n    Notificador notificador = mock(Notificador.class);              // dublê\n    var servico = new ServicoChamados(notificador);\n\n    servico.fechar("ana@empresa.com");\n\n    verify(notificador).enviar(eq("ana@empresa.com"), contains("fechado"));\n}\n\n@Test\nvoid buscaUsaRepositorio() {\n    var repo = mock(Repositorio.class);\n    when(repo.buscarPorId(1)).thenReturn(Optional.of(new Chamado(1, "Rede", "ABERTO")));\n    // ...',
              legenda:
                'Dublês (mocks) substituem dependências externas (e-mail, banco, API) para testar a classe isoladamente.',
            },
          ],
        },
        {
          titulo: 'Roteiro para começar com testes',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Crie o projeto com Maven',
                  texto: '`mvn archetype:generate` ou o Spring Initializr/IDE.',
                },
                {
                  titulo: 'Declare o JUnit no escopo `test`',
                  texto: 'Dependência e plugin de testes.',
                },
                {
                  titulo: 'Escreva um teste por comportamento',
                  texto: 'Nomes que descrevem a regra: `saqueMaiorQueSaldoNaoPermitido`.',
                },
                {
                  titulo: 'Rode `mvn test` sempre',
                  texto: 'Antes de cada commit; no CI a cada push.',
                },
                {
                  titulo: 'Meça a cobertura (JaCoCo)',
                  texto: 'Como guia, não como meta absoluta.',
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
                'Nenhuma equipe profissional aceita código sem testes automatizados nas regras de negócio. O pipeline de CI executa `mvn verify` a cada PR, e a revisão de código verifica se os casos importantes estão cobertos. Dominar o Maven (ou Gradle) é igualmente prático: adicionar uma biblioteca, resolver conflitos de versão, gerar o `.jar` e entender mensagens de build são tarefas do dia a dia, e o conhecimento se transfere a ferramentas semelhantes (npm, pip, NuGet).',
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
                '**Testes que dependem uns dos outros** ou de ordem de execução: use estado novo por teste.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testes que dependem de rede, banco real ou da hora atual:** ficam instáveis (*flaky*). Use dublês e relógios injetados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Assertions fracas** (`assertNotNull`) que passam mesmo com resultado errado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Versões de dependências conflitantes** (transitivas): use `mvn dependency:tree` para investigar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Copiar dependências desconhecidas da internet:** verifique origem e vulnerabilidades.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Versionar `target/`** e arquivos gerados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mockar tudo:** testes que só verificam chamadas de mocks não provam que o comportamento está certo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Cobertura de 100% não garante qualidade:** é possível executar o código sem verificar nada. Importam as **asserções**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe alterou o cálculo de juros e, dois dias depois, descobriu em produção que parcelas de um tipo de contrato estavam erradas. Havia testes, mas só para o caso comum. Ao descobrir o bug, adicionaram um teste parametrizado com doze combinações de valor, prazo e tipo, escritos a partir da planilha oficial do financeiro. Esse conjunto passou a rodar no CI a cada alteração e a equipe nunca mais teve regressão nesse cálculo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: dependências transitivas e o repositório',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao declarar uma biblioteca, o Maven também baixa as **dependências dela** (transitivas), e o conjunto forma um grafo que pode conter versões conflitantes. A regra de "mediação" escolhe a versão **mais próxima** da raiz do grafo; para fixar versões em vários módulos usa-se `dependencyManagement` ou um **BOM** (lista de versões compatíveis, como o do Spring). Os arquivos baixados ficam em um **repositório local** (`~/.m2`) e vêm de repositórios remotos (o **Maven Central** é o principal); empresas costumam ter um repositório interno (Nexus, Artifactory) para controle e segurança.',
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
                ['Maven / Gradle', 'build, dependências, ciclo de vida'],
                ['`pom.xml`', 'coordenadas, dependências, plugins'],
                ['`src/main` e `src/test`', 'estrutura padrão'],
                ['JUnit 5', '`@Test`, `assertEquals`, `assertThrows`'],
                ['Mockito', 'dublês para isolar dependências'],
                ['CI', 'roda `mvn verify` a cada mudança'],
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
                  'Para que serve o Maven?',
                  'automatizar build, dependências e ciclo de vida do projeto',
                ],
                ['O que são as coordenadas de uma dependência?', 'groupId, artifactId e versão'],
                ['O que é o padrão Arrange-Act-Assert?', 'preparar, executar e verificar'],
                [
                  'Para que serve um mock?',
                  'substituir uma dependência para testar a classe isoladamente',
                ],
                ['Cobertura 100% garante qualidade?', 'não; importam as asserções'],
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
                'Próxima aula: **Concorrência**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
