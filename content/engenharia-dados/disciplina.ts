import type { DisciplinaEntrada } from '@/domain/conteudo';

export const engenhariaDados: DisciplinaEntrada = {
  id: 'engenharia-dados',
  escola: 'K',
  titulo: 'Engenharia de Dados',
  descricao:
    'Especialização em dados: ETL, qualidade, formatos e particionamento, carga incremental idempotente e orquestração de pipelines, construídos à mão em Python.',
  modulos: [
    {
      id: 'engenharia-dados.m01',
      titulo: 'Pipelines de dados confiáveis',
      descricao:
        'Do dado bruto ao destino analítico: transformar, validar, organizar, carregar sem duplicar e executar na ordem certa.',
      aulas: [
        'engenharia-dados.m01.a01',
        'engenharia-dados.m01.a02',
        'engenharia-dados.m01.a03',
        'engenharia-dados.m01.a04',
        'engenharia-dados.m01.a05',
      ],
    },
  ],
};
