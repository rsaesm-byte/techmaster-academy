import type { DisciplinaEntrada } from '@/domain/conteudo';

export const github: DisciplinaEntrada = {
  id: 'github',
  escola: 'F',
  titulo: 'GitHub',
  descricao:
    'GitHub completo: histórico do Git por dentro, remotos e forks, pull requests e revisão, issues e conflitos, Actions, segurança, releases e Pages, com desafios em Python.',
  modulos: [
    {
      id: 'github.m01',
      titulo: 'Colaborar com Git e GitHub',
      descricao:
        'Histórico, remotos, pull requests, revisão de código, issues e conflitos de merge.',
      aulas: ['github.m01.a01', 'github.m01.a02', 'github.m01.a03', 'github.m01.a04'],
    },
    {
      id: 'github.m02',
      titulo: 'Automatizar, proteger e publicar',
      descricao:
        'GitHub Actions e CI, segurança de credenciais, releases com SemVer, Pages e portfólio.',
      aulas: ['github.m02.a01', 'github.m02.a02', 'github.m02.a03', 'github.m02.a04'],
    },
  ],
};
