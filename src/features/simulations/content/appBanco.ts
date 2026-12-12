/**
 * Piloto C: da tela ao banco de dados. UI → API → consulta parametrizada → banco → resultado.
 * Base FICTÍCIA e local (nenhum dado real). Mostra JOIN sem correspondência e agregação com NULL.
 */
import { validarSimulacao } from '../engine/schema';

const SQL =
  'SELECT c.nome, COUNT(p.id) AS pedidos, SUM(p.valor) AS total\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id\nWHERE c.cidade = $1\nGROUP BY c.nome';

const JUNTA = {
  titulo: 'Tabela depois do LEFT JOIN (5 linhas)',
  colunas: ['nome', 'cidade', 'p.id', 'valor'],
  linhas: [
    ['Ana', 'Sorocaba', '10', '120'],
    ['Ana', 'Sorocaba', '11', '80'],
    ['Bruno', 'Campinas', '12', '200'],
    ['Carla', 'Sorocaba', '13', 'NULL'],
    ['Davi', 'Sorocaba', 'NULL', 'NULL'],
  ],
};

export const SIM_APP_BANCO = validarSimulacao({
  id: 'app-banco',
  versao: 1,
  titulo: 'Da tela ao banco: a consulta SQL passo a passo',
  objetivos: [
    'Seguir o caminho tela → API → consulta → banco → tela.',
    'Prever o que JOIN, WHERE e GROUP BY fazem com as linhas.',
    'Explicar por que um cliente sem pedidos aparece com NULL e como o SUM trata NULL.',
  ],
  simplificacoes: [
    'O banco real escolhe um plano de execução (índices, ordem dos joins); aqui mostramos só a ordem LÓGICA: FROM/JOIN, WHERE, GROUP BY, SELECT.',
    'Há apenas duas tabelas pequenas e inventadas; nada de dados reais.',
    'A API é um único passo; no mundo real há validação, autenticação, pool de conexões e cache.',
  ],
  entidades: [
    {
      id: 'tela',
      nome: 'Tela (navegador)',
      tipo: 'navegador',
      x: 70,
      y: 150,
      estado: { página: 'Pedidos por cidade' },
    },
    {
      id: 'api',
      nome: 'API',
      tipo: 'servidor',
      x: 320,
      y: 150,
      estado: { rota: 'GET /api/pedidos' },
    },
    {
      id: 'banco',
      nome: 'Banco de dados',
      tipo: 'resolvedor',
      x: 570,
      y: 150,
      estado: { base: 'loja_ficticia' },
    },
    {
      id: 'clientes',
      nome: 'clientes',
      nomeTabela: 'clientes',
      tipo: 'tabela',
      x: 570,
      y: 40,
      tabela: {
        colunas: ['id', 'nome', 'cidade'],
        linhas: [
          ['1', 'Ana', 'Sorocaba'],
          ['2', 'Bruno', 'Campinas'],
          ['3', 'Carla', 'Sorocaba'],
          ['4', 'Davi', 'Sorocaba'],
        ],
      },
    },
    {
      id: 'pedidos',
      nome: 'pedidos',
      nomeTabela: 'pedidos',
      tipo: 'tabela',
      x: 570,
      y: 260,
      tabela: {
        colunas: ['id', 'cliente_id', 'valor'],
        linhas: [
          ['10', '1', '120'],
          ['11', '1', '80'],
          ['12', '2', '200'],
          ['13', '3', 'NULL'],
        ],
      },
    },
  ],
  conexoes: [
    { id: 'tela-api', de: 'tela', para: 'api' },
    { id: 'api-banco', de: 'api', para: 'banco' },
    { id: 'banco-cli', de: 'banco', para: 'clientes' },
    { id: 'banco-ped', de: 'banco', para: 'pedidos' },
  ],
  cenas: [
    {
      id: 'pedido-tela',
      etapa: 'Tela',
      titulo: 'A tela pede os dados',
      explicacao:
        'Você escolhe "Sorocaba" na tela. O navegador manda uma requisição para a API com a cidade escolhida. A tela nunca fala direto com o banco: a API fica no meio e decide o que pode ser consultado.',
      foco: ['tela', 'api'],
      eventos: [
        {
          id: 'get-api',
          conexao: 'tela-api',
          rotulo: 'GET /api/pedidos?cidade=Sorocaba',
          tipo: 'requisicao',
          campos: { método: 'GET', rota: '/api/pedidos', cidade: 'Sorocaba' },
        },
      ],
      mudancas: { api: { cidade: 'Sorocaba' } },
      previsao: {
        pergunta: 'Por que a tela não consulta o banco diretamente?',
        opcoes: [
          'A API controla o que pode ser consultado e protege as credenciais do banco',
          'Porque o banco só entende HTTP',
          'Porque assim a consulta fica mais rápida',
        ],
        correta: 0,
        explicacao:
          'A API valida o pedido e guarda as credenciais do banco. Se a tela falasse direto com o banco, qualquer pessoa poderia tentar consultas livres.',
      },
    },
    {
      id: 'consulta',
      etapa: 'Consulta',
      titulo: 'A API monta a consulta parametrizada',
      explicacao:
        'A API escreve o SQL com um marcador ($1) e envia o valor "Sorocaba" separado do texto da consulta. Assim o banco trata o valor sempre como dado, nunca como comando: é a defesa contra injeção de SQL.',
      foco: ['api', 'banco'],
      consulta: { sql: SQL, parte: '$1' },
      eventos: [
        {
          id: 'sql-envio',
          conexao: 'api-banco',
          rotulo: 'SQL + $1 = Sorocaba',
          tipo: 'requisicao',
          campos: {
            parâmetro: "$1 = 'Sorocaba'",
            tipo: 'texto',
            consulta: 'SELECT … LEFT JOIN … WHERE … GROUP BY',
          },
        },
      ],
      mudancas: { banco: { consulta: 'recebida' } },
    },
    {
      id: 'join',
      etapa: 'JOIN',
      titulo: 'FROM + LEFT JOIN: juntar as tabelas',
      explicacao:
        'A ordem LÓGICA começa pelo FROM/JOIN, mesmo o WHERE vindo escrito depois. Cada cliente é ligado aos seus pedidos. Com LEFT JOIN, quem não tem pedido continua na lista, com NULL nas colunas do pedido: veja o Davi. (Com INNER JOIN ele sumiria.)',
      foco: ['banco', 'clientes', 'pedidos'],
      consulta: { sql: SQL, parte: 'LEFT JOIN pedidos p ON p.cliente_id = c.id' },
      destaques: { clientes: [0, 1, 2, 3], pedidos: [0, 1, 2, 3] },
      eventos: [],
      resultado: JUNTA,
      previsao: {
        pergunta: 'O que acontece com o Davi, que não tem nenhum pedido?',
        opcoes: [
          'Some do resultado',
          'Fica na lista, com NULL nas colunas do pedido',
          'A consulta dá erro',
        ],
        correta: 1,
        explicacao:
          'O LEFT JOIN mantém todas as linhas da tabela da esquerda. Sem correspondência, as colunas da direita viram NULL.',
      },
    },
    {
      id: 'where',
      etapa: 'WHERE',
      titulo: 'WHERE: ficar só com Sorocaba',
      explicacao:
        'Agora o filtro: só passam as linhas em que a cidade é igual ao parâmetro ($1 = Sorocaba). O Bruno, de Campinas, sai e a tabela cai de 5 para 4 linhas.',
      foco: ['banco', 'clientes'],
      consulta: { sql: SQL, parte: 'WHERE c.cidade = $1' },
      destaques: { clientes: [0, 2, 3] },
      eventos: [],
      resultado: {
        titulo: 'Tabela depois do WHERE (4 linhas)',
        colunas: JUNTA.colunas,
        linhas: JUNTA.linhas.filter((l) => l[1] === 'Sorocaba'),
      },
      previsao: {
        pergunta: 'Quantas linhas sobram depois do WHERE?',
        opcoes: ['3', '4', '5'],
        correta: 1,
        explicacao:
          'Sobram 4: Ana (2 pedidos), Carla e Davi. O WHERE age sobre a tabela já juntada, e não só sobre os clientes.',
      },
    },
    {
      id: 'group',
      etapa: 'GROUP BY',
      titulo: 'GROUP BY: uma linha por cliente',
      explicacao:
        'As linhas do mesmo nome viram uma só, e as funções de agregação trabalham em cada grupo. COUNT(p.id) conta só valores que NÃO são NULL: o Davi tem 0. SUM(p.valor) ignora NULL, e se todos forem NULL o resultado é NULL (e não 0): é o caso da Carla.',
      foco: ['banco'],
      consulta: { sql: SQL, parte: 'GROUP BY c.nome' },
      eventos: [],
      resultado: {
        titulo: 'Resultado do GROUP BY (3 linhas)',
        colunas: ['nome', 'pedidos', 'total'],
        linhas: [
          ['Ana', '2', '200'],
          ['Carla', '1', 'NULL'],
          ['Davi', '0', 'NULL'],
        ],
      },
      previsao: {
        pergunta: 'Qual é o total (SUM) da Carla, cujo único pedido tem valor NULL?',
        opcoes: ['0', 'NULL', 'A consulta dá erro'],
        correta: 1,
        explicacao:
          'SUM ignora NULL; sem nenhum valor para somar, o resultado é NULL. Para mostrar 0 é preciso COALESCE(SUM(p.valor), 0).',
      },
    },
    {
      id: 'resposta',
      etapa: 'Resposta',
      titulo: 'A resposta volta e a tela se atualiza',
      explicacao:
        'O banco devolve as 3 linhas para a API, que as transforma em JSON e responde à tela. A tela desenha a lista. Por fim, repare que cada etapa só mexeu em dados fictícios deste exemplo.',
      foco: ['banco', 'api', 'tela'],
      consulta: { sql: SQL },
      eventos: [
        {
          id: 'linhas',
          conexao: 'api-banco',
          sentido: 'volta',
          rotulo: '3 linhas',
          tipo: 'resposta',
          campos: { linhas: '3', colunas: 'nome, pedidos, total' },
        },
        {
          id: 'json',
          conexao: 'tela-api',
          sentido: 'volta',
          rotulo: '200 OK (JSON)',
          tipo: 'resposta',
          campos: {
            status: '200 OK',
            'Content-Type': 'application/json',
            corpo: '[{"nome":"Ana","pedidos":2,"total":200}, …]',
          },
        },
      ],
      mudancas: { tela: { página: 'Lista de 3 clientes exibida' } },
    },
  ],
});
