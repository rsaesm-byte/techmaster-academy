import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'nodejs.m01.a04',
  resumo:
    'API REST em Node: princípios REST, recursos e verbos, validação com Zod, erros padronizados, paginação, integração com banco SQL (pg, Prisma ou Knex), parâmetros preparados, transações, autenticação com JWT e documentação OpenAPI.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma API de verdade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **API REST** expõe **recursos** (chamados, clientes, pedidos) em URLs, usa os **verbos HTTP** para as ações e devolve **JSON** com **códigos de status** adequados. Para ser utilizável por outras equipes e aplicativos, precisa de **validação** das entradas, **erros padronizados**, **paginação**, **segurança** e **persistência** em banco de dados.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **balcão de atendimento bem organizado**: cada guichê (recurso) tem uma função, o formulário (JSON) é conferido antes de ser aceito (validação), e a resposta é sempre no mesmo formato, inclusive quando o pedido é recusado.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Requisição', 'Resposta'],
              linhas: [
                ['listar', '`GET /chamados?pagina=1&limite=20`', '200 + lista e total'],
                ['consultar', '`GET /chamados/42`', '200 ou 404'],
                ['criar', '`POST /chamados`', '201 + `Location`'],
                ['atualizar', '`PATCH /chamados/42`', '200, 404 ou 409'],
                ['remover', '`DELETE /chamados/42`', '204'],
                ['entrada inválida', '—', '400 ou 422 com detalhes'],
                ['sem login / sem permissão', '—', '401 / 403'],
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
          titulo: 'Validação com esquema',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "import { z } from 'zod';\n\nconst novoChamado = z.object({\n  titulo: z.string().trim().min(5).max(100),\n  prioridade: z.enum(['baixa', 'media', 'alta']).default('media'),\n  prazo: z.coerce.date().optional(),\n});\n\nfunction validar(esquema) {\n  return (req, res, next) => {\n    const r = esquema.safeParse(req.body);\n    if (!r.success) {\n      return res.status(400).json({ erro: 'Dados inválidos', detalhes: r.error.flatten().fieldErrors });\n    }\n    req.body = r.data;                       // já limpo e tipado\n    next();\n  };\n}\n\napp.post('/chamados', validar(novoChamado), criar);",
              legenda:
                'O esquema documenta e **garante** o formato: o resto do código recebe dados já confiáveis.',
            },
          ],
        },
        {
          titulo: 'Banco de dados com parâmetros preparados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "import pg from 'pg';\nconst pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });\n\nexport async function listar({ status, limite, deslocamento }) {\n  const { rows } = await pool.query(\n    `SELECT id, titulo, status FROM chamados\n     WHERE ($1::text IS NULL OR status = $1)\n     ORDER BY id DESC LIMIT $2 OFFSET $3`,\n    [status ?? null, limite, deslocamento]            // valores SEMPRE como parâmetros\n  );\n  return rows;\n}\n\nexport async function criar({ titulo, prioridade }) {\n  const { rows } = await pool.query(\n    'INSERT INTO chamados (titulo, prioridade) VALUES ($1, $2) RETURNING *',\n    [titulo, prioridade]\n  );\n  return rows[0];\n}",
              legenda:
                '`$1`, `$2`... são **parâmetros**: o driver envia o valor separado do SQL, impedindo injeção.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Opção', 'Perfil'],
              linhas: [
                ['`pg` / `mysql2` (driver)', 'SQL manual, controle total'],
                ['Knex', 'construtor de consultas'],
                ['Prisma / Drizzle', 'ORM com esquema tipado e migrações'],
                ['Sequelize / TypeORM', 'ORMs tradicionais'],
              ],
            },
          ],
        },
        {
          titulo: 'Paginação e autenticação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "// paginação com limites\nconst pagina = Math.max(1, Number(req.query.pagina) || 1);\nconst limite = Math.min(100, Number(req.query.limite) || 20);\nconst itens = await repo.listar({ limite, deslocamento: (pagina - 1) * limite });\n\n// autenticação com JWT\nimport jwt from 'jsonwebtoken';\nexport function autenticar(req, res, next) {\n  const token = req.headers.authorization?.replace('Bearer ', '');\n  try {\n    req.usuario = jwt.verify(token, process.env.JWT_SEGREDO);\n    next();\n  } catch {\n    res.status(401).json({ erro: 'Token inválido ou expirado' });\n  }\n}",
              legenda:
                'O token **assinado** prova quem é o usuário; o segredo nunca vai no código.',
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
          titulo: 'Camadas do recurso "chamados"',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "// servico\nexport async function fechar(id, usuario) {\n  const chamado = await repo.buscar(id);\n  if (!chamado) throw new ErroHttp(404, 'Chamado não encontrado');\n  if (chamado.status === 'fechado') throw new ErroHttp(409, 'Chamado já fechado');\n  if (usuario.perfil !== 'tecnico') throw new ErroHttp(403, 'Sem permissão');\n  return repo.atualizarStatus(id, 'fechado');\n}\n\n// controlador\nexport const fecharChamado = assincrono(async (req, res) => {\n  const atualizado = await servico.fechar(Number(req.params.id), req.usuario);\n  res.json(atualizado);\n});",
              legenda: 'A regra de negócio fica no serviço; o controlador só traduz HTTP.',
            },
          ],
        },
        {
          titulo: 'Transação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "const cliente = await pool.connect();\ntry {\n  await cliente.query('BEGIN');\n  const { rows } = await cliente.query('INSERT INTO chamados (titulo) VALUES ($1) RETURNING id', [titulo]);\n  await cliente.query('INSERT INTO historico (chamado_id, acao) VALUES ($1, $2)', [rows[0].id, 'aberto']);\n  await cliente.query('COMMIT');\n} catch (e) {\n  await cliente.query('ROLLBACK');\n  throw e;\n} finally {\n  cliente.release();                         // devolve a conexão ao pool\n}",
              legenda:
                'Sem transação, uma falha entre os dois `INSERT` deixaria dados inconsistentes.',
            },
          ],
        },
        {
          titulo: 'Roteiro para criar um recurso',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Modele a tabela e o esquema de validação',
                  texto: 'Colunas, restrições e regras (tamanhos, valores aceitos).',
                },
                { titulo: 'Escreva o repositório', texto: 'SQL parametrizado ou ORM.' },
                { titulo: 'Escreva o serviço', texto: 'Regras, conflitos e permissões.' },
                {
                  titulo: 'Escreva controlador e rotas',
                  texto: 'Verbos, status e formato de resposta.',
                },
                {
                  titulo: 'Teste com o `supertest`',
                  texto: 'Casos de sucesso, validação, 404, 409 e 401.',
                },
                { titulo: 'Documente', texto: 'OpenAPI/Swagger com exemplos.' },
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
                'A maior parte do trabalho de back-end é exatamente isto: receber dados, validar, aplicar regras, persistir e responder de forma previsível. Uma API bem desenhada reduz dúvidas entre equipes, facilita o front-end e torna os testes simples. Guardar bem a **fronteira de segurança** (validação, autenticação, autorização, limites de tamanho e taxa) é o que separa um projeto didático de um sistema de produção.',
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
                '**SQL concatenado com entrada do usuário:** injeção de SQL. Use sempre parâmetros.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem validação:** dados inesperados corrompem o banco ou quebram regras.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Autorização só na tela:** a API precisa verificar se **aquele** usuário pode agir **naquele** recurso (evita IDOR).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Listagens sem paginação ou limite:** uma consulta derruba o servidor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Segredos de JWT fracos, tokens que nunca expiram** ou guardados em local inseguro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Retornar o registro inteiro do banco** (inclusive `senha_hash`): crie respostas explícitas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer `client.release()`:** esgota o pool de conexões.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Senhas:** guarde apenas *hash* com **bcrypt/argon2** e *salt*, nunca em texto ou com hash simples como MD5/SHA1.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma API devolvia `GET /usuarios/:id` para qualquer usuário autenticado. Alguém percebeu que trocando o número na URL conseguia ver dados de outras pessoas (**IDOR**, referência direta insegura a objeto). A correção foi comparar `req.usuario.id` com o dono do recurso (ou exigir perfil administrativo) no **serviço**, e escrever um teste que garante o 403. Autenticar não é autorizar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o pool e o custo da conexão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Abrir uma conexão com o banco envolve rede, autenticação e alocação de memória; por isso as aplicações mantêm um **pool** de conexões reaproveitadas (por padrão, 10 no `pg`). Cada `pool.query` pega uma conexão livre, executa e devolve; se todas estiverem ocupadas, as requisições **esperam na fila**. Consultas lentas e transações esquecidas abertas ocupam conexões e deixam a API lenta mesmo com CPU baixa. O tamanho do pool deve considerar o limite do banco (`max_connections`) e o número de instâncias da aplicação.',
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
                ['REST', 'recursos + verbos + status + JSON'],
                ['Validação', 'esquemas (Zod) na fronteira'],
                ['SQL', 'sempre com parâmetros'],
                ['Paginação', '`limite` com teto e `pagina`'],
                ['Segurança', 'autenticar, autorizar e limitar'],
                ['Conexões', 'pool, `release` e transações'],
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
                  'Que status devolver para dados inválidos?',
                  '400 (ou 422), com detalhes dos campos',
                ],
                ['Como evitar injeção de SQL?', 'usando consultas parametrizadas'],
                [
                  'O que é IDOR?',
                  'acessar recurso de outra pessoa apenas trocando o identificador',
                ],
                ['Por que paginar?', 'para evitar respostas gigantes e sobrecarga'],
                ['Como guardar senhas?', 'com hash forte (bcrypt/argon2) e salt'],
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
                'Próxima aula: **Node em produção: configuração, testes, logs e contêineres**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
