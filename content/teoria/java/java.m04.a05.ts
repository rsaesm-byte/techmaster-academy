import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m04.a05',
  resumo:
    'Projeto final em Java: API de chamados, requisitos, modelagem, camadas, validações, regras de negócio, testes, persistência, documentação, empacotamento, CI e um roteiro de evolução para portfólio.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Juntando tudo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No projeto final, você reúne o que viu: **tipos e POO**, **coleções e streams**, **exceções**, **testes**, **Maven**, **Spring Boot** e **Git/GitHub**. O objetivo é construir uma **API de chamados** (um mini service desk) pequena, mas **completa e profissional**: com regras claras, validação, testes, documentação e um pipeline de CI. É também um excelente **item de portfólio**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como o **trabalho de conclusão de um curso técnico**: não é preciso ser enorme, mas deve mostrar que você sabe projetar, construir, testar e explicar um sistema do começo ao fim.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Requisito', 'Descrição'],
              linhas: [
                [
                  'abrir chamado',
                  'título, descrição, prioridade e solicitante; status inicial ABERTO',
                ],
                ['consultar', 'por id e listagem com filtro por status e prioridade'],
                ['atender', 'mudar para EM_ATENDIMENTO atribuindo um técnico'],
                ['comentar', 'adicionar comentários ao chamado'],
                ['fechar', 'somente a partir de EM_ATENDIMENTO; registra a solução e a data'],
                [
                  'regra de prazo',
                  'prioridade define o prazo (SLA); chamados vencidos aparecem em um relatório',
                ],
                ['erros claros', 'respostas padronizadas com código HTTP correto'],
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
          titulo: 'Modelagem do domínio',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public enum Status { ABERTO, EM_ATENDIMENTO, FECHADO }\npublic enum Prioridade {\n    BAIXA(72), MEDIA(24), ALTA(8), CRITICA(2);\n    private final int prazoHoras;\n    Prioridade(int h) { this.prazoHoras = h; }\n    public int prazoHoras() { return prazoHoras; }\n}\n\n@Entity\npublic class Chamado {\n    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;\n    private String titulo;\n    @Enumerated(EnumType.STRING) private Status status = Status.ABERTO;\n    @Enumerated(EnumType.STRING) private Prioridade prioridade;\n    private Instant abertoEm = Instant.now();\n    private Instant prazo;\n    private String tecnico;\n\n    public void atender(String tecnico) {\n        if (status != Status.ABERTO) throw new RegraDeNegocio("Só chamados abertos podem ser atendidos");\n        this.tecnico = Objects.requireNonNull(tecnico);\n        this.status = Status.EM_ATENDIMENTO;\n    }\n    public void fechar() {\n        if (status != Status.EM_ATENDIMENTO) throw new RegraDeNegocio("Só chamados em atendimento podem ser fechados");\n        this.status = Status.FECHADO;\n    }\n    public boolean vencido(Instant agora) { return status != Status.FECHADO && agora.isAfter(prazo); }\n}',
              legenda:
                'As **regras de transição** ficam na própria entidade, que protege seu estado.',
            },
          ],
        },
        {
          titulo: 'Arquitetura e pacotes',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'br.com.chamados\n ├── ChamadosApplication.java\n ├── dominio/       Chamado, Status, Prioridade, RegraDeNegocio\n ├── api/           ChamadoController, dto/ (records), TratadorDeErros\n ├── servico/       ChamadoService\n └── repositorio/   ChamadoRepository\nsrc/test/java/...   testes de domínio, serviço (mocks) e API (MockMvc)',
              legenda:
                'Dependências apontam para **dentro**: API → serviço → domínio. O domínio não conhece o Spring.',
            },
          ],
        },
        {
          titulo: 'Plano de endpoints',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Verbo e caminho', 'Ação', 'Resposta'],
              linhas: [
                ['`POST /chamados`', 'abrir', '201 + chamado criado'],
                ['`GET /chamados/{id}`', 'consultar', '200 ou 404'],
                [
                  '`GET /chamados?status=ABERTO&prioridade=ALTA`',
                  'listar com filtros',
                  '200 + lista',
                ],
                ['`PATCH /chamados/{id}/atendimento`', 'atender (técnico no corpo)', '200 ou 409'],
                ['`POST /chamados/{id}/comentarios`', 'comentar', '201'],
                ['`PATCH /chamados/{id}/fechamento`', 'fechar', '200 ou 409'],
                ['`GET /relatorios/vencidos`', 'chamados fora do prazo', '200'],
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
          titulo: 'Roteiro de construção',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Crie o repositório e o projeto',
                  texto: 'Spring Initializr, `.gitignore`, README inicial e primeiro commit.',
                },
                {
                  titulo: 'Modele o domínio com testes primeiro',
                  texto: 'Teste as regras de transição de status antes de ligar ao Spring.',
                },
                {
                  titulo: 'Implemente repositório e serviço',
                  texto: 'Com H2 em desenvolvimento e PostgreSQL por perfil.',
                },
                {
                  titulo: 'Exponha a API',
                  texto: 'Controllers, DTOs (records), validação e tratamento de erros.',
                },
                {
                  titulo: 'Escreva testes de API',
                  texto: '`MockMvc` cobrindo sucesso e erros (404, 400, 409).',
                },
                {
                  titulo: 'Documente',
                  texto: 'OpenAPI/Swagger e um README com exemplos de requisições.',
                },
                {
                  titulo: 'Automatize',
                  texto: 'Workflow do GitHub Actions rodando `mvn verify` a cada PR.',
                },
                { titulo: 'Empacote', texto: '`mvn package` e `Dockerfile` simples (opcional).' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                '@Test\nvoid naoPermiteFecharChamadoAberto() {\n    var chamado = new Chamado("Rede lenta", Prioridade.ALTA);\n    assertThrows(RegraDeNegocio.class, chamado::fechar);\n}\n\n@Test\nvoid atenderMudaStatusEAtribuiTecnico() {\n    var chamado = new Chamado("Rede lenta", Prioridade.ALTA);\n    chamado.atender("Carlos");\n    assertEquals(Status.EM_ATENDIMENTO, chamado.getStatus());\n}',
              legenda:
                'Começar pelos testes de domínio garante que as regras funcionem antes mesmo de existir uma API.',
            },
          ],
        },
        {
          titulo: 'Exemplo de uso da API',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'curl -X POST http://localhost:8080/chamados \\\n  -H "Content-Type: application/json" \\\n  -d \'{"titulo":"Rede lenta no 3º andar","prioridade":"ALTA","solicitante":"ana@empresa.com"}\'\n\ncurl "http://localhost:8080/chamados?status=ABERTO"\ncurl -X PATCH http://localhost:8080/chamados/1/atendimento \\\n  -H "Content-Type: application/json" -d \'{"tecnico":"Carlos"}\'',
              legenda: 'Use dados **sintéticos** nos exemplos e no banco de demonstração.',
            },
          ],
        },
        {
          titulo: 'Como apresentar no portfólio',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Conteúdo'],
              linhas: [
                [
                  'README',
                  'o que é, tecnologias, como rodar, exemplos de requisições, decisões de projeto',
                ],
                ['Diagrama', 'camadas e entidades (Mermaid no próprio README)'],
                ['Testes', 'selo do CI e instruções de execução'],
                ['Demonstração', 'coleção Postman/Bruno ou Swagger publicado'],
                ['Roadmap', 'o que faria a seguir (segurança, paginação, filas)'],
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
                'Um projeto como este é exatamente o que entrevistadores pedem para discutir: por que essa estrutura de pacotes, como protegeu as regras do domínio, como testou, como trataria autenticação e escala. Pode ser evoluído com paginação, autenticação JWT, migrações (Flyway), filas de notificação, observabilidade (logs estruturados e métricas) e implantação em contêiner. Cada evolução vira uma nova conversa técnica e um novo commit no seu histórico.',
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
                '**Começar pela tecnologia e não pelas regras:** defina antes quais transições são válidas e quais erros existem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Regras de negócio no controller** ou duplicadas em vários lugares.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escopo gigante:** tente poucos requisitos, bem feitos, antes de aumentar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem testes de erro:** só o caminho feliz não prova robustez.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dados reais** no repositório ou nas demonstrações.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Segredos no código ou no histórico** (senhas de banco, chaves).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**README sem instruções que funcionem:** teste em uma pasta limpa antes de publicar.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Projeto não é produto:** deixe claro no README o que **não** está coberto (autenticação, alta disponibilidade), em vez de fingir que está.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao revisar o projeto de um colega, uma pessoa percebeu que o fechamento do chamado aceitava qualquer status anterior e que um chamado fechado podia ser "atendido" de novo. Os testes de transição, escritos depois do código, cobriam só um caminho. A equipe criou uma **tabela de transições válidas** no domínio e um teste para cada par inválido (3 estados x 3 estados). A tabela virou documentação e teste ao mesmo tempo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: próximos passos de um sistema real',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para levar o projeto a um nível de produção, considere: **autenticação e autorização** (Spring Security, JWT ou OAuth2, papéis de solicitante, técnico e gestor); **paginação e ordenação** nas listagens; **migrações de banco** (Flyway) em vez de criação automática de tabelas; **observabilidade** (logs estruturados, métricas com Micrometer, rastreamento); **resiliência** (tempos limite e tentativas ao chamar outros serviços); **notificações assíncronas** por fila (RabbitMQ ou Kafka) e **implantação** em contêiner com configuração por ambiente. Cada item é uma boa evolução de portfólio e um tópico de estudo.',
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
                ['Domínio', 'regras e estados protegidos na entidade'],
                ['Camadas', 'API → serviço → domínio/repositório'],
                ['Testes', 'domínio, serviço e API'],
                ['Erros', 'códigos HTTP e mensagens padronizadas'],
                ['CI', '`mvn verify` a cada PR'],
                ['Portfólio', 'README, diagrama, demonstração'],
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
                ['Onde ficam as regras de transição de status?', 'no domínio, na própria entidade'],
                [
                  'Por que começar pelos testes de domínio?',
                  'para garantir as regras antes de depender do framework',
                ],
                ['Que código HTTP indica conflito de estado?', '409'],
                [
                  'O que um bom README deve incluir?',
                  'objetivo, tecnologias, como rodar, exemplos e decisões',
                ],
                [
                  'Que evolução tornaria o projeto mais próximo de produção?',
                  'autenticação, migrações, paginação e observabilidade',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **Java**.',
                'Pratique construindo a API de chamados e publicando-a no GitHub com testes e CI.',
                'Próximos passos naturais: **C#** e **ASP.NET**, para comparar linguagens e frameworks.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
