import type { DisciplinaEntrada } from '@/domain/conteudo';

export const analiseDados: DisciplinaEntrada = {
  id: 'analise-dados',
  escola: 'F',
  titulo: 'Análise de Dados',
  descricao:
    'Transformar dados em respostas: formular a pergunta, limpar, resumir, agrupar, visualizar e contar o que foi descoberto, sempre com dados sintéticos.',
  modulos: [
    {
      id: 'analise-dados.m01',
      titulo: 'Do dado bruto à decisão',
      descricao:
        'O ciclo da análise, limpeza de dados, estatística descritiva e outliers, agrupamento e agregação e visualização com comunicação, com exercícios em JavaScript.',
      aulas: [
        'analise-dados.m01.a01',
        'analise-dados.m01.a02',
        'analise-dados.m01.a03',
        'analise-dados.m01.a04',
        'analise-dados.m01.a05',
      ],
    },
  ],
};
