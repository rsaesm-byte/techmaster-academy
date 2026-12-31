import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m04.a01',
  resumo:
    'C# profissional: NuGet, referências de projeto, versões de pacote, arquivo csproj, testes com xUnit, Fact e Theory, Assert, Moq, organização Arrange Act Assert, cobertura e testes no CI.',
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
                'Projetos profissionais em C# usam **pacotes** de terceiros e da própria equipe (via **NuGet**), **múltiplos projetos** em uma solução e **testes automatizados**. O NuGet baixa e versiona bibliotecas; o `.csproj` descreve o projeto; o **xUnit** é, hoje, o framework de testes mais usado no ecossistema .NET (junto com NUnit e MSTest).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O NuGet é o **mercado de peças** do .NET: você declara "preciso da peça X, versão 8", e a ferramenta busca, baixa e encaixa, incluindo as peças de que X depende.',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'dotnet add package Newtonsoft.Json               # adiciona um pacote\ndotnet add package Moq --version 4.20.70\ndotnet list package                              # pacotes e versões\ndotnet list package --outdated                   # há versões novas?\ndotnet list package --vulnerable                 # há falhas de segurança conhecidas?\ndotnet restore                                   # baixa os pacotes declarados',
              legenda: 'O comando altera o `.csproj` e baixa os arquivos para o cache local.',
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
          titulo: 'O arquivo .csproj',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '<Project Sdk="Microsoft.NET.Sdk">\n  <PropertyGroup>\n    <TargetFramework>net8.0</TargetFramework>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>enable</ImplicitUsings>\n  </PropertyGroup>\n  <ItemGroup>\n    <PackageReference Include="Serilog" Version="3.1.1" />\n    <ProjectReference Include="..\\Dominio\\Dominio.csproj" />\n  </ItemGroup>\n</Project>',
              legenda:
                '`PackageReference` aponta para pacotes NuGet; `ProjectReference`, para outros projetos da solução.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Papel'],
              linhas: [
                ['`TargetFramework`', 'versão do .NET (ex.: `net8.0`)'],
                ['`Nullable`', 'ativa as verificações de nulabilidade'],
                ['`PackageReference`', 'dependência de pacote NuGet'],
                ['`ProjectReference`', 'dependência de outro projeto'],
                ['`Directory.Packages.props`', 'centraliza as versões dos pacotes da solução'],
                ['`global.json`', 'fixa a versão do SDK'],
              ],
            },
          ],
        },
        {
          titulo: 'Testes com xUnit',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class CalculadoraTests\n{\n    [Fact]                                              // um teste simples\n    public void Somar_DoisNumeros_RetornaSoma()\n    {\n        // Arrange\n        var calc = new Calculadora();\n        // Act\n        var resultado = calc.Somar(2, 3);\n        // Assert\n        Assert.Equal(5, resultado);\n    }\n\n    [Theory]                                            // vários casos de dados\n    [InlineData(2, 3, 5)]\n    [InlineData(0, 0, 0)]\n    [InlineData(-1, 1, 0)]\n    public void Somar_VariosCasos(int a, int b, int esperado)\n        => Assert.Equal(esperado, new Calculadora().Somar(a, b));\n\n    [Fact]\n    public void Dividir_PorZero_LancaExcecao()\n    {\n        var ex = Assert.Throws<DivideByZeroException>(() => new Calculadora().Dividir(1, 0));\n        Assert.Contains("zero", ex.Message, StringComparison.OrdinalIgnoreCase);\n    }\n}',
              legenda:
                'Padrão **Arrange, Act, Assert**: preparar, executar, verificar. Nomes descrevem **método, cenário e resultado esperado**.',
            },
          ],
        },
        {
          titulo: 'Asserções mais usadas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Asserção', 'Para quê'],
              linhas: [
                ['`Assert.Equal(esperado, atual)`', 'igualdade (nesta ordem: esperado primeiro)'],
                ['`Assert.Equal(1.0, x, precision: 3)`', 'decimais com tolerância'],
                ['`Assert.True` / `Assert.False`', 'condições'],
                ['`Assert.Null` / `Assert.NotNull`', 'nulidade'],
                ['`Assert.Throws<T>(...)`', 'exceção esperada'],
                ['`Assert.Contains` / `Assert.Empty`', 'coleções e textos'],
                ['`Assert.Collection(...)`', 'verifica elemento a elemento'],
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
          titulo: 'Testando regras de negócio',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class ContaBancariaTests\n{\n    private readonly ContaBancaria _conta = new();         // novo para CADA teste\n\n    public ContaBancariaTests() => _conta.Depositar(100m);     // "setup": roda antes de cada teste\n\n    [Fact]\n    public void Sacar_ValorValido_ReduzSaldo()\n    {\n        _conta.Sacar(30m);\n        Assert.Equal(70m, _conta.Saldo);\n    }\n\n    [Fact]\n    public void Sacar_AcimaDoSaldo_LancaExcecaoEMantemSaldo()\n    {\n        Assert.Throws<InvalidOperationException>(() => _conta.Sacar(500m));\n        Assert.Equal(100m, _conta.Saldo);\n    }\n}',
              legenda:
                'O xUnit cria **uma nova instância da classe de teste por teste**, evitando que um dependa do outro.',
            },
          ],
        },
        {
          titulo: 'Dublês com Moq',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '[Fact]\npublic void FecharChamado_NotificaSolicitante()\n{\n    var notificador = new Mock<INotificador>();                       // dublê\n    var servico = new ServicoChamados(notificador.Object);\n\n    servico.Fechar("ana@empresa.com");\n\n    notificador.Verify(n => n.Enviar("ana@empresa.com", It.Is<string>(m => m.Contains("fechado"))),\n                       Times.Once);\n}\n\n[Fact]\npublic void Buscar_UsaRepositorio()\n{\n    var repo = new Mock<IRepositorio<Chamado>>();\n    repo.Setup(r => r.BuscarPorId(1)).Returns(new Chamado(1, "Rede", "Aberto"));\n    var servico = new ServicoBusca(repo.Object);\n    Assert.Equal("Rede", servico.Titulo(1));\n}',
              legenda:
                'Dublês substituem dependências externas (e-mail, banco, API) para testar a classe isoladamente.',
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
                  titulo: 'Crie o projeto de testes',
                  texto: '`dotnet new xunit` e referencie o projeto a testar.',
                },
                {
                  titulo: 'Escreva um teste por comportamento',
                  texto: 'Nomes que descrevem a regra.',
                },
                {
                  titulo: 'Rode `dotnet test` sempre',
                  texto: 'Antes de cada commit; no CI a cada push.',
                },
                { titulo: 'Cubra os erros e os limites', texto: 'Zero, nulos, valores extremos.' },
                {
                  titulo: 'Meça a cobertura (Coverlet)',
                  texto: 'Como guia, não como meta absoluta.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'dotnet new xunit -n Chamados.Testes\ndotnet add Chamados.Testes reference src/Chamados.Dominio\ndotnet test\ndotnet test --collect:"XPlat Code Coverage"',
              legenda: 'O comando de cobertura gera relatório que pode ser publicado no CI.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Nenhuma equipe profissional aceita regras de negócio sem testes automatizados. O pipeline de CI executa `dotnet test` a cada PR, e a revisão confere se os casos importantes estão cobertos. Gerenciar pacotes também é rotina: atualizar dependências, resolver conflitos de versão, auditar vulnerabilidades (`--vulnerable`) e decidir quais bibliotecas aceitar no projeto.',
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
              texto: '**Testes dependentes entre si** ou de ordem de execução.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testes que dependem de rede, banco real ou da data atual:** ficam instáveis. Use dublês e relógios injetados (`TimeProvider`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Asserções fracas** (`Assert.NotNull`) que passam com resultado errado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Inverter os argumentos de `Assert.Equal`** (esperado, atual): a mensagem de erro fica enganosa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Versões divergentes de pacotes** entre projetos: centralize com `Directory.Packages.props`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Adicionar pacotes sem avaliar** manutenção, licença e vulnerabilidades.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mockar tudo:** testes que só verificam chamadas de mocks não provam comportamento.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Cobertura de 100% não garante qualidade:** é possível executar código sem verificar nada. Importam as **asserções**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe mudou o cálculo de juros e, dias depois, descobriu em produção que parcelas de certo contrato estavam erradas. Havia testes, mas só para o caso comum. Depois do incidente, criaram um teste `[Theory]` com doze combinações de valor, prazo e tipo, copiadas da planilha oficial do financeiro. O conjunto passou a rodar no CI a cada alteração, e a regressão nunca mais voltou.',
            },
          ],
        },
        {
          titulo: 'Por dentro: resolução de pacotes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O NuGet resolve o **grafo de dependências**: cada pacote declara suas próprias dependências, e a regra é escolher a **menor versão** que satisfaça todas as exigências (*lowest applicable version*), tornando as builds previsíveis. Conflitos podem exigir **fixar versões** (`PackageReference` explícito) ou usar `Directory.Packages.props` com gerenciamento central. Pacotes são baixados para um cache global (`~/.nuget/packages`) e vêm de **fontes** (`nuget.org` ou feeds privados da empresa, como Azure Artifacts). **Arquivos de bloqueio** (`packages.lock.json`) garantem builds reproduzíveis, e a auditoria de vulnerabilidades faz parte do restaurar de pacotes.',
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
                ['NuGet', 'pacotes e versões'],
                ['`.csproj`', 'descreve o projeto e as dependências'],
                ['xUnit', '`[Fact]`, `[Theory]`, `Assert`'],
                ['Moq', 'dublês para dependências'],
                ['AAA', 'Arrange, Act, Assert'],
                ['CI', '`dotnet test` a cada mudança'],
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
                ['Para que serve o NuGet?', 'gerenciar pacotes e dependências do projeto'],
                [
                  'Qual a diferença entre `[Fact]` e `[Theory]`?',
                  'Fact é um teste simples; Theory roda com vários conjuntos de dados',
                ],
                ['Qual a ordem em `Assert.Equal`?', 'esperado primeiro, depois o valor atual'],
                [
                  'Para que serve um mock?',
                  'substituir uma dependência para testar a classe isoladamente',
                ],
                ['Cobertura de 100% garante qualidade?', 'não; importam as asserções'],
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
                'Próxima aula: **Web API com ASP.NET Core**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
