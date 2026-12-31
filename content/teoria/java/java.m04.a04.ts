import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m04.a04',
  resumo:
    'Java profissional: APIs REST com Spring Boot, controllers, serviços e repositórios, injeção de dependência, JPA, DTOs com records, validação, tratamento de erros, códigos HTTP, configuração, testes de API e segurança básica.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do Java à web',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Spring Boot** é o framework Java mais usado para criar **APIs REST** e serviços web. Ele cuida da configuração do servidor, da injeção de dependências, da conversão entre JSON e objetos e da integração com banco de dados, de modo que você escreve principalmente **regras de negócio**. Um projeto novo sobe com um comando e já responde a requisições HTTP.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O Spring é um **restaurante com cozinha montada**: você escreve as receitas (controllers, serviços), e a infraestrutura (servidor, conexões, tradução JSON) já está pronta e conectada.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Cliente HTTP --JSON--> [Controller] --> [Service] --> [Repository] --> Banco de dados\n   GET /chamados/42       recebe o pedido   regras de negócio   acesso a dados\n   <-- 200 + JSON ------   devolve resposta',
              legenda:
                'Camadas com responsabilidades separadas: **Controller** (HTTP), **Service** (negócio), **Repository** (dados).',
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
          titulo: 'Os blocos do Spring Boot',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Anotação', 'Papel'],
              linhas: [
                ['`@SpringBootApplication`', 'ponto de partida: configura e varre as classes'],
                ['`@RestController`', 'classe que atende requisições HTTP e devolve JSON'],
                [
                  '`@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`',
                  'liga um método a um verbo e caminho',
                ],
                ['`@PathVariable` / `@RequestParam`', 'valor da URL / parâmetro de consulta'],
                ['`@RequestBody`', 'converte o JSON da requisição em objeto'],
                ['`@Service`', 'classe de regras de negócio'],
                ['`@Repository` / `JpaRepository`', 'acesso ao banco'],
                ['`@Entity`', 'classe mapeada para tabela'],
                ['`@Valid`', 'aciona a validação de dados'],
                ['`@ControllerAdvice`', 'tratamento global de erros'],
              ],
            },
          ],
        },
        {
          titulo: 'Um controller completo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                '@RestController\n@RequestMapping("/chamados")\npublic class ChamadoController {\n    private final ChamadoService servico;                 // injeção pelo construtor\n\n    public ChamadoController(ChamadoService servico) { this.servico = servico; }\n\n    @GetMapping("/{id}")\n    public ChamadoResposta buscar(@PathVariable Long id) {\n        return servico.buscar(id);\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public ChamadoResposta abrir(@Valid @RequestBody NovoChamado dados) {\n        return servico.abrir(dados);\n    }\n}\n\npublic record NovoChamado(@NotBlank String titulo, @NotNull Prioridade prioridade) { }\npublic record ChamadoResposta(Long id, String titulo, String status) { }',
              legenda:
                'Records como **DTOs** (objetos de transferência) separam o contrato da API das entidades do banco.',
            },
          ],
        },
        {
          titulo: 'Códigos de status HTTP',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Código', 'Significado', 'Quando usar'],
              linhas: [
                ['200 OK', 'sucesso', 'consulta ou atualização'],
                ['201 Created', 'criado', 'POST bem-sucedido'],
                ['204 No Content', 'sem corpo', 'exclusão'],
                ['400 Bad Request', 'dados inválidos', 'falha de validação'],
                ['401 / 403', 'não autenticado / sem permissão', 'segurança'],
                ['404 Not Found', 'não existe', 'recurso inexistente'],
                ['409 Conflict', 'conflito', 'duplicidade, estado inválido'],
                ['500 Internal Server Error', 'erro inesperado', 'falha do servidor'],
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
          titulo: 'Serviço, repositório e entidade',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                '@Entity\npublic class Chamado {\n    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n    private String titulo;\n    @Enumerated(EnumType.STRING)\n    private Status status = Status.ABERTO;\n    // construtor vazio exigido pelo JPA, getters...\n}\n\npublic interface ChamadoRepository extends JpaRepository<Chamado, Long> {\n    List<Chamado> findByStatus(Status status);          // consulta gerada pelo nome\n}\n\n@Service\npublic class ChamadoService {\n    private final ChamadoRepository repo;\n    public ChamadoService(ChamadoRepository repo) { this.repo = repo; }\n\n    public ChamadoResposta buscar(Long id) {\n        var c = repo.findById(id).orElseThrow(() -> new ChamadoNaoEncontrado(id));\n        return new ChamadoResposta(c.getId(), c.getTitulo(), c.getStatus().name());\n    }\n}',
              legenda:
                'O `JpaRepository` já oferece `save`, `findById`, `findAll`, `delete`... sem escrever SQL.',
            },
          ],
        },
        {
          titulo: 'Tratamento global de erros',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                '@RestControllerAdvice\npublic class TratadorDeErros {\n    @ExceptionHandler(ChamadoNaoEncontrado.class)\n    public ResponseEntity<Map<String, String>> naoEncontrado(ChamadoNaoEncontrado e) {\n        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("erro", e.getMessage()));\n    }\n\n    @ExceptionHandler(MethodArgumentNotValidException.class)\n    public ResponseEntity<Map<String, String>> invalido(MethodArgumentNotValidException e) {\n        var erros = new HashMap<String, String>();\n        e.getBindingResult().getFieldErrors()\n            .forEach(f -> erros.put(f.getField(), f.getDefaultMessage()));\n        return ResponseEntity.badRequest().body(erros);\n    }\n}',
              legenda:
                'Um único lugar converte exceções em respostas HTTP padronizadas, sem `try/catch` espalhado.',
            },
          ],
        },
        {
          titulo: 'Roteiro para criar uma API',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Gere o projeto',
                  texto: 'Spring Initializr: Web, JPA, Validation, banco H2 ou PostgreSQL.',
                },
                {
                  titulo: 'Modele entidades e DTOs',
                  texto: 'Entidade para o banco; record para a API.',
                },
                {
                  titulo: 'Crie repositório, serviço e controller',
                  texto: 'Cada camada com sua responsabilidade.',
                },
                { titulo: 'Valide e trate erros', texto: '`@Valid` e `@RestControllerAdvice`.' },
                {
                  titulo: 'Teste com `MockMvc` ou `@SpringBootTest`',
                  texto: 'Verifique status, JSON e regras.',
                },
                {
                  titulo: 'Documente',
                  texto: 'OpenAPI/Swagger (springdoc) gera a documentação interativa.',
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
                'Spring Boot é, de longe, a escolha mais comum para back-ends Java corporativos: bancos, varejo, saúde e governo rodam serviços escritos nele. Conhecer a divisão em camadas, a injeção de dependência, o mapeamento para JSON e para o banco, e o tratamento padronizado de erros abre portas para vagas de back-end e facilita entender sistemas legados. Os mesmos conceitos aparecem em ASP.NET (C#), NestJS (TypeScript) e FastAPI (Python).',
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
                '**Expor entidades JPA diretamente na API:** vaza campos internos, acopla o contrato ao banco e causa problemas de serialização. Use DTOs.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Regras de negócio no controller:** ele deve só traduzir HTTP. Regras vão no serviço.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Problema N+1 no JPA:** uma consulta para a lista e uma por item. Use `JOIN FETCH` ou projeções.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar nos dados do cliente:** valide tudo (`@Valid`) e nunca monte SQL com texto recebido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Devolver stack trace e detalhes internos** em respostas de erro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Segredos em `application.properties` versionado:** use variáveis de ambiente ou cofre.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`ddl-auto=update` em produção:** deixe as mudanças de esquema a cargo de migrações (Flyway ou Liquibase).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança não é opcional:** sem Spring Security, qualquer pessoa chama sua API. Autentique (JWT/OAuth2), autorize e use HTTPS.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma API de chamados devolvia a entidade `Usuario` inteira, inclusive o campo `senhaHash`, porque alguém esqueceu de ocultá-lo. A correção foi criar um `UsuarioResposta` (record) com apenas os campos públicos e um teste que falha se algum campo sensível aparecer no JSON. Desde então, a regra da equipe é: **nunca devolver entidade do banco para fora**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que é injeção de dependência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Spring mantém um **contêiner** que cria os objetos (os *beans*) e **entrega a cada classe as dependências que ela pede** no construtor. Em vez de `new ChamadoRepository()` dentro do serviço, você declara `ChamadoService(ChamadoRepository repo)` e o contêiner injeta a implementação. Isso permite trocar partes em testes (um repositório falso), configurar por ambiente e aplicar comportamentos transversais (transações com `@Transactional`, segurança, cache) por meio de **proxies**, sem poluir o código de negócio. É a aplicação prática do princípio de Inversão de Dependência que vimos com interfaces.',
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
                ['Controller', 'traduz HTTP'],
                ['Service', 'regras de negócio'],
                ['Repository', 'dados com JPA'],
                ['DTO / record', 'contrato da API'],
                ['`@Valid` + advice', 'validação e erros padronizados'],
                ['Segurança', 'HTTPS, autenticação e segredos fora do código'],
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
                  'Qual a responsabilidade do controller?',
                  'receber a requisição HTTP e devolver a resposta, delegando ao serviço',
                ],
                [
                  'Por que usar DTOs?',
                  'para não expor entidades e manter o contrato independente do banco',
                ],
                [
                  'O que é injeção de dependência?',
                  'o contêiner entrega ao objeto as dependências que ele precisa',
                ],
                ['Qual status HTTP devolver ao criar um recurso?', '201 Created'],
                [
                  'O que é o problema N+1?',
                  'uma consulta extra por item de uma lista, causando lentidão',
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
                'Próxima aula: **Projeto final: API de chamados em Java**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
