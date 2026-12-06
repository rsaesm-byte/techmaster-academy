import type { DisciplinaEntrada } from '@/domain/conteudo';

export const redescorp: DisciplinaEntrada = {
  id: 'redescorp',
  escola: 'I',
  titulo: 'Redes Corporativas e Cabeamento',
  descricao:
    'Da camada física ao diagnóstico: cabeamento, switches, VLAN, DHCP, DNS, Wi-Fi corporativo, 802.1X, firewall, VPN, monitoramento e runbooks de incidente.',
  modulos: [
    {
      id: 'redescorp.m01',
      titulo: 'Camada física e switching',
      descricao:
        'Cabeamento de par trançado, fibra e PoE, switches e STP, diagnóstico na porta e roteiro físico.',
      aulas: [
        'redescorp.m01.a01',
        'redescorp.m01.a02',
        'redescorp.m01.a03',
        'redescorp.m01.a04',
        'redescorp.m01.a05',
      ],
    },
    {
      id: 'redescorp.m02',
      titulo: 'Endereçamento e serviços',
      descricao: 'IPv4 e CIDR, VLANs e trunks, roteamento e WAN, DHCP e DNS corporativo.',
      aulas: [
        'redescorp.m02.a01',
        'redescorp.m02.a02',
        'redescorp.m02.a03',
        'redescorp.m02.a04',
        'redescorp.m02.a05',
      ],
    },
    {
      id: 'redescorp.m03',
      titulo: 'Wi-Fi e segurança de rede',
      descricao:
        'Wi-Fi corporativo, 802.1X e NAC, firewall, proxy e NAT, VPN, segmentação e Zero Trust.',
      aulas: [
        'redescorp.m03.a01',
        'redescorp.m03.a02',
        'redescorp.m03.a03',
        'redescorp.m03.a04',
        'redescorp.m03.a05',
      ],
    },
    {
      id: 'redescorp.m04',
      titulo: 'Diagnóstico e operação',
      descricao:
        'OSI como roteiro, ferramentas e captura, monitoramento, redundância e runbook final.',
      aulas: [
        'redescorp.m04.a01',
        'redescorp.m04.a02',
        'redescorp.m04.a03',
        'redescorp.m04.a04',
        'redescorp.m04.a05',
      ],
    },
  ],
};
