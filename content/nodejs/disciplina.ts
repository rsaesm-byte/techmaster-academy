import type { DisciplinaEntrada } from '@/domain/conteudo';

export const nodejs: DisciplinaEntrada = {
  id: 'nodejs',
  escola: 'D',
  titulo: 'Node.js e APIs',
  descricao:
    'JavaScript no servidor: npm, event loop e código assíncrono, Express, APIs REST com validação e banco, e o preparo para produção (configuração, testes, logs e Docker). O Node não roda no navegador do app: os desafios reimplementam a lógica em JavaScript puro.',
  modulos: [
    {
      id: 'nodejs.m01',
      titulo: 'Back-end com Node.js',
      descricao: 'Do primeiro servidor ao serviço pronto para produção.',
      aulas: [
        'nodejs.m01.a01',
        'nodejs.m01.a02',
        'nodejs.m01.a03',
        'nodejs.m01.a04',
        'nodejs.m01.a05',
      ],
    },
  ],
};
