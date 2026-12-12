import type { DisciplinaEntrada } from '@/domain/conteudo';

export const bancos: DisciplinaEntrada = {
  id: 'bancos',
  escola: 'H',
  titulo: 'Modelagem e Projeto de Bancos de Dados',
  descricao:
    'Projete bancos confiáveis: modelagem, normalização, chaves e integridade, índices e transações ACID.',
  modulos: [
    {
      id: 'bancos.m01',
      titulo: 'Projetando bancos confiáveis',
      descricao:
        'Entidades e relacionamentos, formas normais, chaves e restrições, índices e desempenho, transações e ACID.',
      aulas: [
        'bancos.m01.a01',
        'bancos.m01.a02',
        'bancos.m01.a03',
        'bancos.m01.a04',
        'bancos.m01.a05',
      ],
    },
    {
      id: 'bancos.m02',
      titulo: 'Do modelo ao banco',
      descricao:
        'ER avançado, modelo relacional, mapeamento ER para tabelas, álgebra relacional e bancos NoSQL.',
      aulas: [
        'bancos.m02.a01',
        'bancos.m02.a02',
        'bancos.m02.a03',
        'bancos.m02.a04',
        'bancos.m02.a05',
      ],
    },
  ],
};
