import { associar, completar, consultaSql, mc, montar } from '../fundamentos/montar';

export const ss04 = montar({
  id: 'sql-server.m01.a04',
  titulo: 'Views, stored procedures, funções e triggers',
  objetivo:
    'Encapsular consultas em views, lógica em procedures e funções, e entender quando usar (ou evitar) triggers.',
  pre: ['sql-server.m01.a03'],
  min: 45,
  diag: mc(
    'O que é uma view?',
    'Uma consulta salva que se comporta como uma tabela',
    [
      ['Uma cópia dos dados em outro servidor', 'A view guarda a consulta, não os dados.'],
      ['Um backup', 'Não é backup.'],
    ],
    'View = consulta salva.',
    0,
  ),
  simples: {
    titulo: 'Guardar lógica dentro do banco',
    texto:
      '- **View:** consulta salva com nome, usada como uma tabela.\n- **Stored procedure:** bloco de T-SQL com nome e parâmetros, executado com `EXEC`. Pode alterar dados.\n- **Função:** devolve um valor (escalar) ou uma tabela; usada dentro de consultas.\n- **Trigger:** código que o banco dispara sozinho após INSERT, UPDATE ou DELETE.',
    essencial:
      'View esconde a consulta, procedure executa uma rotina, função devolve valor, trigger dispara sozinho.',
    guiado:
      'Para escolher:\n1. Consulta reutilizada: view.\n2. Rotina com parâmetros e gravação: procedure.\n3. Cálculo usado em consultas: função.\n4. Reação automática a mudanças: trigger (com cuidado).',
    tecnico:
      'Procedures reduzem tráfego de rede, centralizam regras e permitem controlar permissões (o usuário executa a procedure sem acessar as tabelas). Parâmetros evitam **SQL injection** quando a chamada é parametrizada. Funções escalares dentro de consultas grandes podem prejudicar o desempenho. Triggers são invisíveis para quem chama, o que dificulta depurar; use para auditoria simples e evite regras de negócio complexas.',
  },
  analogia: {
    titulo: 'Receita, atalho e alarme',
    texto:
      'View é um atalho para uma consulta; procedure é uma receita que você chama pelo nome; função é uma calculadora; trigger é um alarme que toca sozinho quando algo muda.',
    limites: 'O alarme da trigger toca sem avisar quem mexeu; por isso pode surpreender.',
  },
  demo: {
    titulo: 'Clientes que mais compram',
    instrucoes: 'Execute: o tipo de consulta que uma view de relatório guardaria.',
    simulacao: {
      tipo: 'sql',
      consulta:
        'SELECT cliente_id, COUNT(*) AS qtd, SUM(valor) AS total FROM pedidos GROUP BY cliente_id HAVING COUNT(*) >= 2 ORDER BY total DESC',
    },
  },
  tecnica: {
    titulo: 'Parametrize sempre',
    texto:
      'Chame procedures com parâmetros tipados, nunca concatenando texto digitado pelo usuário, para evitar SQL injection.',
  },
  diagrama: {
    titulo: 'Onde fica a lógica',
    nos: [
      { forma: 'inicio', texto: 'Aplicação chama EXEC' },
      { forma: 'passo', texto: 'Procedure valida e grava' },
      { forma: 'passo', texto: 'Trigger registra auditoria' },
      { forma: 'fim', texto: 'View entrega o relatório' },
    ],
    descricao: 'Cada objeto tem seu papel.',
  },
  exemplo: {
    titulo: 'View e procedure',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'CREATE VIEW vw_VendasPorCliente AS\nSELECT ClienteId, COUNT(*) AS Qtd, SUM(Valor) AS Total\nFROM Pedido GROUP BY ClienteId;\nGO\nCREATE PROCEDURE usp_CriarPedido @ClienteId INT, @Valor DECIMAL(18,2) AS\nBEGIN\n  INSERT INTO Pedido (ClienteId, Valor) VALUES (@ClienteId, @Valor);\nEND;\nGO\nEXEC usp_CriarPedido @ClienteId = 1, @Valor = 99.90;',
    },
    comentarios: [
      { linha: 1, texto: 'View guarda a consulta com nome.' },
      { linha: 6, texto: 'Procedure recebe parâmetros com @.' },
      { linha: 8, texto: 'O INSERT usa os parâmetros, não texto solto.' },
      { linha: 11, texto: 'EXEC chama a procedure.' },
    ],
  },
  extra: {
    contexto:
      'Muitos sistemas legados guardam regras em procedures. Conhecê-las é essencial para manter e migrar esses sistemas.',
    fundamentos:
      '**View:** consulta salva.\n\n**Procedure:** rotina com parâmetros.\n\n**Função:** devolve valor ou tabela.\n\n**Trigger:** reação automática.\n\n**GO:** separador de lotes (do SSMS).',
    casos:
      '**Caso 1: relatório mensal.** View.\n\n**Caso 2: cadastro com regras.** Procedure.\n\n**Caso 3: auditoria.** Trigger que grava quem alterou.',
  },
  guiado: [
    mc(
      'O que o prefixo @ indica no T-SQL?',
      'Variável ou parâmetro',
      [
        ['Comentário', 'Comentários usam -- ou /* */.'],
        ['Tabela temporária', 'Temporárias usam #.'],
      ],
      '@ = variável.',
      0,
    ),
    mc(
      'Quem dispara uma trigger?',
      'O próprio banco, após INSERT, UPDATE ou DELETE',
      [
        ['O usuário com EXEC', 'EXEC chama procedures.'],
        ['O Windows', 'Não tem relação.'],
      ],
      'Dispara sozinha.',
      0,
    ),
  ],
  indep: [
    mc(
      'Uma view armazena...',
      'A definição da consulta',
      [
        ['Uma cópia fixa dos dados', 'A view comum lê os dados atuais.'],
        ['Apenas índices', 'Índices são outro objeto.'],
      ],
      'Guarda a consulta.',
      0,
    ),
    mc(
      'Por que parametrizar chamadas de procedure?',
      'Para evitar SQL injection',
      [
        ['Para deixar mais lento', 'Não é esse o objetivo.'],
        ['Para esconder a tabela', 'Isso é permissão.'],
      ],
      'Parâmetros são seguros.',
      0,
    ),
  ],
  desafio: consultaSql(
    'Mostre, para cada cliente_id de pedidos, a quantidade de pedidos (qtd) e a soma dos valores (total), só dos clientes com soma maior que 100. Ordene por total, do maior para o menor. Colunas: cliente_id, qtd, total.',
    'SELECT cliente_id\nFROM pedidos\n-- seu código aqui',
    'SELECT cliente_id, COUNT(*) AS qtd, SUM(valor) AS total FROM pedidos GROUP BY cliente_id HAVING SUM(valor) > 100 ORDER BY total DESC',
    [
      'Agrupe os pedidos por cliente_id com GROUP BY.',
      'Calcule COUNT(*) AS qtd e SUM(valor) AS total.',
      'Filtre os grupos com HAVING SUM(valor) > 100 e ordene por total DESC.',
    ],
    'É a consulta típica de uma view de relatório.',
    true,
  ),
  rec: [
    associar(
      'Associe o objeto ao papel.',
      [
        ['View', 'Consulta salva'],
        ['Procedure', 'Rotina chamada com EXEC'],
        ['Função', 'Devolve valor ou tabela'],
        ['Trigger', 'Dispara após INSERT, UPDATE ou DELETE'],
      ],
      'Objetos programáveis.',
    ),
    completar(
      'Complete: chamar uma procedure.',
      '___ usp_CriarPedido @ClienteId = 1, @Valor = 10;',
      [{ aceitas: ['EXEC', 'EXECUTE'] }],
      'EXEC chama a procedure.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre uma stored procedure e uma função.',
    modelo:
      'A procedure é uma rotina chamada com EXEC que pode alterar dados e não precisa devolver valor. A função devolve um valor ou uma tabela e é usada dentro de consultas, normalmente sem efeitos colaterais.',
    rubrica: [
      'Disse que procedure é chamada com EXEC',
      'Disse que função devolve valor ou tabela',
      'Citou a diferença de uso ou efeito colateral',
    ],
  },
  resumo: [
    'View = consulta salva.',
    'Procedure = rotina com parâmetros.',
    'Função devolve valor.',
    'Trigger dispara sozinha; use com cuidado.',
  ],
  cards: [
    ['O que é uma view?', 'Consulta salva com nome.'],
    ['Como chamar uma procedure?', 'Com EXEC.'],
    ['O que é GO?', 'Separador de lotes do SSMS.'],
    ['Cuidado com triggers?', 'São invisíveis e difíceis de depurar.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL: GROUP BY e HAVING.',
      'Cibersegurança: injeção de SQL.',
      'C#: chamadas de procedures com parâmetros.',
    ],
    profissional: 'Sistemas legados concentram regras em procedures.',
  },
});
