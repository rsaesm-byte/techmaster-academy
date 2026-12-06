import type { DisciplinaEntrada } from '@/domain/conteudo';

export const servcorp: DisciplinaEntrada = {
  id: 'servcorp',
  escola: 'J',
  titulo: 'Servidores e Segurança Corporativa',
  descricao:
    'Windows Server, AD e GPO, virtualização, storage e backup, PKI, identidade, hardening, SIEM, gestão de incidentes e mudanças e plano de continuidade.',
  modulos: [
    {
      id: 'servcorp.m01',
      titulo: 'Windows Server e Active Directory',
      descricao:
        'Funções do servidor, AD avançado, GPO, servidor de arquivos e PowerShell para administração.',
      aulas: [
        'servcorp.m01.a01',
        'servcorp.m01.a02',
        'servcorp.m01.a03',
        'servcorp.m01.a04',
        'servcorp.m01.a05',
      ],
    },
    {
      id: 'servcorp.m02',
      titulo: 'Virtualização, armazenamento e backup',
      descricao:
        'Virtualização, VDI e perfis, RAID e storage, backup com RPO e RTO e Linux para o suporte.',
      aulas: [
        'servcorp.m02.a01',
        'servcorp.m02.a02',
        'servcorp.m02.a03',
        'servcorp.m02.a04',
        'servcorp.m02.a05',
      ],
    },
    {
      id: 'servcorp.m03',
      titulo: 'Segurança e identidade',
      descricao:
        'PKI e ADCS, SSO, MFA e Entra ID, hardening e patches, EDR e SIEM, privilégio mínimo e PAM.',
      aulas: [
        'servcorp.m03.a01',
        'servcorp.m03.a02',
        'servcorp.m03.a03',
        'servcorp.m03.a04',
        'servcorp.m03.a05',
      ],
    },
    {
      id: 'servcorp.m04',
      titulo: 'Operação e resposta',
      descricao:
        'Monitoramento e capacidade, incidentes e RCA, mudanças e CMDB, resposta a incidentes e projeto de continuidade.',
      aulas: [
        'servcorp.m04.a01',
        'servcorp.m04.a02',
        'servcorp.m04.a03',
        'servcorp.m04.a04',
        'servcorp.m04.a05',
      ],
    },
  ],
};
