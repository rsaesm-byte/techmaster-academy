import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const cz08 = montar({
  id: 'csharp.m02.a03',
  titulo: 'C#: interfaces e classes abstratas',
  objetivo: 'Definir contratos com interfaces e classes abstratas e programar para abstrações.',
  pre: ['csharp.m02.a02'],
  min: 30,
  diag: mc(
    'O que uma interface define?',
    'Um contrato de membros que as classes se comprometem a implementar',
    [
      ['O estado interno completo de cada objeto criado', 'Interfaces não guardam estado.'],
      ['O tamanho em memória que a classe vai ocupar', 'Não define memória.'],
    ],
    'Interface é contrato.',
    0,
  ),
  simples: {
    titulo: 'Contratos e esqueletos',
    texto:
      '```\ninterface IPagamento\n{\n    decimal Calcular(decimal valor);\n}\n\nclass Pix : IPagamento\n{\n    public decimal Calcular(decimal valor) => valor * 0.98m;\n}\n\nclass Cartao : IPagamento\n{\n    public decimal Calcular(decimal valor) => valor * 1.03m;\n}\n\nIPagamento p = new Pix();\n```\n\n- Nomes de interface começam com **I**.\n- Uma classe implementa **várias** interfaces.\n- **abstract class:** não pode ser instanciada; pode ter código e métodos abstratos.\n- **Implementação padrão** em interfaces (C# 8).\n- Programar para a interface facilita **testes** e troca de implementações.\n\n**Quando usar:** interface para capacidades (`IComparable`), classe abstrata para uma base com código comum.',
    essencial:
      'Interfaces definem contratos; classes abstratas definem esqueletos com código compartilhado.',
    guiado:
      'Ao escolher:\n1. Precisa só de contrato? Interface.\n2. Precisa de código comum? Classe abstrata.\n3. Precisa de várias? Interfaces.',
    tecnico:
      '**Injeção de dependências** depende de interfaces. A interface `IDisposable` libera recursos com `using`. **Implementação explícita** resolve conflitos de nomes. Em .NET, `IEnumerable<T>`, `IComparable<T>` e `IEquatable<T>` são contratos fundamentais. **Membros estáticos abstratos** em interfaces (C# 11) permitem contratos matemáticos genéricos.',
  },
  analogia: {
    titulo: 'Tomadas padronizadas',
    texto:
      'A tomada é a interface: qualquer aparelho que siga o padrão funciona, não importa o fabricante.',
    limites: 'Tomadas são físicas; interfaces são verificadas pelo compilador.',
  },
  demo: {
    titulo: 'Formas de pagar',
    instrucoes: 'Equivale a duas implementações da mesma interface.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: IPagamento com Pix e Cartao\nconst pix = { calcular: (v) => v * 0.98 };\nconst cartao = { calcular: (v) => v * 1.03 };\nfor (const p of [pix, cartao]) console.log(p.calcular(100).toFixed(2));',
    },
  },
  tecnica: {
    titulo: 'Em resumo',
    texto:
      '- interface IAlgo { }\n- class X : IAlgo, IOutra\n- abstract class\n- abstract void Metodo();',
  },
  diagrama: {
    titulo: 'Programar para o contrato',
    nos: [
      { forma: 'inicio', texto: 'Definir a interface' },
      { forma: 'passo', texto: 'Criar as implementações' },
      { forma: 'passo', texto: 'Usar a variável do tipo interface' },
      { forma: 'fim', texto: 'Trocar a implementação sem mudar o resto' },
    ],
    descricao: 'O resto do código só conhece o contrato.',
  },
  exemplo: {
    titulo: 'Classe abstrata',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'abstract class Forma\n{\n    public abstract double Area();\n    public string Descrever() => $"Área: {Area():F2}";\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Não pode ser instanciada.' },
      { linha: 3, texto: 'As filhas são obrigadas a implementar.' },
      { linha: 4, texto: 'Código comum compartilhado.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'IPagamento p = new Pix();\nConsole.WriteLine(p.Calcular(100m));',
      ['98'],
      '100 vezes 0,98.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Uma classe pode implementar quantas interfaces?',
      'Quantas forem necessárias',
      [
        ['Apenas uma, assim como na herança de classes', 'Pode implementar várias.'],
        ['Nenhuma, pois interfaces só servem para structs', 'Classes também implementam.'],
      ],
      'Isso compensa a herança simples.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que acontece com isto?',
      'var f = new Forma(); // Forma é abstract',
      ['erro de compilação', 'não compila', 'erro'],
      'Classes abstratas não podem ser instanciadas.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Por que programar para interfaces facilita testes?',
      'Porque permite trocar a implementação real por uma falsa no teste',
      [
        ['Porque interfaces tornam o código sempre mais rápido', 'Não tem relação com velocidade.'],
        ['Porque elimina a necessidade de qualquer teste manual', 'Testes continuam necessários.'],
      ],
      'Mocks e fakes implementam a interface.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene o uso de uma interface no projeto.',
    [
      'Definir a interface IPagamento',
      'Implementar Pix e Cartao',
      'Receber IPagamento no código de checkout',
      'Trocar a implementação sem alterar o checkout',
    ],
    'Contrato, implementações, uso e troca.',
  ),
  rec: [
    associar(
      'Associe o conceito ao uso.',
      [
        ['interface', 'Contrato de capacidades'],
        ['abstract class', 'Base com código comum'],
        ['IDisposable', 'Liberação de recursos'],
        ['abstract', 'Obriga a filha a implementar'],
      ],
      'Abstrações em C#.',
    ),
    completar(
      'Complete a implementação.',
      'class Pix ___ IPagamento { }',
      [{ aceitas: [':'], feedback: 'Os dois-pontos também servem para implementar.' }],
      'Um símbolo.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre interface e classe abstrata.',
    modelo:
      'Interface define um contrato de membros que várias classes podem implementar, sem guardar estado. A classe abstrata é uma base que não pode ser instanciada e pode ter código compartilhado, mas uma classe só herda de uma base.',
    rubrica: ['Descreveu a interface', 'Descreveu a classe abstrata', 'Comparou os usos'],
  },
  resumo: [
    'Interface é contrato.',
    'Classe abstrata é esqueleto.',
    'Várias interfaces, uma base.',
    'Facilita testes.',
  ],
  cards: [
    ['Prefixo?', 'I.'],
    ['Instanciar abstrata?', 'Não.'],
    ['Implementar várias?', 'Sim.'],
    ['Para testes?', 'Trocar implementações.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: SOLID.',
      'Java: interfaces.',
      'Arquitetura: injeção de dependências.',
    ],
    profissional: 'Sistemas profissionais dependem de abstrações, não de classes concretas.',
  },
  extra: {
    contexto:
      'Interfaces e classes abstratas definem **contratos**. Elas tornam o código flexível e testável e são a base da injeção de dependências usada em ASP.NET.',
    fundamentos:
      '**Interface:** contrato de membros (métodos, propriedades) sem implementação (por padrão).\n`public interface IPagavel { decimal CalcularPagamento(); }`\n`public class Boleto : IPagavel { public decimal CalcularPagamento() => ...; }`\n- Uma classe **pode implementar várias** interfaces (herda só uma classe).\n- Convenção: nomes começam com **`I`**.\n- **Implementação padrão** de interface (C# 8+) existe, mas use com cautela.\n- Permite polimorfismo entre tipos **sem parentesco**: `List<IPagavel>`.\n\n**Classe abstrata:** `public abstract class Forma { public abstract double Area(); public void Descrever() {...} }`\n- Pode ter **estado** e **código compartilhado**; não instancia.\n\n**Quando usar**\n- **Interface:** capacidade/papel ("é comparável", "é descartável", "é um repositório").\n- **Abstrata:** base comum com código e estado.\n\n**Interfaces úteis do .NET:** `IEnumerable<T>`, `IComparable<T>`, `IDisposable` (limpeza com `using`), `IEquatable<T>`.\n\n**Programe para a interface:** o consumidor depende de `IRepositorio`, e a implementação (SQL, memória, simulada) pode ser trocada, inclusive em testes.',
    casos:
      '**Caso 1 — meios de pagamento.**\n`Pix`, `Boleto`, `Cartao` implementam `IPagavel`; o carrinho só conhece a interface.\n\n**Caso 2 — teste com falso.**\nUm `RepositorioEmMemoria` implementa `IRepositorio` para testes, sem banco.\n\n**Caso 3 — recurso descartável.**\n`using var arquivo = new StreamReader(...)` chama `Dispose` (de `IDisposable`) ao sair do escopo.',
  },
});
