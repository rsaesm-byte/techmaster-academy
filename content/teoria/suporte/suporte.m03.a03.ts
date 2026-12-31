import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m03.a03',
  resumo:
    'E-mail: protocolos POP3, IMAP, SMTP, Exchange (MAPI/EWS e Graph), portas e criptografia, cabeçalhos, SPF, DKIM e DMARC, rastreamento, spam e phishing, limites de tamanho e configurações de clientes.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Como o e-mail viaja',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O e-mail funciona como o **correio**: quem envia entrega a mensagem a um **servidor de saída** (SMTP), que a encaminha, por vários servidores se necessário, até o **servidor do destinatário**; lá, ela fica guardada até a pessoa **ler**, por **POP3**, **IMAP** ou um protocolo proprietário (como o do Exchange). Entender esses papéis separados é o que permite diagnosticar "não envio" e "não recebo" como **problemas diferentes**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**SMTP** é o carteiro que **leva** a carta; **IMAP** e **POP3** são formas de **retirar** a correspondência da caixa postal. O Exchange é uma caixa postal inteligente que também guarda calendário e contatos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Protocolo', 'Função', 'Portas comuns', 'Observação'],
              linhas: [
                [
                  'SMTP',
                  '**enviar** e transferir entre servidores',
                  '25 (servidor-servidor), 587 (envio autenticado, STARTTLS), 465 (TLS implícito)',
                  'autenticação obrigatória para envio',
                ],
                [
                  'IMAP',
                  '**ler** mantendo mensagens no servidor',
                  '143 (STARTTLS), 993 (TLS)',
                  'sincroniza várias pastas e dispositivos',
                ],
                [
                  'POP3',
                  '**baixar** mensagens ao computador',
                  '110, 995 (TLS)',
                  'normalmente remove do servidor; ruim para vários dispositivos',
                ],
                [
                  'Exchange (MAPI/HTTP, EWS, ActiveSync, Graph)',
                  'e-mail, calendário e contatos integrados',
                  '443 (HTTPS)',
                  'usado pelo Outlook e por celulares corporativos',
                ],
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
          titulo: 'Cliente, servidor e autenticação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os clientes de e-mail (Outlook, aplicativos de celular, Thunderbird) precisam das configurações de **entrada** (IMAP/POP3 ou Exchange) e **saída** (SMTP), com **criptografia** (TLS) e **autenticação** (usuário e senha, ou, hoje, **autenticação moderna** OAuth2 com MFA). Muitos provedores **desativaram a autenticação básica** (senha simples) por segurança, causando falhas em aplicativos antigos e em dispositivos como impressoras e scanners que enviam e-mail.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável'],
              linhas: [
                [
                  'Recebe, mas não envia',
                  'servidor SMTP, porta bloqueada, autenticação de saída incorreta, limite de envio',
                ],
                [
                  'Envia, mas não recebe',
                  'caixa cheia, regra, filtro de spam, problema de MX ou de IMAP/POP',
                ],
                [
                  'Pede senha repetidamente',
                  'senha alterada, autenticação moderna/MFA, credencial em cache antiga',
                ],
                ['Mensagens duplicadas', 'POP3 e IMAP no mesmo cliente, ou regras repetidas'],
                ['Anexo recusado', 'limite de tamanho (comum: 20-25 MB) ou tipo bloqueado'],
                [
                  'Scanner/impressora não envia',
                  'autenticação básica desativada; usar conector/relay autorizado',
                ],
                ['E-mail some após ler', 'POP3 configurado para remover do servidor'],
              ],
            },
          ],
        },
        {
          titulo: 'Cabeçalhos e autenticação do remetente',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Received: from mail-externo.exemplo.com ... by servidor-empresa ...    ← caminho (lê de baixo p/ cima)\nAuthentication-Results: spf=pass; dkim=pass; dmarc=pass               ← verificações\nReturn-Path: <boletim@exemplo.com>\nFrom: "Fornecedor" <contato@exemplo.com>\nSubject: Fatura de dezembro\nMessage-ID: <abc123@exemplo.com>',
              legenda:
                'O **cabeçalho completo** mostra por onde a mensagem passou e se passou nas verificações. Dados do exemplo são fictícios.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Mecanismo', 'Verifica'],
              linhas: [
                ['SPF', 'se o servidor que enviou está autorizado pelo DNS do domínio'],
                ['DKIM', 'se a mensagem tem assinatura válida do domínio'],
                [
                  'DMARC',
                  'a política do domínio quando SPF/DKIM falham (nenhuma, quarentena, rejeitar)',
                ],
              ],
              legenda:
                'Falhas nessas verificações são um **sinal forte** de falsificação (phishing).',
            },
          ],
        },
        {
          titulo: 'Spam, phishing e quarentena',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Filtros avaliam reputação do remetente, conteúdo, links e anexos. Mensagens suspeitas vão para **Lixo Eletrônico** ou **quarentena**. Falsos positivos (e-mails legítimos bloqueados) e falsos negativos (phishing que passa) existem: o suporte trata os primeiros liberando com critério e os segundos **reportando** à segurança.',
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
          titulo: 'E-mail enviado não chegou: roteiro',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Peça os dados',
                  texto:
                    'Remetente, destinatário, data/hora, assunto e se houve retorno de erro (NDR).',
                },
                {
                  titulo: 'Veja a caixa de saída e enviados',
                  texto: 'Foi realmente enviado? Ficou parado por anexo grande?',
                },
                { titulo: 'Leia o NDR', texto: 'Código e mensagem indicam o motivo.' },
                {
                  titulo: 'Cheque o lado do destinatário',
                  texto: 'Spam, quarentena, caixa cheia, regra de bloqueio.',
                },
                {
                  titulo: 'Rastreie a mensagem',
                  texto: 'No console de administração (quem tem acesso).',
                },
                {
                  titulo: 'Escale com o ID da mensagem e o horário',
                  texto: 'O time de mensageria localiza nos logs.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Configuração de cliente IMAP/SMTP (exemplo fictício)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Entrada (IMAP):  imap.exemplo.com   porta 993   TLS   usuário: nome@exemplo.com\nSaída (SMTP):    smtp.exemplo.com   porta 587   STARTTLS   autenticação: sim, mesmo usuário\nAutenticação:    moderna (OAuth2) quando disponível; senha de aplicativo se exigido\nPasta enviados:  sincronizar com o servidor (para ver em todos os dispositivos)',
              legenda:
                'Servidores e usuários são fictícios. Em empresas, use as configurações corporativas e o aplicativo homologado.',
            },
          ],
        },
        {
          titulo: 'Impressoras e sistemas que enviam e-mail',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Descubra o que o equipamento suporta',
                  texto: 'Autenticação, TLS, portas.',
                },
                {
                  titulo: 'Use o relay ou a conta de serviço autorizados',
                  texto: 'Nunca a senha pessoal de alguém.',
                },
                {
                  titulo: 'Restrinja a origem',
                  texto: 'Permitir o envio apenas dos IPs dos equipamentos.',
                },
                { titulo: 'Teste e monitore', texto: 'Envio de teste e acompanhamento de falhas.' },
                {
                  titulo: 'Documente',
                  texto: 'Qual equipamento usa qual conta, e quando ela expira.',
                },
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
                'A maior parte dos incidentes de e-mail vem de **autenticação** (senhas e MFA), **limites** (caixa, anexos) e **filtros** (spam e políticas). Ter o vocabulário e o método correto (separar envio e recebimento, ler NDR e cabeçalhos) transforma "o e-mail não funciona" em um diagnóstico preciso, e ajuda a identificar tentativas de **phishing**, que são hoje o principal vetor de ataques.',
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
                '**Configurar POP3 em vários dispositivos:** mensagens somem de um e aparecem em outro. Use IMAP ou Exchange.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar a conta pessoal de alguém para impressoras e sistemas:** quando a senha muda, tudo para.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Desativar a criptografia (TLS)** para "funcionar": credenciais trafegam em texto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar o cabeçalho** ao investigar phishing.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Liberar mensagens da quarentena** sem avaliar o conteúdo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Abrir anexos e links suspeitos** para "ver o que é" em máquina de produção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Aumentar limites de anexo** sem pensar: use links de arquivos compartilhados.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mensagem suspeita:** oriente o usuário a **não clicar nem responder** e a encaminhar ao canal de segurança (botão de reporte).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe de vendas reclamava de e-mails de clientes que "não chegavam". O rastreamento mostrou que as mensagens eram **recusadas** porque o domínio dos clientes tinha DMARC rígido e o remetente usava um serviço de envio em massa não autorizado no SPF. O suporte orientou o cliente a ajustar o SPF para incluir o serviço. A causa não estava na empresa, mas em **autenticação do remetente**: só o cabeçalho e o NDR a mostraram.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o diálogo SMTP',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O SMTP é um diálogo em texto entre servidores: `EHLO` (apresentação), `MAIL FROM` (remetente do envelope), `RCPT TO` (destinatário), `DATA` (conteúdo) e `QUIT`. Cada comando recebe um **código de resposta**: **2xx** sucesso, **4xx** falha temporária (o servidor tentará novamente), **5xx** falha permanente. É daí que vêm os códigos que aparecem nos NDRs. O **envelope** (`MAIL FROM`, `RCPT TO`) é diferente do que aparece no cabeçalho (`From`, `To`), o que permite falsificações e explica o valor do SPF, DKIM e DMARC. Em transferência entre servidores, **registros MX** no DNS indicam para onde enviar o e-mail de cada domínio; em caso de falha temporária, o servidor remetente reenvia por horas ou dias.',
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
                ['SMTP', 'envia'],
                ['IMAP / POP3', 'lêem; IMAP mantém no servidor'],
                ['Exchange', 'e-mail + calendário + contatos'],
                ['NDR e cabeçalho', 'as melhores evidências'],
                ['SPF/DKIM/DMARC', 'autenticam o remetente'],
                ['Cuidados', 'TLS, contas de serviço, phishing'],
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
                ['Qual protocolo envia e-mails?', 'SMTP'],
                [
                  'Por que preferir IMAP a POP3 com vários dispositivos?',
                  'IMAP mantém as mensagens no servidor e sincroniza',
                ],
                ['O que o SPF verifica?', 'se o servidor está autorizado a enviar pelo domínio'],
                [
                  'O que fazer com um e-mail suspeito?',
                  'não clicar nem responder e reportar à segurança',
                ],
                ['O que significam códigos 5xx do SMTP?', 'falhas permanentes'],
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
                'Próxima aula: **Citrix e VDI: sessões virtuais para o usuário**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
