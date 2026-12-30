import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m04.a03',
  resumo:
    'O que é "a nuvem" de verdade: servidores de outra empresa que você aluga sob demanda. Modelos IaaS, PaaS e SaaS, responsabilidade compartilhada e como controlar custos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Alugar em vez de comprar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Computação em nuvem** é usar recursos de computação (servidores, armazenamento, bancos de dados, redes) fornecidos por uma empresa, **pela internet**, pagando pelo que usa. Em vez de comprar servidores, instalar em uma sala refrigerada e manter uma equipe, você aluga capacidade em minutos e a devolve quando não precisa mais.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A nuvem não é "um lugar mágico": são **datacenters reais**, de grandes provedores, espalhados por várias regiões do mundo, vendidos como serviço.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'Significa'],
              linhas: [
                ['Autosserviço sob demanda', 'você cria recursos sozinho, sem pedir a uma pessoa'],
                ['Elasticidade', 'aumenta e diminui conforme a demanda'],
                ['Pagamento por uso', 'paga pelo consumo, não pela capacidade ociosa'],
                ['Acesso pela rede', 'disponível de qualquer lugar com internet'],
                [
                  'Recursos compartilhados',
                  'vários clientes dividem a infraestrutura de forma isolada',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Quando a nuvem vale a pena (e quando não)',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Vale muito** quando a demanda varia (picos de venda, campanhas, testes) ou quando você precisa começar rápido sem investir em hardware.',
                '**Vale** para recuperação de desastres: replicar dados em outra região é bem mais barato que um segundo datacenter próprio.',
                '**Exige cuidado** com cargas estáveis e previsíveis, que às vezes saem mais baratas em infraestrutura própria.',
                '**Exige análise legal** quando dados pessoais ou sigilosos precisam ficar em determinado país.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Os três modelos de serviço',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Modelo', 'O provedor cuida de...', 'Você cuida de...', 'Exemplo'],
              linhas: [
                [
                  'IaaS (infraestrutura)',
                  'hardware, rede e virtualização',
                  'sistema operacional, programas e dados',
                  'máquinas virtuais, discos e redes na nuvem',
                ],
                [
                  'PaaS (plataforma)',
                  'tudo acima, mais o sistema e o ambiente de execução',
                  'seu código e seus dados',
                  'hospedagem de aplicações e bancos gerenciados',
                ],
                [
                  'SaaS (software)',
                  'praticamente tudo',
                  'apenas o uso e a configuração',
                  'e-mail, planilhas e CRM na web',
                ],
              ],
              legenda: 'Quanto mais para baixo, menos trabalho você tem, e menos controle também.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Analogia da **pizza**: IaaS é comprar os ingredientes e assar em casa; PaaS é encomendar a massa pronta e só montar; SaaS é pedir a pizza pronta.',
            },
          ],
        },
        {
          titulo: 'Modelos de implantação',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Pública**: recursos compartilhados de um provedor (os grandes provedores).',
                '**Privada**: infraestrutura dedicada a uma única organização.',
                '**Híbrida**: mistura de nuvem privada e pública.',
                '**Multinuvem**: uso de mais de um provedor ao mesmo tempo.',
              ],
            },
          ],
        },
        {
          titulo: 'Regiões e zonas de disponibilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Provedores dividem o mundo em **regiões** (por exemplo, uma no Brasil) e cada região em **zonas de disponibilidade** (datacenters independentes próximos). Distribuir uma aplicação por mais de uma zona mantém o serviço no ar se um datacenter falhar. Escolher a região perto dos usuários reduz a latência e ajuda a cumprir leis de proteção de dados.',
            },
          ],
        },
        {
          titulo: 'Responsabilidade compartilhada',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'O provedor protege **a nuvem** (prédios, hardware, rede básica). **Você** protege **o que coloca nela**: senhas, permissões, dados, configuração e atualizações. Quase todos os vazamentos em nuvem vêm de **configuração errada do cliente** (por exemplo, um armazenamento aberto ao público), e não de falha do provedor.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Estimando custo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A nuvem cobra por unidade de tempo, de espaço e de tráfego. Uma conta simples ajuda a decidir.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Uma VM que custa US$ 0,05 por hora, ligada 24 h por dia por 30 dias: 0,05 × 24 × 30 = **US$ 36**. Se ela só precisa funcionar 8 h por dia útil (cerca de 22 dias), o custo cai para 0,05 × 8 × 22 = **US$ 8,80**. Desligar o que não está em uso economiza muito.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function custoMensal(precoHora, horasPorDia, dias) {\n  return +(precoHora * horasPorDia * dias).toFixed(2);\n}\nconsole.log(custoMensal(0.05, 24, 30)); // 36\nconsole.log(custoMensal(0.05, 8, 22));  // 8.8',
              legenda:
                'Valores ilustrativos: consulte sempre a tabela de preços atual do provedor.',
            },
          ],
        },
        {
          titulo: 'Primeiros passos seguros',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Crie a conta com autenticação em dois fatores',
                  texto: 'Antes de qualquer outra coisa, proteja o acesso principal.',
                },
                {
                  titulo: 'Não use a conta-raiz no dia a dia',
                  texto: 'Crie usuários com as permissões mínimas necessárias.',
                },
                {
                  titulo: 'Defina orçamentos e alertas de custo',
                  texto: 'Receba aviso antes de a fatura surpreender.',
                },
                {
                  titulo: 'Escolha a região',
                  texto: 'Perto dos usuários e compatível com exigências legais.',
                },
                {
                  titulo: 'Etiquete os recursos',
                  texto:
                    'Use tags de projeto e responsável para saber quem gasta o quê, e para desligar o que sobrou.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer recursos ligados.** Uma VM ou um banco de teste esquecido gera cobrança todos os meses.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Armazenamento aberto ao público.** É a causa clássica de vazamentos; confirme sempre quem pode ler seus dados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chaves de acesso no código.** Credenciais publicadas em repositórios são encontradas por robôs em minutos e usadas para minerar criptomoedas à sua custa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dependência do fornecedor** (*vendor lock-in*): quanto mais você usa serviços exclusivos de um provedor, mais caro e difícil fica migrar. Avalie esse custo antes de decidir.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Aplique o princípio do menor privilégio.',
                'Automatize a criação de ambientes com código (infraestrutura como código) para reproduzi-los e removê-los com facilidade.',
                'Faça backups e teste a restauração; a nuvem não faz isso sozinha, a menos que você configure.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['Nuvem', 'recursos alugados pela internet, sob demanda'],
                ['IaaS / PaaS / SaaS', 'infraestrutura / plataforma / software'],
                ['Elasticidade', 'cresce e encolhe conforme a demanda'],
                ['Região e zona', 'locais e datacenters independentes'],
                [
                  'Responsabilidade compartilhada',
                  'provedor protege a nuvem; você protege o que está nela',
                ],
                ['Custo', 'pague pelo uso; desligue o que sobra'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                ['Gmail é IaaS, PaaS ou SaaS?', 'SaaS'],
                ['Quem configura permissões de um bucket?', 'o cliente'],
                ['Por que usar várias zonas?', 'manter o serviço no ar se uma falhar'],
                ['O que é elasticidade?', 'ajustar recursos conforme a demanda'],
                [
                  'Como reduzir o custo de um ambiente de testes?',
                  'desligar quando não estiver em uso',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e o laboratório de nuvem.',
                'Próxima aula: **versionamento com Git**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
