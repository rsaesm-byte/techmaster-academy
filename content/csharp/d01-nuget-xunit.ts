import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const cz16 = montar({
  id: 'csharp.m04.a01',
  titulo: 'C# profissional: NuGet, projetos e testes com xUnit',
  objetivo:
    'Gerenciar dependências com NuGet, organizar uma solução e escrever testes automatizados com xUnit.',
  pre: ['csharp.m03.a05'],
  min: 30,
  diag: mc(
    'Para que serve o NuGet?',
    'Instalar e gerenciar pacotes de bibliotecas do .NET',
    [
      ['Compilar o código-fonte em código de máquina nativo', 'Quem compila é o SDK.'],
      [
        'Executar testes automaticamente a cada gravação do arquivo',
        'Testes rodam com dotnet test.',
      ],
    ],
    'NuGet é o gerenciador de pacotes.',
    0,
  ),
  simples: {
    titulo: 'Projetos de verdade',
    texto:
      '```\ndotnet new sln -n Loja\ndotnet new classlib -n Loja.Dominio\ndotnet new xunit -n Loja.Testes\ndotnet sln add Loja.Dominio Loja.Testes\ndotnet add Loja.Testes reference Loja.Dominio\ndotnet add package Newtonsoft.Json\ndotnet test\n```\n\n- **Solução (.sln)** agrupa **projetos (.csproj)**.\n- **NuGet:** `dotnet add package`, com versões no `.csproj`.\n\n**xUnit:**\n```\npublic class CalculoTests\n{\n    [Fact]\n    public void Soma_DoisNumeros_RetornaTotal()\n    {\n        Assert.Equal(5, Calculo.Somar(2, 3));\n    }\n\n    [Theory]\n    [InlineData(1, 2, 3)]\n    [InlineData(0, 0, 0)]\n    public void Soma_Varios(int a, int b, int esperado)\n        => Assert.Equal(esperado, Calculo.Somar(a, b));\n}\n```\n\n- **Fact** é um teste; **Theory** repete com dados.\n- Padrão **Arrange, Act, Assert**.\n- **Moq** ou **NSubstitute** criam dublês.\n- **CI** (GitHub Actions) roda `dotnet test` a cada mudança.',
    essencial:
      'NuGet traz bibliotecas, a solução organiza projetos e o xUnit verifica o comportamento automaticamente.',
    guiado: 'Rotina:\n1. Escreva o teste.\n2. dotnet test.\n3. Implemente.\n4. Refatore.',
    tecnico:
      'Nomeie testes como **Método_Cenário_Resultado**. Teste o normal, os **limites** e os **erros** (`Assert.Throws`). **Cobertura** (coverlet) mede linhas, não qualidade. Testes de **integração** usam `WebApplicationFactory` e bancos em contêiner. Fixe versões de pacotes e use **Dependabot** para atualizá-las. Pacotes de terceiros exigem verificação de licença e segurança.',
  },
  analogia: {
    titulo: 'Linha de montagem com inspeção',
    texto:
      'O .sln é a fábrica, cada projeto é uma linha de montagem, o NuGet é o fornecedor de peças e o xUnit é o inspetor que reprova peças defeituosas.',
    limites: 'O inspetor humano cansa; os testes rodam sempre do mesmo jeito.',
  },
  demo: {
    titulo: 'Mini-teste',
    instrucoes: 'Equivale a um Assert.Equal simples.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: Assert.Equal(5, Calculo.Somar(2, 3));\nfunction somar(a, b) { return a + b; }\nfunction assertEqual(esp, atual) { console.log(esp === atual ? "passou" : "FALHOU: " + esp + " != " + atual); }\nassertEqual(5, somar(2, 3));\nassertEqual(0, somar(0, 0));',
    },
  },
  tecnica: {
    titulo: 'Comandos',
    texto: '- dotnet new sln\n- dotnet add package\n- dotnet test\n- dotnet build',
  },
  diagrama: {
    titulo: 'Ciclo de teste',
    nos: [
      { forma: 'inicio', texto: 'Arrange: preparar dados' },
      { forma: 'passo', texto: 'Act: executar' },
      { forma: 'passo', texto: 'Assert: verificar' },
      { forma: 'fim', texto: 'dotnet test mostra o resultado' },
    ],
    descricao: 'Três passos por teste.',
  },
  exemplo: {
    titulo: 'Teste xUnit',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'public class CalculoTests\n{\n    [Fact]\n    public void Soma_DoisNumeros_RetornaTotal()\n    {\n        Assert.Equal(5, Calculo.Somar(2, 3));\n    }\n}',
    },
    comentarios: [
      { linha: 3, texto: '[Fact] marca um teste.' },
      { linha: 6, texto: 'Assert compara esperado e obtido.' },
    ],
  },
  guiado: [
    prever(
      'O teste passa?',
      'Assert.Equal(4, 2 + 2);',
      ['sim', 'passa'],
      '4 é igual a 2 + 2.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Qual atributo repete o mesmo teste com vários dados no xUnit?',
      '[Theory] com [InlineData]',
      [
        ['[Fact] com várias chamadas manuais dentro do corpo', '[Fact] é um caso só.'],
        ['[Ignore] que ignora o teste durante a execução', 'Ignora, não repete.'],
      ],
      'Theory usa dados em linha.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o teste verifica?',
      'Assert.Throws<ArgumentException>(() => F(-1));',
      ['que F(-1) lança ArgumentException', 'lança exceção', 'exceção'],
      'Throws confirma que a exceção ocorre.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Para que servem dublês como Moq?',
      'Para isolar dependências durante o teste',
      [
        ['Para acelerar a compilação dos projetos de produção', 'Não têm essa função.'],
        ['Para publicar o pacote no repositório do NuGet', 'Isso é outro processo.'],
      ],
      'Dublês simulam dependências.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene o ciclo de TDD para um novo método.',
    [
      'Escrever um teste que falha',
      'Implementar o mínimo para passar',
      'Rodar dotnet test e ver tudo verde',
      'Refatorar e repetir',
    ],
    'Vermelho, verde e refatorar.',
  ),
  rec: [
    associar(
      'Associe a ferramenta à função.',
      [
        ['NuGet', 'Pacotes e dependências'],
        ['xUnit', 'Testes automatizados'],
        ['Moq', 'Dublês de dependências'],
        ['dotnet test', 'Executa os testes'],
      ],
      'Ferramentas do projeto.',
    ),
    completar(
      'Complete o atributo do teste.',
      '[___]\npublic void Soma() { }',
      [{ aceitas: ['Fact'], feedback: 'Marca um teste simples.' }],
      'Quatro letras.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique o papel do NuGet e do xUnit em um projeto.',
    modelo:
      'O NuGet gerencia as bibliotecas de que o projeto depende, e o xUnit executa testes automatizados que detectam regressões. Com dotnet test e CI, as verificações rodam a cada mudança.',
    rubrica: ['Citou o NuGet', 'Citou o xUnit e os testes', 'Citou o dotnet test ou a CI'],
  },
  resumo: [
    'A solução agrupa projetos.',
    'NuGet gerencia pacotes.',
    'xUnit: Fact e Theory.',
    'Teste normal, limites e erros.',
  ],
  cards: [
    ['Pacotes?', 'NuGet.'],
    ['Teste simples?', 'Fact.'],
    ['Vários dados?', 'Theory.'],
    ['Rodar tudo?', 'dotnet test.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: testes e CI.',
      'Java: JUnit e Maven.',
      'Python: pytest.',
    ],
    profissional: 'Testes automatizados são requisito em equipes profissionais.',
  },
  extra: {
    contexto:
      'Projetos reais usam bibliotecas de terceiros e precisam de testes que protejam o comportamento. NuGet gerencia pacotes; xUnit é o framework de testes mais usado em .NET.',
    fundamentos:
      '**Solução e projetos**\n- **Solução (`.sln`)** reúne projetos: `Api`, `Dominio`, `Testes`. `dotnet new sln`, `dotnet sln add ...`.\n- **Referências entre projetos:** `dotnet add reference`.\n- O `.csproj` lista alvo (`net8.0`), pacotes e opções (`Nullable`, `ImplicitUsings`).\n\n**NuGet**\n- Repositório de pacotes: `dotnet add package Serilog`, `dotnet list package --outdated`.\n- **Versionamento semântico:** major.minor.patch; fixe versões e atualize com cuidado.\n- Avalie **licença, manutenção e segurança** dos pacotes (`dotnet list package --vulnerable`).\n\n**xUnit**\n- `[Fact]` teste simples; `[Theory]` + `[InlineData(2, 3, 5)]` roda com vários dados.\n- **Asserções:** `Assert.Equal(esperado, atual)`, `Assert.True`, `Assert.Throws<ArgumentException>(() => ...)`.\n- Rode com `dotnet test`.\n\n**Boas práticas de teste**\n1. **Arrange–Act–Assert.**\n2. Nome que descreve comportamento: `Sacar_ComSaldoInsuficiente_LancaExcecao`.\n3. Um conceito por teste; independentes e rápidos.\n4. Teste **limites e erros**.\n5. **Mocks** (Moq/NSubstitute) para dependências externas; interfaces facilitam.\n6. **Cobertura** (coverlet) mostra lacunas.\n\n**CI:** execute `dotnet build` e `dotnet test` a cada commit.',
    casos:
      '**Caso 1 — teste de regra.**\n`Assert.Throws<InvalidOperationException>(() => conta.Sacar(500))` com saldo 100.\n\n**Caso 2 — vários valores.**\n`[Theory]` com `[InlineData(0, 0)]`, `[InlineData(100, 10)]` cobre limites com um teste.\n\n**Caso 3 — pacote vulnerável.**\n`dotnet list package --vulnerable` mostra a biblioteca com falha conhecida; atualize antes de publicar.',
  },
});
