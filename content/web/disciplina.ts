import type { DisciplinaEntrada } from '@/domain/conteudo';

export const web: DisciplinaEntrada = {
  id: 'web',
  escola: 'D',
  titulo: 'HTML, CSS e a Web',
  descricao:
    'Do HTML ao CSS avançado: semântica, seletores, Flexbox, Grid, responsivo, temas, animações, acessibilidade, desempenho e um projeto final publicado.',
  modulos: [
    {
      id: 'web.m01',
      titulo: 'Sua primeira página na web',
      descricao:
        'HTML, CSS, Flexbox e design responsivo, formulários e acessibilidade, e a publicação de um portfólio.',
      aulas: ['web.m01.a01', 'web.m01.a02', 'web.m01.a03', 'web.m01.a04', 'web.m01.a05'],
    },
    {
      id: 'web.m02',
      titulo: 'CSS essencial',
      descricao:
        'Seletores e cascata, caixa e unidades, cores e tipografia, posicionamento e pseudo-classes.',
      aulas: ['web.m02.a01', 'web.m02.a02', 'web.m02.a03', 'web.m02.a04', 'web.m02.a05'],
    },
    {
      id: 'web.m03',
      titulo: 'Layout moderno',
      descricao: 'Flexbox, Grid, design responsivo, variáveis e temas, transições e animações.',
      aulas: ['web.m03.a01', 'web.m03.a02', 'web.m03.a03', 'web.m03.a04', 'web.m03.a05'],
    },
    {
      id: 'web.m04',
      titulo: 'CSS profissional',
      descricao:
        'Arquitetura e BEM, acessibilidade, CSS moderno, desempenho e um projeto final com design system.',
      aulas: ['web.m04.a01', 'web.m04.a02', 'web.m04.a03', 'web.m04.a04', 'web.m04.a05'],
    },
  ],
};
