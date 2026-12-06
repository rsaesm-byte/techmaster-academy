import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const jv16 = montar({
  id: 'java.m04.a01',
  titulo: 'Java profissional: Maven, Gradle e testes com JUnit',
  objetivo: 'Organizar projetos com Maven ou Gradle e escrever testes automatizados com JUnit 5.',
  pre: ['java.m03.a05'],
  min: 30,
  diag: mc(
    'Para que serve uma ferramenta como o Maven?',
    'Gerenciar dependências e automatizar compilação, testes e empacotamento',
    [
      ['Executar o bytecode no lugar da JVM', 'Quem executa é a JVM.'],
      ['Escrever o código-fonte automaticamente', 'Ela não escreve o código.'],
    ],
    'Build reprodutível.',
    0,
  ),
  simples: {
    titulo: 'Projeto de verdade',
    texto:
      '**Maven** e **Gradle** padronizam o build.\n\n```\nprojeto/\n  pom.xml\n  src/main/java/...\n  src/test/java/...\n```\n\n- **Dependências** declaradas no `pom.xml` (ou `build.gradle`) e baixadas do **Maven Central**.\n- Comandos: `mvn compile`, `mvn test`, `mvn package` (gera o `.jar`).\n- **Ciclo de vida:** compile → test → package → verify.\n\n**JUnit 5:**\n```\nimport org.junit.jupiter.api.Test;\nimport static org.junit.jupiter.api.Assertions.*;\n\nclass CalculoTest {\n    @Test\n    void somaDoisNumeros() {\n        assertEquals(5, Calculo.somar(2, 3));\n    }\n}\n```\n- Um teste, uma ideia; teste o **normal**, os **limites** e os **erros** (`assertThrows`).\n- **Mockito** isola dependências com mocks.\n- **CI** (GitHub Actions) roda `mvn test` a cada mudança.',
    essencial:
      'Maven/Gradle cuidam de dependências e builds; JUnit testa o comportamento; CI roda tudo a cada mudança.',
    guiado: 'Rotina:\n1. Escreva o teste.\n2. Rode mvn test.\n3. Implemente.\n4. Repita.',
    tecnico:
      'A estrutura `src/main` e `src/test` é convenção. O **escopo** das dependências (`test`, `compile`) evita levar bibliotecas de teste para produção. Versões fixas e o **dependency:tree** ajudam a achar conflitos. Cobertura (JaCoCo) mede linhas executadas, não a qualidade dos testes. Testes de **integração** usam bancos em contêineres (Testcontainers).',
  },
  analogia: {
    titulo: 'Linha de produção com inspetor',
    texto:
      'O Maven é a esteira que monta o produto sempre do mesmo jeito, e os testes são os inspetores que reprovam peças defeituosas antes da entrega.',
    limites: 'Na fábrica a inspeção é por amostra; nos testes, você decide a cobertura.',
  },
  demo: {
    titulo: 'Mini-teste',
    instrucoes: 'Em JS, um mini-teste equivalente a assertEquals.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function somar(a, b) { return a + b; }\nfunction assertEquals(esperado, atual) { console.log(esperado === atual ? "passou" : "FALHOU: " + esperado + " != " + atual); }\nassertEquals(5, somar(2, 3));\nassertEquals(0, somar(0, 0));',
    },
  },
  tecnica: {
    titulo: 'Comandos',
    texto: '- mvn compile\n- mvn test\n- mvn package\n- mvn dependency:tree',
  },
  diagrama: {
    titulo: 'Ciclo do build',
    nos: [
      { forma: 'inicio', texto: 'Escrever o código e o teste' },
      { forma: 'passo', texto: 'mvn compile' },
      { forma: 'passo', texto: 'mvn test' },
      { forma: 'fim', texto: 'mvn package gera o .jar' },
    ],
    descricao: 'Falhou o teste, não empacota.',
  },
  exemplo: {
    titulo: 'Teste JUnit',
    codigo: {
      linguagem: 'java',
      fonte:
        'class CalculoTest {\n    @Test\n    void somaDoisNumeros() {\n        assertEquals(5, Calculo.somar(2, 3));\n    }\n}',
    },
    comentarios: [
      { linha: 2, texto: '@Test marca o método de teste.' },
      { linha: 3, texto: 'assertEquals compara o esperado com o obtido.' },
    ],
  },
  guiado: [
    prever(
      'O teste passa?',
      'assertEquals(4, 2 + 2);',
      ['sim', 'passa'],
      '4 é igual a 2 + 2.',
      [{ resposta: 'não', feedback: 'A comparação é verdadeira.' }],
      [],
      'java',
    ),
    mc(
      'Onde o Maven guarda as dependências declaradas?',
      'No pom.xml, baixadas do repositório central',
      [
        ['Dentro de cada classe Java do projeto', 'Ficam no pom.xml.'],
        ['No arquivo README.md do projeto', 'O README é só documentação.'],
      ],
      'Declarativo e reprodutível.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o teste verifica?',
      'assertThrows(IllegalArgumentException.class, () -> f(-1));',
      ['que f(-1) lança IllegalArgumentException', 'lança exceção', 'exceção'],
      'assertThrows confirma que a exceção ocorre.',
      [],
      [],
      'java',
    ),
    mc(
      'Para que serve o Mockito?',
      'Criar objetos simulados para isolar dependências nos testes',
      [
        ['Compilar o código mais rápido', 'Não é um compilador.'],
        ['Gerar o arquivo .jar do projeto', 'Isso é o Maven.'],
      ],
      'Mocks isolam o que está sendo testado.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene o ciclo de TDD para um novo método.',
    [
      'Escrever um teste que falha',
      'Implementar o mínimo para passar',
      'Rodar mvn test e ver tudo verde',
      'Refatorar e repetir',
    ],
    'Vermelho, verde e refatorar.',
  ),
  rec: [
    associar(
      'Associe a ferramenta à função.',
      [
        ['Maven', 'Build e dependências'],
        ['JUnit', 'Testes automatizados'],
        ['Mockito', 'Mocks e simulações'],
        ['CI', 'Rodar tudo a cada mudança'],
      ],
      'Ferramentas do projeto.',
    ),
    completar(
      'Complete a anotação do teste.',
      '___\nvoid somaDoisNumeros() {\n}',
      [{ aceitas: ['@Test'], feedback: 'Marca o método como teste.' }],
      'Importe do JUnit.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique o papel do Maven e do JUnit em um projeto.',
    modelo:
      'O Maven padroniza o build e gerencia as dependências, rodando compilação, testes e empacotamento. O JUnit executa testes automatizados que detectam regressões, e a CI roda isso a cada mudança.',
    rubrica: ['Citou o Maven e as dependências', 'Citou o JUnit e os testes', 'Citou a CI'],
  },
  resumo: [
    'Maven e Gradle padronizam o build.',
    'JUnit 5 testa o comportamento.',
    'Teste o normal, os limites e os erros.',
    'CI roda tudo a cada mudança.',
  ],
  cards: [
    ['Build?', 'Maven ou Gradle.'],
    ['Teste?', '@Test.'],
    ['Mocks?', 'Mockito.'],
    ['Empacotar?', 'mvn package.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: testes e CI.',
      'Python: pytest.',
      'Infraestrutura: pipelines de build.',
    ],
    profissional: 'Projetos com build e testes confiáveis são a norma em empresas.',
  },
  extra: {
    contexto:
      'Projetos profissionais não são só código: têm dependências, build automatizado e testes. Maven/Gradle cuidam de baixar bibliotecas e empacotar; JUnit garante que o comportamento não quebre quando alguém mexe.',
    fundamentos:
      '**Maven**\n- `pom.xml` descreve o projeto, as **dependências** e plugins.\n- **Coordenadas:** `groupId`, `artifactId`, `version`.\n- **Estrutura padrão:** `src/main/java`, `src/main/resources`, `src/test/java`.\n- **Ciclo de vida:** `mvn clean`, `compile`, `test`, `package` (gera o `.jar`), `install`.\n- **Dependências transitivas:** baixadas automaticamente. `mvn dependency:tree` mostra a árvore.\n\n**Gradle:** alternativa com `build.gradle(.kts)`; rápido e flexível; mesmos conceitos.\n\n**JUnit 5**\n- `@Test` marca o teste; `@BeforeEach` prepara; `@DisplayName` descreve.\n- **Asserções:** `assertEquals(esperado, atual)`, `assertTrue`, `assertThrows(Excecao.class, () -> ...)`.\n- **`@ParameterizedTest`** roda com várias entradas.\n\n**Boas práticas de teste**\n1. Nome que descreve o comportamento.\n2. **Arrange–Act–Assert.**\n3. Um conceito por teste; testes independentes.\n4. Teste limites e erros.\n5. **Mockito** para simular dependências (banco, e-mail).\n\n**Cobertura** (JaCoCo) mostra o que é exercitado; não garante qualidade, mas aponta lacunas.\n\n**CI:** rode `mvn test` automaticamente a cada commit.',
    casos:
      '**Caso 1 — adicionar biblioteca.**\nColoque a dependência no `pom.xml`; o Maven baixa e configura o classpath.\n\n**Caso 2 — teste de exceção.**\n`assertThrows(IllegalArgumentException.class, () -> conta.depositar(-5))` garante que valores inválidos são rejeitados.\n\n**Caso 3 — build para entrega.**\n`mvn clean package` roda os testes e gera o `.jar` pronto para implantar.',
  },
});
