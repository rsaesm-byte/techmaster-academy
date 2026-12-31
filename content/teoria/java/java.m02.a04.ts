import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m02.a04',
  resumo:
    'Java POO: interfaces e classes abstratas, contratos, implementação múltipla, métodos default, static e private em interfaces, interfaces funcionais, injeção de dependência, e quando usar cada abstração.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Contratos e esqueletos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **interface** define um **contrato**: um conjunto de métodos que uma classe se compromete a oferecer, sem dizer **como**. Uma **classe abstrata** é um **esqueleto** parcialmente implementado, que não pode ser instanciada e serve de base para outras. As duas permitem **programar para abstrações**, e não para implementações concretas, deixando o código flexível e testável.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A interface é a **tomada padrão da parede**: qualquer aparelho que tenha o plugue certo funciona, seja secador ou carregador. Quem fornece a energia não precisa conhecer cada aparelho.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public interface Notificador {\n    void enviar(String destinatario, String mensagem);   // contrato\n}\n\npublic class NotificadorEmail implements Notificador {\n    @Override\n    public void enviar(String destinatario, String mensagem) {\n        System.out.println("E-mail para " + destinatario + ": " + mensagem);\n    }\n}\n\npublic class NotificadorSms implements Notificador {\n    @Override\n    public void enviar(String destinatario, String mensagem) {\n        System.out.println("SMS para " + destinatario + ": " + mensagem);\n    }\n}',
              legenda: 'Quem usa um `Notificador` não sabe nem precisa saber se é e-mail ou SMS.',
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
          titulo: 'Interface x classe abstrata',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Interface', 'Classe abstrata'],
              linhas: [
                [
                  'finalidade',
                  'contrato (o que fazer)',
                  'base parcial (o que fazer + um pouco de como)',
                ],
                ['estado (atributos de instância)', 'não tem', 'pode ter'],
                ['construtor', 'não', 'sim'],
                [
                  'herança múltipla',
                  'uma classe pode implementar **várias**',
                  'só **uma** superclasse',
                ],
                [
                  'métodos',
                  'abstratos, `default`, `static`, `private`',
                  'abstratos e concretos, de qualquer visibilidade',
                ],
                ['relação', '"sabe fazer" / "pode ser usado como"', '"é um tipo de"'],
                [
                  'quando usar',
                  'definir capacidades e permitir várias implementações',
                  'compartilhar código e estado entre subclasses próximas',
                ],
              ],
              legenda:
                'Regra prática: comece com **interface**; use classe abstrata quando houver código e estado comuns que valham a pena compartilhar.',
            },
          ],
        },
        {
          titulo: 'Recursos modernos de interfaces',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public interface Desconto {\n    double aplicar(double valor);                       // abstrato\n\n    default Desconto maisUm(Desconto outro) {           // método default: já vem pronto\n        return v -> outro.aplicar(this.aplicar(v));\n    }\n\n    static Desconto nenhum() { return v -> v; }         // método static de fábrica\n}\n\nDesconto dezPorCento = v -> v * 0.90;                   // lambda: interface com 1 método\nDesconto total = dezPorCento.maisUm(v -> v - 5);\nSystem.out.println(total.aplicar(100));                 // 85.0',
              legenda:
                'Uma **interface funcional** tem um único método abstrato e pode ser implementada com **lambda**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Interface funcional', 'Método', 'Uso'],
              linhas: [
                ['`Runnable`', '`run()`', 'tarefa sem entrada nem saída'],
                ['`Comparator<T>`', '`compare(a, b)`', 'ordenação'],
                ['`Function<T,R>`', '`apply(t)`', 'transformar'],
                ['`Predicate<T>`', '`test(t)`', 'filtrar'],
                ['`Consumer<T>`', '`accept(t)`', 'agir sobre um valor'],
                ['`Supplier<T>`', '`get()`', 'fornecer um valor'],
              ],
            },
          ],
        },
        {
          titulo: 'Classe abstrata em ação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public abstract class Relatorio {\n    public final String gerar() {                 // algoritmo fixo (Template Method)\n        return cabecalho() + corpo() + rodape();\n    }\n    protected String cabecalho() { return "== Relatório ==\\n"; }\n    protected abstract String corpo();            // cada subclasse implementa\n    protected String rodape() { return "\\n-- fim --"; }\n}\n\npublic class RelatorioChamados extends Relatorio {\n    @Override protected String corpo() { return "12 chamados abertos"; }\n}',
              legenda:
                'O esqueleto define a **ordem** dos passos, e as subclasses preenchem as partes variáveis.',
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
          titulo: 'Programar para a interface',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class ServicoChamados {\n    private final Notificador notificador;                  // depende da abstração\n\n    public ServicoChamados(Notificador notificador) {       // injeção de dependência\n        this.notificador = notificador;\n    }\n\n    public void fechar(String solicitante) {\n        // ... regras de fechar o chamado ...\n        notificador.enviar(solicitante, "Seu chamado foi fechado.");\n    }\n}\n\n// em produção\nvar servico = new ServicoChamados(new NotificadorEmail());\n\n// em teste: um "dublê" que só registra as chamadas\nvar enviadas = new java.util.ArrayList<String>();\nvar servicoTeste = new ServicoChamados((dest, msg) -> enviadas.add(dest + ":" + msg));',
              legenda:
                'Receber a dependência pelo construtor torna fácil trocar implementações e testar sem enviar e-mails de verdade.',
            },
          ],
        },
        {
          titulo: 'Como escolher',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique o que varia',
                  texto:
                    'O que pode mudar sem que o restante mude? (envio, armazenamento, cálculo.)',
                },
                {
                  titulo: 'Defina a interface mínima',
                  texto: 'Só os métodos que o cliente precisa.',
                },
                { titulo: 'Crie implementações', texto: 'Uma por variação.' },
                {
                  titulo: 'Injete pelo construtor',
                  texto: 'Quem cria o objeto escolhe a implementação.',
                },
                {
                  titulo: 'Considere a classe abstrata',
                  texto: 'Se as implementações repetem muito código, extraia uma base.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Interfaces que você já usa',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Interface', 'Implementações comuns', 'Para quê'],
              linhas: [
                ['`List`', '`ArrayList`, `LinkedList`', 'sequência'],
                ['`Map`', '`HashMap`, `TreeMap`', 'chave-valor'],
                ['`Comparable`', 'suas classes', 'ordem natural'],
                ['`Comparator`', 'lambdas', 'ordens alternativas'],
                ['`AutoCloseable`', 'arquivos, conexões', 'usar com try-with-resources'],
                ['`Iterable`', 'coleções', 'usar no for-each'],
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
                'Sistemas bem projetados dependem de **interfaces nas fronteiras**: repositórios de dados, clientes de API, serviços de e-mail. Isso permite trocar um banco por outro, simular serviços externos em testes e dividir o trabalho entre equipes que combinam o contrato e trabalham em paralelo. É a base de princípios como **Inversão de Dependência** (o "D" do SOLID) e dos frameworks de injeção (Spring).',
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
                '**Interface para tudo, sem necessidade:** uma interface com uma única implementação e sem motivo para variar só adiciona burocracia.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Interfaces "gordas"** com dezenas de métodos: obrigam implementações vazias. Divida em interfaces pequenas (Segregação de Interfaces).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Estado em classe abstrata mal pensado**, que acopla todas as subclasses.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Conflito de métodos `default`:** duas interfaces com o mesmo `default` exigem que a classe resolva explicitamente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `instanceof` em cadeia** para tratar cada implementação: sinal de que o comportamento deveria estar na interface.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mudar uma interface publicada** quebra todas as implementações; evolua com métodos `default`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Abstraia quando houver variação real ou necessidade de teste**, não "por precaução".',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um módulo calculava frete chamando diretamente a API de uma transportadora. Quando surgiu uma segunda transportadora, o código ficou cheio de `if`. A equipe criou a interface `CalculadoraFrete` e uma implementação por transportadora, escolhida por configuração. Nos testes, uma implementação falsa devolvia valores fixos. A terceira transportadora levou meio dia para entrar, sem alterar o código existente.',
            },
          ],
        },
        {
          titulo: 'Por dentro: lambdas e interfaces',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma lambda não é uma classe anônima disfarçada: o compilador a transforma em uma chamada especial (`invokedynamic`) e a JVM gera a implementação da interface funcional **em tempo de execução**, com custo baixo. O que torna isso possível é a regra de que uma interface funcional tenha **um único método abstrato**; a anotação `@FunctionalInterface` pede ao compilador que confira essa regra. É por isso que `Comparator`, `Runnable` e as interfaces de `java.util.function` aceitam lambdas e referências a métodos (`String::length`).',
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
                ['Interface', 'contrato; várias por classe'],
                ['Classe abstrata', 'esqueleto com estado e código'],
                ['`default`', 'método pronto em interface'],
                ['Funcional', 'um método abstrato, aceita lambda'],
                ['Injeção', 'receba a abstração no construtor'],
                ['Regra', 'comece com interface'],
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
                  'Qual a principal diferença entre interface e classe abstrata?',
                  'a interface define só o contrato e permite várias; a abstrata pode ter estado e código, mas só uma superclasse',
                ],
                ['O que é uma interface funcional?', 'uma interface com um único método abstrato'],
                [
                  'Para que serve injetar a dependência?',
                  'trocar implementações e facilitar testes',
                ],
                [
                  'O que é um método `default`?',
                  'um método com implementação dentro de uma interface',
                ],
                ['Quando não criar interface?', 'quando não há variação nem necessidade de teste'],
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
                'Próxima aula: **Enums, records e pacotes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
