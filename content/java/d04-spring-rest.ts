import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv19 = montar({
  id: 'java.m04.a04',
  titulo: 'Java profissional: APIs REST com Spring Boot',
  objetivo:
    'Criar uma API REST com Spring Boot, mapeando rotas, validando dados e devolvendo códigos HTTP corretos.',
  pre: ['java.m04.a03'],
  min: 30,
  diag: mc(
    'Qual código HTTP indica que um recurso foi criado?',
    '201',
    [
      ['200, que indica sucesso genérico em leituras', '201 é o específico para criação.'],
      ['404, que indica recurso não encontrado', 'É erro.'],
    ],
    'POST bem-sucedido costuma devolver 201.',
    0,
  ),
  simples: {
    titulo: 'Do Java à web',
    texto:
      '**Spring Boot** monta aplicações web prontas para rodar (servidor embutido).\n\n```\n@RestController\n@RequestMapping("/cursos")\nclass CursoController {\n\n    @GetMapping("/{id}")\n    Curso buscar(@PathVariable long id) { ... }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    Curso criar(@RequestBody @Valid Curso curso) { ... }\n}\n```\n\n- **Camadas:** Controller (HTTP) → Service (regras) → Repository (dados).\n- **Injeção de dependências:** o Spring entrega as classes de que você precisa (`@Service`, `@Autowired`/construtor).\n- **Spring Data JPA:** `interface CursoRepository extends JpaRepository<Curso, Long>` dá CRUD pronto.\n- **Validação:** `@NotBlank`, `@Min`, `@Valid`.\n- **HTTP:** GET lê (200), POST cria (201), PUT/PATCH atualiza, DELETE remove (204); erros: 400, 401, 403, 404, 500.\n- **Tratamento de erros:** `@ControllerAdvice`.\n\nGere o projeto em **start.spring.io**.',
    essencial:
      'Controller, Service e Repository organizam a API; o Spring injeta dependências; códigos HTTP comunicam o resultado.',
    guiado:
      'Para uma API:\n1. Gere o projeto no start.spring.io.\n2. Crie entidade e repositório.\n3. Crie o serviço.\n4. Exponha no controller.',
    tecnico:
      '**Inversão de controle**: o contêiner Spring cria e liga os objetos (beans). Use **DTOs** para não expor entidades. **Transações** com `@Transactional`. **Segurança** com Spring Security (JWT/OAuth2). Documente com **OpenAPI** (springdoc) e teste com `MockMvc`. Configure por **perfis** (`application-dev.yml`) e **variáveis de ambiente**, sem segredos no repositório.',
  },
  analogia: {
    titulo: 'Restaurante',
    texto:
      'O garçom (controller) recebe o pedido, a cozinha (service) segue a receita e a despensa (repository) guarda os ingredientes. Cada um cuida do seu papel.',
    limites: 'Um restaurante tem pessoas; o Spring liga as peças automaticamente.',
  },
  demo: {
    titulo: 'Código de status',
    instrucoes: 'Equivale à regra de escolher o status HTTP certo.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: ResponseEntity.status(...)\nfunction status(metodo, existe) {\n  if (metodo === "POST") return 201;\n  if (!existe) return 404;\n  return metodo === "DELETE" ? 204 : 200;\n}\nconsole.log(status("GET", true), status("GET", false), status("POST", false));',
    },
  },
  tecnica: {
    titulo: 'Anotações',
    texto:
      '- @RestController, @RequestMapping.\n- @GetMapping, @PostMapping.\n- @RequestBody, @PathVariable.\n- @Service, @Repository.',
  },
  diagrama: {
    titulo: 'Camadas',
    nos: [
      { forma: 'inicio', texto: 'Requisição HTTP' },
      { forma: 'passo', texto: 'Controller valida e delega' },
      { forma: 'passo', texto: 'Service aplica as regras' },
      { forma: 'fim', texto: 'Repository acessa o banco e devolve JSON' },
    ],
    descricao: 'Cada camada, um papel.',
  },
  exemplo: {
    titulo: 'Controller',
    codigo: {
      linguagem: 'java',
      fonte:
        '@RestController\n@RequestMapping("/cursos")\nclass CursoController {\n    @GetMapping("/{id}")\n    Curso buscar(@PathVariable long id) {\n        return servico.buscar(id);\n    }\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Expõe a classe como API.' },
      { linha: 3, texto: 'GET /cursos/{id}.' },
      { linha: 5, texto: 'Delega ao serviço.' },
    ],
  },
  guiado: [
    prever(
      'Qual status HTTP é adequado para um recurso não encontrado?',
      'GET /cursos/999',
      ['404'],
      '404 Not Found.',
      [{ resposta: '500', feedback: '500 é erro do servidor.' }],
      [],
      'java',
    ),
    mc(
      'Para que serve @RequestBody?',
      'Converter o JSON do corpo da requisição em um objeto Java',
      [
        ['Definir a rota que o método atende', 'Isso é o @GetMapping e similares.'],
        ['Escolher o banco de dados que será usado', 'Isso é a configuração.'],
      ],
      'Desserialização automática.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual status HTTP devolver após um DELETE bem-sucedido sem corpo?',
      'DELETE /cursos/1',
      ['204'],
      '204 No Content.',
      [],
      [],
      'java',
    ),
    mc(
      'Por que usar DTOs em vez de expor as entidades?',
      'Para controlar o que sai e entra na API sem acoplar ao banco',
      [
        ['Para a API ficar mais lenta e segura ao mesmo tempo', 'Não é o objetivo.'],
        ['Porque o Spring não aceita entidades em controllers', 'Aceita, mas não é recomendado.'],
      ],
      'Separa o contrato da persistência.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva status(metodo, existe): POST devolve 201; senão, se não existe devolve 404; senão DELETE devolve 204 e os demais devolvem 200.',
    'function status(metodo, existe) {\n  // seu código aqui\n}',
    'function status(metodo, existe) {\n  if (metodo === "POST") return 201;\n  if (!existe) return 404;\n  return metodo === "DELETE" ? 204 : 200;\n}',
    'status',
    [
      { argumentos: ['GET', true], esperado: 200 },
      { argumentos: ['GET', false], esperado: 404 },
      { argumentos: ['POST', false], esperado: 201 },
      { argumentos: ['DELETE', true], esperado: 204 },
    ],
    ['Teste POST primeiro.', 'Depois verifique se existe.'],
    'A API comunica o resultado por códigos HTTP.',
  ),
  rec: [
    associar(
      'Associe a anotação à função.',
      [
        ['@RestController', 'Classe que expõe endpoints'],
        ['@GetMapping', 'Responde a GET'],
        ['@Service', 'Camada de regras'],
        ['@Valid', 'Aciona a validação'],
      ],
      'Spring Boot.',
    ),
    completar(
      'Complete a anotação para criar recursos.',
      '___\nCurso criar(@RequestBody Curso c) { }',
      [{ aceitas: ['@PostMapping'], feedback: 'POST cria recursos.' }],
      'Devolva 201.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique as camadas de uma API Spring Boot.',
    modelo:
      'O controller recebe a requisição HTTP e valida os dados, o service aplica as regras de negócio e o repository acessa o banco. O Spring injeta as dependências entre as camadas e a API devolve códigos HTTP adequados.',
    rubrica: [
      'Citou controller, service e repository',
      'Citou injeção de dependências',
      'Citou códigos HTTP',
    ],
  },
  resumo: [
    'Spring Boot cria APIs com servidor embutido.',
    'Controller, Service e Repository.',
    'Injeção de dependências.',
    'Códigos HTTP comunicam o resultado.',
  ],
  cards: [
    ['Criar recurso?', 'POST e 201.'],
    ['Não achou?', '404.'],
    ['Gerar projeto?', 'start.spring.io.'],
    ['JSON para objeto?', '@RequestBody.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes de Computadores: HTTP e REST.',
      'SQL e Bancos de Dados: persistência com JPA.',
      'Python: FastAPI.',
    ],
    profissional: 'Spring Boot é a base de muitos serviços corporativos no Brasil.',
  },
  extra: {
    contexto:
      'Spring Boot é o framework mais usado para back-ends Java. Em poucas linhas você expõe uma API REST que outros sistemas (front-end, apps, serviços) consomem. É um dos caminhos mais comuns para empregos em Java.',
    fundamentos:
      '**REST em resumo:** recursos acessados por URLs e verbos HTTP.\n- `GET /chamados` (listar), `GET /chamados/5`, `POST /chamados` (criar), `PUT/PATCH` (atualizar), `DELETE`.\n- Troca de dados em **JSON**; status: 200, 201, 204, 400, 404, 500.\n\n**Spring Boot**\n- **Starters** (`spring-boot-starter-web`) trazem dependências prontas; **auto-configuração** e servidor embutido (Tomcat). `mvn spring-boot:run`.\n- **Anotações-chave:**\n  - `@SpringBootApplication` (ponto de entrada).\n  - `@RestController` e `@RequestMapping`/`@GetMapping`/`@PostMapping`.\n  - `@PathVariable` (parte da URL), `@RequestParam`, **`@RequestBody`** (JSON de entrada).\n  - `@Service`, `@Repository`, `@Component`.\n- **Injeção de dependência:** o Spring cria e entrega os objetos pelo **construtor**.\n\n**Camadas:** Controller (HTTP) → Service (regras) → Repository (dados, Spring Data JPA).\n\n**Validação:** `@Valid`, `@NotBlank`, `@Size` no DTO; retorne 400 com mensagem clara.\n\n**Tratamento de erros:** `@RestControllerAdvice` e `@ExceptionHandler` padronizam respostas.\n\n**Boas práticas:** DTOs (não exponha entidades), códigos de status corretos, **testes** com MockMvc, configurações em `application.properties`/`yml` e **segredos fora do código**.',
    casos:
      '**Caso 1 — endpoint simples.**\n`@GetMapping("/chamados/{id}")` devolve o chamado em JSON ou 404 se não existir.\n\n**Caso 2 — validação.**\nPOST com título vazio retorna 400 e "título é obrigatório", sem código manual de verificação.\n\n**Caso 3 — erro tratado.**\n`ChamadoNaoEncontradoException` convertida em 404 por um `@RestControllerAdvice`.',
  },
});
