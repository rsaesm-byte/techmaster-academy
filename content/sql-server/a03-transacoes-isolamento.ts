import { completar, mc, montar, ordenar, programaJs } from '../fundamentos/montar';

export const ss03 = montar({
  id: 'sql-server.m01.a03',
  titulo: 'Transações, TRY...CATCH e isolamento',
  objetivo:
    'Agrupar comandos em uma transação, desfazer tudo com ROLLBACK em caso de erro e entender níveis de isolamento e bloqueios.',
  pre: ['sql-server.m01.a02'],
  min: 45,
  diag: mc(
    'O que ROLLBACK faz?',
    'Desfaz tudo o que a transação alterou',
    [
      ['Grava as alterações', 'Isso é o COMMIT.'],
      ['Apaga a tabela', 'ROLLBACK não apaga tabelas.'],
    ],
    'Rollback desfaz.',
    0,
  ),
  simples: {
    titulo: 'Tudo ou nada',
    texto:
      'Uma **transação** agrupa vários comandos que devem acontecer **juntos**: ou todos dão certo (**COMMIT**), ou nenhum vale (**ROLLBACK**). O exemplo clássico é uma transferência: tirar de uma conta e pôr em outra.\n\nNo T-SQL o padrão é: `BEGIN TRANSACTION`, comandos dentro de `BEGIN TRY`, `COMMIT` no sucesso e `ROLLBACK` no `BEGIN CATCH`.\n\nVárias pessoas usam o banco ao mesmo tempo. O **nível de isolamento** define o que uma transação enxerga das outras; mais isolamento = mais segurança e mais espera (bloqueios).',
    essencial:
      'Transação: tudo ou nada. TRY...CATCH com ROLLBACK no erro. Isolamento controla o que se enxerga das outras transações.',
    guiado:
      'Para uma operação crítica:\n1. BEGIN TRANSACTION.\n2. Execute os comandos dentro de TRY.\n3. Sucesso: COMMIT.\n4. Erro: no CATCH, ROLLBACK e relance o erro.',
    tecnico:
      'As propriedades **ACID** (atomicidade, consistência, isolamento, durabilidade) descrevem uma transação confiável. O padrão do SQL Server é `READ COMMITTED`. Níveis mais fortes (`REPEATABLE READ`, `SERIALIZABLE`) evitam leituras inconsistentes, ao custo de bloqueios; `SNAPSHOT` usa versões de linhas para leitores não bloquearem escritores. **Deadlock** ocorre quando duas transações esperam uma pela outra; o SQL Server derruba uma delas. Mantenha transações curtas.',
  },
  analogia: {
    titulo: 'Caixa eletrônico',
    texto:
      'Numa transferência, se o dinheiro sai de uma conta mas o sistema cai antes de entrar na outra, o banco desfaz tudo. É o ROLLBACK.',
    limites:
      'Num caixa real o recibo prova o que aconteceu; no banco o log de transações é a prova.',
  },
  demo: {
    titulo: 'Soma antes e depois',
    instrucoes:
      'Execute: a soma dos saldos deve ser a mesma depois de uma transferência bem-sucedida.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const contas = { A: 100, B: 50 };\nconst antes = contas.A + contas.B;\ncontas.A -= 30; contas.B += 30;\nconsole.log(antes, contas.A + contas.B);',
    },
  },
  tecnica: {
    titulo: 'Transação curta',
    texto:
      'Quanto mais tempo a transação fica aberta, mais ela bloqueia os outros. Prepare os dados antes e abra a transação só para gravar.',
  },
  diagrama: {
    titulo: 'Ciclo da transação',
    nos: [
      { forma: 'inicio', texto: 'BEGIN TRANSACTION' },
      { forma: 'passo', texto: 'Comandos dentro do TRY' },
      { forma: 'decisao', texto: 'Deu erro?' },
      { forma: 'fim', texto: 'Não: COMMIT. Sim: ROLLBACK no CATCH' },
    ],
    descricao: 'Ou grava tudo, ou nada.',
  },
  exemplo: {
    titulo: 'Transferência segura',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'BEGIN TRY\n  BEGIN TRANSACTION;\n  UPDATE Conta SET Saldo = Saldo - 100 WHERE Id = 1;\n  UPDATE Conta SET Saldo = Saldo + 100 WHERE Id = 2;\n  COMMIT;\nEND TRY\nBEGIN CATCH\n  IF @@TRANCOUNT > 0 ROLLBACK;\n  THROW;\nEND CATCH;',
    },
    comentarios: [
      { linha: 2, texto: 'Abre a transação.' },
      { linha: 3, texto: 'Débito e crédito formam uma unidade.' },
      { linha: 5, texto: 'Se chegou aqui, tudo deu certo.' },
      { linha: 8, texto: 'No erro, desfaz o que estiver aberto.' },
      { linha: 9, texto: 'THROW relança o erro para quem chamou.' },
    ],
  },
  extra: {
    contexto:
      'Sistemas financeiros e de estoque dependem de transações: um pedido que baixa o estoque e registra a venda precisa gravar os dois ou nenhum.',
    fundamentos:
      '**ACID:** garantias de uma transação.\n\n**COMMIT / ROLLBACK:** confirmar ou desfazer.\n\n**Isolamento:** o que uma transação vê das outras.\n\n**Deadlock:** espera circular entre transações.',
    casos:
      '**Caso 1: transferência.** Débito e crédito.\n\n**Caso 2: pedido.** Venda e baixa de estoque.\n\n**Caso 3: relatório sem travar.** SNAPSHOT.',
  },
  guiado: [
    mc(
      'Em um erro dentro do TRY, o que o CATCH deve fazer com a transação aberta?',
      'ROLLBACK',
      [
        ['COMMIT', 'Confirmaria dados inconsistentes.'],
        ['Ignorar', 'A transação ficaria aberta e bloqueando.'],
      ],
      'Erro: desfaça.',
      0,
    ),
    mc(
      'O que significa o A de ACID?',
      'Atomicidade: tudo ou nada',
      [
        ['Autenticação', 'Não é segurança de acesso.'],
        ['Agendamento', 'Não tem a ver com horários.'],
      ],
      'Atomicidade.',
      0,
    ),
  ],
  indep: [
    mc(
      'O que é um deadlock?',
      'Duas transações esperando uma pela outra',
      [
        ['Uma consulta lenta', 'Lentidão não é deadlock.'],
        ['Um backup falho', 'Não é backup.'],
      ],
      'Espera circular.',
      0,
    ),
    mc(
      'Qual o nível de isolamento padrão do SQL Server?',
      'READ COMMITTED',
      [
        ['SERIALIZABLE', 'É o mais restritivo, não o padrão.'],
        ['READ UNCOMMITTED', 'Permite leitura suja; não é o padrão.'],
      ],
      'Padrão: READ COMMITTED.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva transferir(saldos, de, para, valor): saldos é um objeto conta -> saldo. Se as duas contas existirem, valor for maior que 0 e o saldo de "de" for suficiente, devolva um NOVO objeto com a transferência feita. Caso contrário devolva uma cópia do objeto original sem alterações (rollback). Não modifique o objeto recebido.',
    'function transferir(saldos, de, para, valor) {\n  // seu código aqui\n}\n',
    'function transferir(saldos, de, para, valor) {\n  const copia = { ...saldos };\n  if (!(de in saldos) || !(para in saldos) || valor <= 0 || saldos[de] < valor) return copia;\n  copia[de] = saldos[de] - valor;\n  copia[para] = saldos[para] + valor;\n  return copia;\n}\n',
    'transferir',
    [
      { argumentos: [{ A: 100, B: 50 }, 'A', 'B', 30], esperado: { A: 70, B: 80 } },
      { argumentos: [{ A: 100, B: 50 }, 'A', 'B', 200], esperado: { A: 100, B: 50 } },
      { argumentos: [{ A: 100, B: 50 }, 'A', 'C', 10], esperado: { A: 100, B: 50 } },
      { argumentos: [{ A: 100, B: 50 }, 'B', 'A', 0], esperado: { A: 100, B: 50 } },
      { argumentos: [{ A: 100, B: 50 }, 'B', 'A', 50], esperado: { A: 150, B: 0 } },
    ],
    [
      'Faça uma cópia do objeto com o operador de espalhamento.',
      'Valide as condições primeiro; se falhar, devolva a cópia sem mudar.',
      'Se tudo estiver certo, subtraia de "de" e some em "para".',
    ],
    'Devolver o estado original em caso de falha é o efeito do ROLLBACK.',
  ),
  rec: [
    ordenar(
      'Ordene os passos de uma transação segura.',
      [
        'BEGIN TRANSACTION',
        'Executar os comandos',
        'COMMIT se tudo der certo',
        'ROLLBACK no CATCH se der erro',
      ],
      'Abre, executa, confirma ou desfaz.',
    ),
    completar(
      'Complete: desfazer a transação no erro.',
      'BEGIN CATCH\n  ___;\nEND CATCH;',
      [{ aceitas: ['ROLLBACK'] }],
      'ROLLBACK desfaz.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que uma transferência bancária precisa de transação.',
    modelo:
      'A transferência envolve dois comandos, debitar uma conta e creditar a outra. Se só um deles fosse gravado, o dinheiro sumiria ou apareceria do nada. A transação garante atomicidade: ou os dois valem (COMMIT) ou nenhum (ROLLBACK).',
    rubrica: [
      'Citou os dois comandos de débito e crédito',
      'Disse que sem transação o dado ficaria inconsistente',
      'Falou em tudo ou nada, commit ou rollback',
    ],
  },
  resumo: [
    'Transação: tudo ou nada.',
    'TRY...CATCH com ROLLBACK no erro.',
    'Isolamento troca segurança por espera.',
    'Mantenha transações curtas.',
  ],
  cards: [
    ['O que é ACID?', 'Atomicidade, consistência, isolamento e durabilidade.'],
    ['COMMIT x ROLLBACK?', 'Confirma x desfaz.'],
    ['Isolamento padrão?', 'READ COMMITTED.'],
    ['O que é deadlock?', 'Espera circular entre transações.'],
  ],
  conexoes: {
    disciplinas: [
      'Bancos de Dados: transações e ACID.',
      'C#: TransactionScope e SaveChanges.',
      'Eng. de Dados: cargas atômicas.',
    ],
    profissional: 'Toda operação financeira ou de estoque usa transações.',
  },
});
