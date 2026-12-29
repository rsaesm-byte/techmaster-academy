import type { DisciplinaEntrada } from '@/domain/conteudo';

export const aspnetLegado: DisciplinaEntrada = {
  id: 'aspnet-legado',
  escola: 'D',
  titulo: 'ASP.NET legado: Web Forms e MVC',
  descricao:
    'Os sistemas .NET Framework que ainda rodam nas empresas: Web Forms, ASP.NET MVC clássico, estado e Web.config, ADO.NET e a migração gradual para o .NET moderno. Lógica reimplementada em JavaScript nos desafios.',
  modulos: [
    {
      id: 'aspnet-legado.m01',
      titulo: 'Entendendo e modernizando o legado',
      descricao:
        'Ler e manter páginas antigas com segurança e planejar a migração para uma arquitetura moderna.',
      aulas: [
        'aspnet-legado.m01.a01',
        'aspnet-legado.m01.a02',
        'aspnet-legado.m01.a03',
        'aspnet-legado.m01.a04',
        'aspnet-legado.m01.a05',
      ],
    },
  ],
};
