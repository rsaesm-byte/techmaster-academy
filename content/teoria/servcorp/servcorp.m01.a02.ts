import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m01.a02',
  resumo:
    'Active Directory avançado: controlador de domínio, floresta, domínio, sites e sub-redes, replicação, KCC, catálogo global, FSMO cinco funções, PDC emulator, dcdiag, repadmin, nltest, DNS, relógio, USN rollback, DC somente leitura, saúde do AD.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Vários controladores, um diretório',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **controlador de domínio (DC)** guarda uma **cópia do banco do Active Directory** (o `NTDS.dit`). Em ambientes reais há **vários DCs** por **redundância** e **proximidade** dos usuários. Uma alteração feita em qualquer DC é **replicada** para os outros, dentro do mesmo **site** (rápido) e entre **sites** (em intervalos, por links de WAN). **Sites e sub-redes** descrevem a **topologia de rede** para que cada cliente use o **DC mais próximo**. A **saúde do AD** depende de quatro pilares: **DNS correto**, **relógio sincronizado**, **replicação funcionando** e **conectividade**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine uma **rede de filiais de uma rede de lojas**, cada uma com um **caderno de cadastro de clientes**. Quando alguém atualiza o caderno em uma loja, um mensageiro leva a mudança às outras. Se o mensageiro não passa (falha de rede) ou os relógios das lojas divergem, os cadernos ficam **diferentes**, e o cliente recebe respostas inconsistentes dependendo da loja onde for atendido.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'O que é'],
              linhas: [
                ['Floresta', 'conjunto de domínios que compartilham esquema e configuração'],
                ['Domínio', 'limite administrativo e de replicação de contas'],
                ['Site', 'grupo de sub-redes bem conectadas (normalmente uma localidade)'],
                ['Sub-rede', 'faixa de IP associada a um site'],
                [
                  'Catálogo global (GC)',
                  'cópia parcial de todos os objetos da floresta, para buscas amplas',
                ],
                [
                  'Replicação intrasite / intersite',
                  'rápida e automática / agendada por links de site',
                ],
                ['KCC', 'processo que gera a topologia de replicação automaticamente'],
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
          titulo: 'As cinco funções FSMO',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Função', 'Escopo', 'O que faz', 'Se ficar fora do ar'],
              linhas: [
                [
                  'Schema master',
                  'floresta',
                  'permite alterar o esquema',
                  'só afeta mudanças de esquema',
                ],
                [
                  'Domain naming master',
                  'floresta',
                  'adiciona e remove domínios',
                  'só afeta criar/remover domínios',
                ],
                [
                  'PDC emulator',
                  'domínio',
                  'senhas e bloqueios, hora do domínio, GPO',
                  '**o mais sentido**: bloqueios e senhas recentes, hora',
                ],
                [
                  'RID master',
                  'domínio',
                  'entrega blocos de identificadores a cada DC',
                  'novos objetos podem falhar quando os blocos acabam',
                ],
                [
                  'Infrastructure master',
                  'domínio',
                  'referências entre domínios',
                  'mostra nomes desatualizados em casos com vários domínios',
                ],
              ],
              legenda:
                'Em um domínio pequeno, as cinco funções costumam estar em poucos DCs. Conheça **onde estão** (`netdom query fsmo`) e tenha **DC de reserva** preparado. **Apreender** (*seize*) uma função só em último caso.',
            },
          ],
        },
        {
          titulo: 'Verificações de saúde',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Testes de saúde do AD (executar em um DC ou em estação com RSAT; leitura)\ndcdiag /v                              # bateria de testes do DC\nrepadmin /replsummary                  # resumo: quais DCs replicam bem e quais falham\nrepadmin /showrepl                     # detalhe por parceiro de replicação\nnltest /dsgetdc:empresa.local          # qual DC o cliente encontra (domínio fictício)\nnetdom query fsmo                      # onde estão as cinco funções\nGet-ADDomainController -Filter * | Select-Object Name, Site, IPv4Address, IsGlobalCatalog\nw32tm /query /status                   # estado da sincronização de hora',
              legenda:
                'Comandos de **leitura**, seguros para diagnóstico. `empresa.local` é um nome fictício. Exemplo ilustrativo; interprete os resultados com a documentação e o time responsável.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável'],
              linhas: [
                [
                  '`repadmin` mostra falhas de replicação',
                  'DNS, firewall/portas, relógio, DC fora do ar',
                ],
                [
                  'Login lento ou falha em uma filial',
                  'cliente usando DC de outro site (sub-rede fora do site correto)',
                ],
                [
                  'Erro de relógio/Kerberos',
                  'diferença de hora acima da tolerância (cerca de 5 minutos)',
                ],
                ['Objetos criados em um DC não aparecem em outro', 'replicação parada ou atrasada'],
                [
                  'Bloqueio de conta que "volta"',
                  'senhas antigas em dispositivos e serviços; PDC emulator',
                ],
                ['DC não é encontrado', 'registros SRV do DNS ausentes'],
              ],
            },
          ],
        },
        {
          titulo: 'Falhas clássicas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A maioria dos problemas de AD vem de **DNS incorreto** (clientes e DCs apontando para servidores errados), **relógio desalinhado**, **sub-redes não cadastradas** nos sites e **DCs antigos** que foram desligados sem o **rebaixamento correto** (deixam "restos" na replicação). Outro risco é o **USN rollback**, causado por restaurar um DC a partir de *snapshot* de VM não suportado, o que corrompe a consistência da replicação. Hipervisores modernos têm **VM-GenerationID** para proteger contra isso, mas o **backup correto** do estado do sistema continua sendo a prática segura.',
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
          titulo: 'Roteiro de diagnóstico de login lento ou falho',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina o escopo', texto: 'Um usuário, uma filial, todos?' },
                {
                  titulo: 'Descubra qual DC o cliente usa',
                  texto: '`nltest /dsgetdc:domínio` e o site do cliente.',
                },
                {
                  titulo: 'Confira o DNS do cliente',
                  texto: 'Deve apontar para DNS do AD, não para DNS público.',
                },
                {
                  titulo: 'Confira a hora do cliente e do DC',
                  texto: 'Diferença grande quebra o Kerberos.',
                },
                {
                  titulo: 'Rode `dcdiag` e `repadmin /replsummary`',
                  texto: 'Procure falhas e DCs atrasados.',
                },
                { titulo: 'Veja os eventos do DC', texto: 'Diretório, DNS e Kerberos nos logs.' },
                { titulo: 'Confira a sub-rede do cliente', texto: 'Cadastrada no site certo?' },
                {
                  titulo: 'Escale com evidências',
                  texto: 'Saídas dos comandos e horários, ao time de AD.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Interpretando um resumo de replicação (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Origem DC    Falhas  Maior atraso     % > 1 dia\nDC-MATRIZ-01    0     00h:12m:10s       0%\nDC-MATRIZ-02    0     00h:08m:45s       0%\nDC-FILIAL-03    6     02d:04h:33m      100%     <- PROBLEMA\n\nLeitura:\n - DC-FILIAL-03 falha há mais de 2 dias.\n - Hipóteses: link da filial, firewall, DNS do DC, relógio, serviço parado.\n - Próximos passos: repadmin /showrepl em DC-FILIAL-03; testar conectividade e resolução de nomes;\n   verificar eventos do Directory Service; não remover o DC às pressas.',
              legenda:
                'Dados **fictícios**. O objetivo é treinar a **leitura**: quem falha, há quanto tempo e quais hipóteses testar em ordem.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de operação do AD',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Detalhe'],
              linhas: [
                [
                  'Pelo menos 2 DCs por domínio',
                  'e em sites importantes, para não depender do link',
                ],
                ['DNS integrado ao AD em cada DC', 'com encaminhadores corretos'],
                [
                  'Sincronização de hora',
                  'PDC emulator busca fonte externa confiável; os demais seguem',
                ],
                ['Backup do estado do sistema', 'testado e guardado com segurança'],
                ['Monitorar replicação e eventos', 'alertas em falhas'],
                ['Limpar DCs e registros obsoletos', 'rebaixar corretamente'],
                ['Sites e sub-redes atualizados', 'a cada nova rede ou filial'],
                ['Proteger DCs', 'acesso restrito, sem navegação, sem software desnecessário'],
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando "ninguém consegue entrar", o AD é um dos primeiros suspeitos. Saber **ler a saúde de replicação**, entender **FSMO** e **sites** e distinguir falha de **DNS**, **hora** e **replicação** coloca você no nível em que se resolve o incidente, em vez de só repassá-lo. Também é um pilar de **segurança**: o AD comprometido compromete **tudo**.',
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
              texto: '**DNS público nos DCs ou clientes:** o AD não é encontrado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar o relógio:** Kerberos exige hora próxima.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Apreender função FSMO sem necessidade** (e reaproveitar o DC antigo depois): causa inconsistências graves.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desligar DC sem rebaixar:** deixa metadados órfãos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Restaurar DC por snapshot de VM** sem suporte específico: risco de USN rollback.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Um único DC** para todo o domínio.' },
            { tipo: 'destaque', variante: 'erro', texto: '**Instalar aplicações comuns em DC.**' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mudanças no AD são amplas e difíceis de desfazer.** Exclua objetos com a **Lixeira do AD** habilitada, planeje, teste em laboratório e registre como mudança.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma filial relatava que "a senha nova não funciona". Na matriz, funcionava. O `repadmin /replsummary` mostrou que o **DC da filial estava sem replicar há 3 dias** por causa de uma regra de firewall alterada. Os usuários dessa filial autenticavam no DC desatualizado. Ajustada a regra, a replicação voltou em minutos. **Sintomas locais, causa em replicação**: sem a visão de sites e replicação, o time trocaria senhas à toa.',
            },
          ],
        },
        {
          titulo: 'Por dentro: USN, multimestre e conflitos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O AD usa **replicação multimestre**: qualquer DC aceita escritas (exceto funções FSMO, de mestre único), e as mudanças são propagadas com **números de sequência de atualização (USN)** e **vetores de atualização** que evitam reenviar o que o parceiro já tem. Quando dois DCs alteram o **mesmo atributo** ao mesmo tempo, vence a alteração com **maior versão**, depois **carimbo de hora** e, por fim, o **GUID** do DC de origem (regra de conflito). Cada objeto tem um **GUID** e um **SID** únicos; os **RIDs** vêm do RID master. **Objetos excluídos** viram **tombstones** (lápides) por um período antes de serem removidos; restaurar um DC com mais idade que esse período **reintroduz objetos excluídos** (*lingering objects*). A **topologia** é calculada pelo **KCC**, com **links de site** e **custos**. **Catálogos globais** e **cache de associação a grupos universais** influenciam o login em filiais. Em ambientes híbridos, o AD se integra ao **Entra ID** (aula 3.2). Consulte a documentação oficial antes de operações de risco.',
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
                ['DC', 'guarda cópia do AD; vários por redundância'],
                ['Sites', 'topologia para escolher o DC mais próximo'],
                ['FSMO', '5 funções; PDC emulator é o mais sentido'],
                ['Saúde', 'DNS, hora, replicação, conectividade'],
                ['Comandos', 'dcdiag, repadmin, nltest, netdom query fsmo'],
                ['Riscos', 'USN rollback, DC sem rebaixar, apreensão FSMO'],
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
                [
                  'Para que servem sites e sub-redes no AD?',
                  'para os clientes usarem o controlador de domínio mais próximo e orientar a replicação',
                ],
                ['Qual função FSMO cuida de bloqueios de senha e hora?', 'o PDC emulator'],
                [
                  'Quais os quatro pilares da saúde do AD?',
                  'DNS correto, hora sincronizada, replicação funcionando e conectividade',
                ],
                [
                  'O que faz o comando repadmin /replsummary?',
                  'mostra o resumo da replicação entre os controladores de domínio',
                ],
                [
                  'Por que não restaurar um DC a partir de snapshot de VM comum?',
                  'porque pode causar USN rollback e inconsistência na replicação',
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
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **GPO avançada**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
