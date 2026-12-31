import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m02.a02',
  resumo:
    'Java POO: encapsulamento, modificadores de acesso, getters e setters, imutabilidade, membros static, constantes, this, validação em setters e design de classes que protegem seus invariantes.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Esconder o interior',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Encapsular** é **esconder os detalhes internos** de uma classe e expor apenas uma **interface pública** controlada. Os atributos ficam `private`, e o acesso se dá por métodos que podem **validar** e proteger o estado. Assim, a classe garante suas próprias regras (**invariantes**), e o resto do programa não precisa saber como ela funciona por dentro.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **painel de um carro**: você usa volante, pedais e botões (interface), sem mexer diretamente no motor. O fabricante pode trocar o motor sem que você perceba, e você não consegue quebrar o carro girando uma peça interna por engano.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Modificador', 'Quem enxerga'],
              linhas: [
                ['`private`', 'só a própria classe'],
                ['(sem modificador) pacote', 'classes do mesmo pacote'],
                ['`protected`', 'mesmo pacote e subclasses'],
                ['`public`', 'qualquer um'],
              ],
              legenda: 'Regra prática: comece tudo como `private` e abra apenas o necessário.',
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
          titulo: 'Getters, setters e invariantes',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class ContaBancaria {\n    private double saldo;                       // ninguém altera direto\n\n    public double getSaldo() { return saldo; }\n\n    public void depositar(double valor) {\n        if (valor <= 0) throw new IllegalArgumentException("Valor deve ser positivo");\n        saldo += valor;\n    }\n\n    public void sacar(double valor) {\n        if (valor <= 0 || valor > saldo)\n            throw new IllegalStateException("Saque inválido");\n        saldo -= valor;\n    }\n}',
              legenda:
                'Não há `setSaldo`: o saldo só muda por **operações do negócio** que preservam a regra "nunca fica negativo".',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Nem todo atributo precisa de getter e setter. Exponha **comportamentos** (`depositar`, `sacar`), não dados soltos.',
            },
          ],
        },
        {
          titulo: 'static: pertence à classe',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Membro', 'Pertence a', 'Exemplo'],
              linhas: [
                ['atributo de instância', 'cada objeto', '`saldo` de cada conta'],
                ['atributo `static`', 'a classe, compartilhado', '`static int totalContas`'],
                [
                  'método `static`',
                  'a classe; não usa `this`',
                  '`Math.sqrt(9)`, `Integer.parseInt(...)`',
                ],
                ['constante', 'a classe, imutável', '`static final double TAXA = 0.02;`'],
                ['bloco `static`', 'executa ao carregar a classe', 'inicializações únicas'],
              ],
              legenda:
                'Métodos `static` não acessam atributos de instância diretamente, pois não há "objeto atual".',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class Conta {\n    private static int proximoId = 1;            // compartilhado\n    public static final double LIMITE = 1000;    // constante\n\n    private final int id;\n\n    public Conta() { this.id = proximoId++; }    // cada conta recebe um id\n    public int getId() { return id; }\n\n    public static double aplicarTaxa(double valor) { return valor * 1.02; }\n}',
              legenda:
                '`Conta.LIMITE` e `Conta.aplicarTaxa(...)` são acessados pelo nome da classe.',
            },
          ],
        },
        {
          titulo: 'Imutabilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma classe **imutável** não muda depois de criada: todos os atributos são `final`, não há setters, e os métodos devolvem **novos objetos** em vez de alterar o atual (como a `String`). Objetos imutáveis são **simples, seguros em programas com várias threads** e podem ser compartilhados sem medo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public final class Dinheiro {\n    private final long centavos;\n    public Dinheiro(long centavos) { this.centavos = centavos; }\n    public Dinheiro somar(Dinheiro outro) {            // devolve um NOVO objeto\n        return new Dinheiro(this.centavos + outro.centavos);\n    }\n    public long getCentavos() { return centavos; }\n}',
              legenda:
                'Preferir imutabilidade quando possível é um dos conselhos mais valiosos do Java moderno.',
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
          titulo: 'Antes e depois do encapsulamento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                '// ANTES: qualquer código pode quebrar a regra\nclass ContaRuim { public double saldo; }\nContaRuim c = new ContaRuim();\nc.saldo = -500;                    // estado inválido, sem aviso\n\n// DEPOIS: a classe defende o seu estado\nContaBancaria conta = new ContaBancaria();\nconta.depositar(200);\nconta.sacar(50);\nSystem.out.println(conta.getSaldo());   // 150\n// conta.saldo = -500;              // erro de compilação: saldo é private',
              legenda: 'O compilador passa a **impedir** usos que violam o contrato da classe.',
            },
          ],
        },
        {
          titulo: 'Projetando uma classe',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste as regras (invariantes)',
                  texto: '"O saldo nunca é negativo", "o CPF é obrigatório".',
                },
                { titulo: 'Torne os atributos `private`', texto: 'E `final` quando não mudarem.' },
                {
                  titulo: 'Valide na entrada',
                  texto: 'Construtor e métodos que alteram o estado verificam os argumentos.',
                },
                {
                  titulo: 'Exponha comportamentos',
                  texto: 'Verbos do negócio em vez de setters genéricos.',
                },
                {
                  titulo: 'Devolva cópias de coleções internas',
                  texto: 'Ou versões somente leitura (`List.copyOf`).',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'private final List<String> tags = new ArrayList<>();\npublic List<String> getTags() { return List.copyOf(tags); }   // cópia imutável\npublic void adicionarTag(String t) { tags.add(Objects.requireNonNull(t)); }',
              legenda:
                'Devolver a lista interna permitiria que qualquer um a modificasse, quebrando o encapsulamento.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Encapsulamento reduz o **acoplamento**: código externo depende apenas do contrato, e a implementação pode mudar sem quebrar nada. Em times, é o que permite alterar uma classe com segurança, porque você sabe o que é público (contrato) e o que é interno (livre para mudar). Frameworks como Spring e Hibernate, porém, usam getters e setters e construtores vazios por convenção; saber **quando** seguir a convenção e quando proteger o estado é parte da maturidade profissional.',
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
                '**Getter e setter para tudo, sem validação:** é um atributo público disfarçado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Expor coleções internas** (`return itens;`): quem recebe pode alterar a lista.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Atributos `static` mutáveis** como "variáveis globais": criam acoplamento escondido e problemas com threads.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `static` para evitar criar objetos** em tudo: perde-se polimorfismo e testabilidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer `final`** em constantes e campos que não mudam.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Validar só na interface:** a validação precisa estar na classe, que é o último guardião.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`final` em referência não torna o objeto imutável:** `final List<String> l` impede reatribuir `l`, mas ainda permite `l.add(...)`.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um sistema de pedidos, um relatório alterava a lista de itens do pedido para "limpar" dados e, sem querer, apagava os itens do pedido original: o `getItens()` devolvia a lista interna. A correção foi retornar `List.copyOf(itens)` e criar o método `removerItem(...)` com as regras do negócio. A equipe passou a revisar toda classe que devolve coleções, buscando esse tipo de vazamento.',
            },
          ],
        },
        {
          titulo: 'Por dentro: módulos e acesso',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Desde o Java 9, o sistema de **módulos** (`module-info.java`) permite esconder pacotes inteiros: mesmo uma classe `public` pode ficar inacessível fora do módulo se o pacote não for exportado. Isso leva o encapsulamento a um nível maior, o da **biblioteca**, e é a base da própria plataforma Java, que separa APIs públicas de classes internas. Para projetos comuns, pacotes bem organizados e `private` por padrão já oferecem a maior parte do benefício.',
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
                ['Encapsular', 'esconder o interior, expor um contrato'],
                ['`private`', 'padrão para atributos'],
                ['Invariante', 'regra que a classe sempre garante'],
                ['`static`', 'pertence à classe, não ao objeto'],
                ['Imutável', '`final`, sem setters, devolve novos objetos'],
                ['Coleções', 'devolva cópias'],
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
                  'Por que atributos devem ser privados?',
                  'para a classe proteger suas regras e poder mudar por dentro',
                ],
                [
                  'O que é um método `static`?',
                  'um método da classe, que não depende de um objeto',
                ],
                ['O que torna uma classe imutável?', 'atributos `final` e ausência de setters'],
                [
                  'Por que devolver `List.copyOf`?',
                  'para impedir que o chamador altere a lista interna',
                ],
                [
                  '`final` em uma referência torna o objeto imutável?',
                  'não, só impede reatribuir a referência',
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
                'Próxima aula: **Herança e polimorfismo**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
