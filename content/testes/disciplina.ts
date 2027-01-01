import type { DisciplinaEntrada } from '@/domain/conteudo';

export const testes: DisciplinaEntrada = {
  id: 'testes',
  escola: 'F',
  titulo: 'Testes de Software e CTFL',
  descricao:
    'Fundamentos de teste, níveis e tipos, casos de teste e técnicas de caixa-preta, automação com TestComplete e gestão de defeitos com Azure DevOps, com base no programa do CTFL.',
  modulos: [
    {
      id: 'testes.m01',
      titulo: 'Do caso de teste à automação',
      descricao:
        'Erro, defeito e falha, os 7 princípios, níveis e tipos, técnicas de caixa-preta, automação e gestão de defeitos.',
      aulas: [
        'testes.m01.a01',
        'testes.m01.a02',
        'testes.m01.a03',
        'testes.m01.a04',
        'testes.m01.a05',
      ],
    },
  ],
};
