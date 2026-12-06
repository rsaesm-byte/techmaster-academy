import type { DisciplinaEntrada } from '@/domain/conteudo';

export const suporte: DisciplinaEntrada = {
  id: 'suporte',
  escola: 'J',
  titulo: 'Service Desk Corporativo',
  descricao:
    'Diagnóstico e resolução em uma empresa grande: triagem de chamados, AD, contas, GPO, notebooks, certificados, Office 365, e-mail, Citrix/VDI, acesso remoto, impressão e segurança.',
  modulos: [
    {
      id: 'suporte.m01',
      titulo: 'Atendimento e triagem',
      descricao:
        'Ciclo do chamado, triagem e prioridade, método de diagnóstico, documentação e ferramentas do Windows.',
      aulas: [
        'suporte.m01.a01',
        'suporte.m01.a02',
        'suporte.m01.a03',
        'suporte.m01.a04',
        'suporte.m01.a05',
      ],
    },
    {
      id: 'suporte.m02',
      titulo: 'Identidade, acesso e dispositivos',
      descricao:
        'Active Directory, contas e MFA, GPO e dispositivos, notebooks corporativos e certificados.',
      aulas: [
        'suporte.m02.a01',
        'suporte.m02.a02',
        'suporte.m02.a03',
        'suporte.m02.a04',
        'suporte.m02.a05',
      ],
    },
    {
      id: 'suporte.m03',
      titulo: 'Aplicações corporativas',
      descricao:
        'Office, Microsoft 365 e Exchange, protocolos de e-mail, Citrix e VDI, acesso remoto e método para ERP, SRP e GCA.',
      aulas: [
        'suporte.m03.a01',
        'suporte.m03.a02',
        'suporte.m03.a03',
        'suporte.m03.a04',
        'suporte.m03.a05',
      ],
    },
    {
      id: 'suporte.m04',
      titulo: 'Operação e segurança',
      descricao:
        'Impressão, desempenho, conectividade em camadas, segurança no atendimento e projeto final.',
      aulas: [
        'suporte.m04.a01',
        'suporte.m04.a02',
        'suporte.m04.a03',
        'suporte.m04.a04',
        'suporte.m04.a05',
      ],
    },
  ],
};
