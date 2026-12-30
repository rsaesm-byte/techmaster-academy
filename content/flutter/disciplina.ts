import type { DisciplinaEntrada } from '@/domain/conteudo';

export const flutter: DisciplinaEntrada = {
  id: 'flutter',
  escola: 'D',
  titulo: 'Flutter e Dart',
  descricao:
    'Aplicativos móveis com um único código: a linguagem Dart e null safety, a árvore de widgets, layouts, estado e navegação, e o consumo de APIs. O Flutter não roda no navegador do app: os desafios reimplementam a lógica em JavaScript.',
  modulos: [
    {
      id: 'flutter.m01',
      titulo: 'Primeiros apps com Flutter',
      descricao: 'Do Dart à tela que conversa com a API.',
      aulas: [
        'flutter.m01.a01',
        'flutter.m01.a02',
        'flutter.m01.a03',
        'flutter.m01.a04',
        'flutter.m01.a05',
      ],
    },
  ],
};
