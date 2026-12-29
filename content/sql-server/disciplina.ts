import type { DisciplinaEntrada } from '@/domain/conteudo';

export const sqlServer: DisciplinaEntrada = {
  id: 'sql-server',
  escola: 'H',
  titulo: 'SQL Server e T-SQL',
  descricao:
    'O banco de dados da empresa: tipos, consultas em T-SQL (TOP, ISNULL, CASE), transações e isolamento, views, procedures, triggers e índices. Desafios com SQL portátil e lógica em JavaScript.',
  modulos: [
    {
      id: 'sql-server.m01',
      titulo: 'SQL Server na prática',
      descricao:
        'Do tipo de dado ao índice: o que muda do SQL padrão para o T-SQL e como manter consultas rápidas e seguras.',
      aulas: [
        'sql-server.m01.a01',
        'sql-server.m01.a02',
        'sql-server.m01.a03',
        'sql-server.m01.a04',
        'sql-server.m01.a05',
      ],
    },
  ],
};
