/**
 * Piloto A: do endereço digitado até a página (DNS → TCP → TLS → HTTP), mais uma versão
 * em que o DNS falha. Tudo FICTÍCIO: domínio .test e IPs reservados para documentação
 * (RFC 5737: 192.0.2.0/24 e 203.0.113.0/24).
 */
import { validarSimulacao } from '../engine/schema';

const ENTIDADES = [
  {
    id: 'navegador',
    nome: 'Navegador',
    tipo: 'navegador',
    x: 70,
    y: 150,
    estado: { ip: '192.0.2.20', dns: '192.0.2.53', 'cache DNS': 'vazio' },
  },
  {
    id: 'roteador',
    nome: 'Roteador',
    tipo: 'roteador',
    x: 260,
    y: 150,
    estado: { ip: '192.0.2.1', função: 'encaminha pacotes' },
  },
  {
    id: 'resolvedor',
    nome: 'Resolvedor DNS',
    tipo: 'resolvedor',
    x: 260,
    y: 45,
    estado: { ip: '192.0.2.53', sabe: 'portal.exemplo.test → 203.0.113.10' },
  },
  {
    id: 'servidor',
    nome: 'Servidor web',
    tipo: 'servidor',
    x: 570,
    y: 150,
    estado: { ip: '203.0.113.10', portas: '80 e 443', tcp: 'LISTEN' },
  },
];

const CONEXOES = [
  { id: 'nav-rot', de: 'navegador', para: 'roteador' },
  { id: 'rot-res', de: 'roteador', para: 'resolvedor' },
  { id: 'rot-srv', de: 'roteador', para: 'servidor' },
  { id: 'nav-srv', de: 'navegador', para: 'servidor', logica: true },
];

const SIMPLIFICACOES = [
  'O DNS real tem vários níveis (raiz, .test, domínio) e caches no caminho; aqui o resolvedor já "sabe" a resposta.',
  'O TLS real troca chaves com matemática de curvas elípticas; aqui só se mostram as mensagens e o que cada uma garante.',
  'O caminho passa por vários roteadores na internet; aqui há um só. HTTPS também pode usar HTTP/2 ou HTTP/3, e não só HTTP/1.1 sobre TCP.',
];

const cenaEndereco = {
  id: 'endereco',
  etapa: 'Endereço',
  titulo: 'O navegador lê o endereço',
  explicacao:
    'Você digitou https://portal.exemplo.test/loja. O navegador separa três partes: o protocolo (https, que define a porta 443), o host (portal.exemplo.test) e o caminho (/loja). Ele ainda não sabe QUAL computador responde por esse nome: só números de IP se roteiam na rede.',
  foco: ['navegador'],
  mudancas: {
    navegador: { protocolo: 'https (porta 443)', host: 'portal.exemplo.test', caminho: '/loja' },
  },
  previsao: {
    pergunta: 'O que o navegador ainda precisa descobrir antes de conversar com o servidor?',
    opcoes: ['O endereço IP do servidor', 'O caminho da página', 'A porta do protocolo https'],
    correta: 0,
    explicacao:
      'A porta (443) e o caminho (/loja) já estão no endereço. O que falta é o IP: quem traduz nome em IP é o DNS.',
  },
};

export const SIM_NORMAL = validarSimulacao({
  id: 'dns-tcp-https',
  versao: 1,
  titulo: 'Do endereço à página: DNS, TCP, TLS e HTTP',
  objetivos: [
    'Explicar o que acontece entre digitar um endereço e ver a página.',
    'Prever qual é a próxima mensagem em cada etapa.',
    'Dizer o que cada etapa garante (DNS: o IP; TCP: a conexão; TLS: a identidade e o sigilo).',
  ],
  simplificacoes: SIMPLIFICACOES,
  entidades: ENTIDADES,
  conexoes: CONEXOES,
  cenas: [
    cenaEndereco,
    {
      id: 'dns',
      etapa: 'DNS',
      titulo: 'DNS: nome vira IP',
      explicacao:
        'O navegador pergunta ao resolvedor DNS configurado: "qual o IP de portal.exemplo.test?". O resolvedor responde com o registro A e um TTL de 300 s, que é por quanto tempo a resposta pode ficar guardada no cache.',
      foco: ['navegador', 'resolvedor'],
      eventos: [
        {
          id: 'dns-pergunta',
          conexao: 'rot-res',
          rotulo: 'Consulta A portal.exemplo.test',
          tipo: 'requisicao',
          campos: { tipo: 'A (IPv4)', nome: 'portal.exemplo.test', servidor: '192.0.2.53' },
        },
        {
          id: 'dns-resposta',
          conexao: 'rot-res',
          sentido: 'volta',
          rotulo: '203.0.113.10 · TTL 300',
          tipo: 'resposta',
          campos: { registro: 'A', valor: '203.0.113.10', TTL: '300 s' },
        },
      ],
      mudancas: { navegador: { 'cache DNS': 'portal.exemplo.test → 203.0.113.10 (300 s)' } },
      previsao: {
        pergunta: 'Se você abrir o mesmo endereço de novo em 1 minuto, de onde vem o IP?',
        opcoes: [
          'Do cache (o TTL ainda vale)',
          'De uma nova consulta ao resolvedor',
          'Do servidor web',
        ],
        correta: 0,
        explicacao:
          'O TTL é de 300 s e só passou 1 minuto, então a resposta guardada no cache ainda vale.',
      },
    },
    {
      id: 'tcp',
      etapa: 'TCP',
      titulo: 'TCP: o aperto de mão de 3 vias',
      explicacao:
        'Com o IP em mãos, o navegador abre uma conexão TCP com a porta 443: SYN ("quero conversar"), SYN-ACK ("ok, também quero") e ACK ("combinado"). Só depois disso os dois lados passam a ESTABLISHED e podem trocar dados com ordem e confirmação.',
      foco: ['navegador', 'servidor'],
      eventos: [
        {
          id: 'tcp-syn',
          conexao: 'nav-srv',
          rotulo: 'SYN',
          tipo: 'requisicao',
          campos: { flags: 'SYN', origem: '192.0.2.20', destino: '203.0.113.10:443', seq: '100' },
        },
        {
          id: 'tcp-synack',
          conexao: 'nav-srv',
          sentido: 'volta',
          rotulo: 'SYN-ACK',
          tipo: 'resposta',
          campos: { flags: 'SYN, ACK', seq: '500', ack: '101' },
        },
        {
          id: 'tcp-ack',
          conexao: 'nav-srv',
          rotulo: 'ACK',
          tipo: 'requisicao',
          campos: { flags: 'ACK', seq: '101', ack: '501' },
        },
      ],
      mudancas: { navegador: { tcp: 'ESTABLISHED' }, servidor: { tcp: 'ESTABLISHED' } },
      previsao: {
        pergunta: 'Quantas mensagens são necessárias para abrir a conexão TCP?',
        opcoes: ['2', '3', '4'],
        correta: 1,
        explicacao: 'São três: SYN, SYN-ACK e ACK. Por isso se chama "aperto de mão de 3 vias".',
      },
    },
    {
      id: 'tls',
      etapa: 'TLS',
      titulo: 'TLS: identidade e sigilo',
      explicacao:
        'Em cima da conexão, o TLS negocia a proteção: o navegador diz quais cifras aceita (ClientHello), o servidor responde com a escolhida e o certificado (que precisa valer para portal.exemplo.test) e os dois combinam as chaves. Nesta simulação só mostramos as mensagens; a matemática das chaves fica de fora.',
      foco: ['navegador', 'servidor'],
      eventos: [
        {
          id: 'tls-hello',
          conexao: 'nav-srv',
          rotulo: 'ClientHello',
          tipo: 'requisicao',
          campos: { versões: 'TLS 1.3', 'nome pedido (SNI)': 'portal.exemplo.test' },
        },
        {
          id: 'tls-server',
          conexao: 'nav-srv',
          sentido: 'volta',
          rotulo: 'ServerHello + certificado',
          tipo: 'resposta',
          campos: {
            certificado: 'portal.exemplo.test',
            emissor: 'AC Exemplo (fictícia)',
            validade: 'válido',
          },
        },
      ],
      mudancas: { navegador: { tls: 'TLS 1.3 ativo' }, servidor: { tls: 'TLS 1.3 ativo' } },
      previsao: {
        pergunta: 'O que o certificado válido garante ao navegador?',
        opcoes: [
          'Que o servidor é mesmo o dono do nome portal.exemplo.test',
          'Que o site não tem nenhum defeito',
          'Que o conteúdo da página é verdadeiro',
        ],
        correta: 0,
        explicacao:
          'O certificado prova a identidade do servidor para aquele nome. Ele não diz nada sobre a qualidade nem a honestidade do conteúdo.',
      },
    },
    {
      id: 'http',
      etapa: 'HTTP',
      titulo: 'HTTP: o pedido e a página',
      explicacao:
        'Agora, já dentro do canal protegido, o navegador manda o pedido GET /loja com o cabeçalho Host. O servidor devolve 200 OK com o HTML. O navegador lê o HTML e desenha a página.',
      foco: ['navegador', 'servidor'],
      eventos: [
        {
          id: 'http-get',
          conexao: 'nav-srv',
          rotulo: 'GET /loja',
          tipo: 'requisicao',
          campos: {
            método: 'GET',
            caminho: '/loja',
            Host: 'portal.exemplo.test',
            Accept: 'text/html',
          },
        },
        {
          id: 'http-200',
          conexao: 'nav-srv',
          sentido: 'volta',
          rotulo: '200 OK (HTML)',
          tipo: 'resposta',
          campos: { status: '200 OK', 'Content-Type': 'text/html', tamanho: '4.200 bytes' },
        },
      ],
      mudancas: { navegador: { página: 'Loja exibida' } },
    },
  ],
});

export const SIM_FALHA = validarSimulacao({
  id: 'dns-falha',
  versao: 1,
  titulo: 'Quando o DNS não responde',
  objetivos: [
    'Reconhecer o sintoma de uma falha de DNS.',
    'Explicar por que sem IP nem a conexão TCP começa.',
  ],
  simplificacoes: SIMPLIFICACOES,
  entidades: [
    {
      ...ENTIDADES[0],
      estado: { ip: '192.0.2.20', dns: '203.0.113.99', 'cache DNS': 'vazio' },
    },
    ENTIDADES[1],
    { ...ENTIDADES[2], estado: { ip: '203.0.113.99', situação: 'não responde (desativado)' } },
    ENTIDADES[3],
  ],
  conexoes: CONEXOES,
  cenas: [
    {
      ...cenaEndereco,
      explicacao:
        'Você digita https://portal.exemplo.test/loja, mas desta vez o computador está configurado com o DNS 203.0.113.99, um servidor antigo que foi desativado. Veja o que acontece.',
      previsao: undefined,
    },
    {
      id: 'dns-timeout',
      etapa: 'DNS',
      titulo: 'A consulta DNS fica sem resposta',
      explicacao:
        'O navegador pergunta ao DNS configurado, mas ninguém responde. Depois de esperar (timeout de 5 s) ele desiste e mostra um erro de "servidor não encontrado". Repare: o servidor web está ótimo, o problema está ANTES dele.',
      foco: ['navegador', 'resolvedor'],
      eventos: [
        {
          id: 'f-dns-pergunta',
          conexao: 'rot-res',
          rotulo: 'Consulta A portal.exemplo.test',
          tipo: 'requisicao',
          campos: { servidor: '203.0.113.99', nome: 'portal.exemplo.test' },
        },
        {
          id: 'f-dns-timeout',
          conexao: 'rot-res',
          sentido: 'volta',
          rotulo: 'sem resposta (5 s)',
          tipo: 'falha',
          campos: { resultado: 'timeout', tentativas: '3' },
        },
      ],
      mudancas: { navegador: { erro: 'DNS_PROBE_FINISHED_NO_INTERNET (timeout)' } },
      previsao: {
        pergunta: 'Dá para o servidor web receber algum pacote nesse cenário?',
        opcoes: [
          'Não: sem o IP, o navegador nem sabe para onde enviar',
          'Sim, o SYN sai mesmo assim',
        ],
        correta: 0,
        explicacao: 'Sem a resposta do DNS não há IP de destino, então nenhum SYN é enviado.',
      },
    },
    {
      id: 'sem-tcp',
      etapa: 'Efeito',
      titulo: 'Sem IP não há conexão',
      explicacao:
        'Como o nome não virou IP, não há TCP, TLS nem HTTP: a falha parou tudo na primeira etapa. Para diagnosticar, use o terminal logo abaixo: um nslookup mostra se o problema é o servidor DNS configurado.',
      foco: ['navegador'],
      eventos: [],
    },
  ],
});
