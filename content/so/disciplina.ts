import type { DisciplinaEntrada } from '@/domain/conteudo';

export const so: DisciplinaEntrada = {
  id: 'so',
  escola: 'A',
  titulo: 'Sistemas Operacionais',
  descricao:
    'O que o sistema faz por baixo dos programas: processos, escalonamento, memória virtual, deadlock e sistemas de arquivos.',
  modulos: [
    {
      id: 'so.m01',
      titulo: 'Por dentro do sistema operacional',
      descricao:
        'Processos e threads, escalonamento de CPU, memória virtual e paginação, deadlock e sistemas de arquivos.',
      aulas: ['so.m01.a01', 'so.m01.a02', 'so.m01.a03', 'so.m01.a04', 'so.m01.a05'],
    },
  ],
};
