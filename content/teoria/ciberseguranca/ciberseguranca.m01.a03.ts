import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ciberseguranca.m01.a03',
  resumo:
    'Engenharia social e phishing: urgência, autoridade, medo, spear phishing, whaling, vishing, smishing, BEC, quishing, domínio real e subdomínio, homógrafos, cabeçalhos de e-mail SPF DKIM DMARC, anexos, links, verificação por outro canal, denúncia, simulações de phishing, cultura sem culpa.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O elo mais visado é humano',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Engenharia social** é enganar **pessoas** para obter acesso ou dados. O **phishing** faz isso por **mensagem** (e-mail, SMS, WhatsApp), imitando um banco, a TI, um fornecedor ou um chefe. O golpe **não quebra nenhum sistema**: explora **confiança, pressa e medo**. Por isso a defesa combina **atenção**, **processo de verificação** e **tecnologia** (filtros, MFA resistente a phishing).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um golpista com **crachá falso e pressa** convence o porteiro a deixá-lo entrar. Não arrombou nada: usou a **confiança**. O phishing é o **mesmo truque, por mensagem**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sinal de alerta', 'Exemplo'],
              linhas: [
                ['**Urgência ou ameaça**', '"sua conta será bloqueada hoje"'],
                [
                  '**Pedido de senha, código ou pagamento**',
                  '"informe o código que chegou por SMS"',
                ],
                ['**Remetente estranho**', 'nome conhecido, endereço diferente'],
                ['**Link que não bate**', 'texto mostra um site, o endereço real é outro'],
                ['**Anexo inesperado**', '"nota fiscal.zip", planilha com macros'],
                ['**Oferta boa demais**', 'prêmio, restituição, vaga dos sonhos'],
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
          titulo: 'Variações do golpe',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Como é', 'Exemplo'],
              linhas: [
                [
                  'Phishing em massa',
                  'mensagem genérica para muitos',
                  '"atualize seu cadastro bancário"',
                ],
                [
                  '**Spear phishing**',
                  'direcionado a uma pessoa',
                  'cita seu cargo, projeto e colegas',
                ],
                ['**Whaling**', 'alvo: executivos', '"urgente do CEO: transfira hoje"'],
                ['**Vishing**', 'por voz', 'falso atendente de banco'],
                ['**Smishing**', 'por SMS', '"pacote retido, pague a taxa"'],
                [
                  '**BEC**',
                  'e-mail empresarial comprometido ou forjado',
                  'fornecedor "muda a conta bancária"',
                ],
                ['**Quishing**', 'QR code malicioso', 'adesivo falso em mesa de restaurante'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Quanto **mais personalizada** a mensagem, mais ela **parece legítima**. Dados públicos (LinkedIn, redes sociais, vazamentos) alimentam o **spear phishing**.',
            },
          ],
        },
        {
          titulo: 'Lendo o endereço de verdade',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# O domínio real fica logo antes da primeira barra, lido pelo FIM (dados FICTÍCIOS).\nfrom urllib.parse import urlparse\n\nesperado = "banco.com.br"\nlinks = [\n    "https://banco.com.br/login",\n    "https://app.banco.com.br/extrato",\n    "https://banco.com.br.golpe.com/login",   # o banco é só um subdomínio de golpe.com\n    "https://meubanco.com.br/login",          # domínio diferente, só parecido\n]\nfor url in links:\n    host = urlparse(url).hostname\n    confiavel = host == esperado or host.endswith("." + esperado)\n    print(("OK    " if confiavel else "ALERTA"), host)',
              legenda:
                'Repare em **banco.com.br.golpe.com**: o domínio real é **golpe.com**. A leitura **pelo fim** do host é o truque mais útil.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Truque do golpista', 'Como perceber'],
              linhas: [
                ['Subdomínio enganoso', 'leia o host de trás para frente'],
                [
                  'Letras trocadas (rn por m, 0 por o)',
                  'leia devagar; digite o endereço você mesmo',
                ],
                [
                  'Caracteres parecidos de outros alfabetos (homógrafos)',
                  'o navegador pode exibir o formato técnico (punycode)',
                ],
                ['Encurtadores de link', 'pré-visualize o destino antes de abrir'],
                ['Remetente "de exibição" falso', 'veja o endereço real, não só o nome'],
              ],
            },
          ],
        },
        {
          titulo: 'Proteções técnicas (para entender)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Mecanismo', 'O que faz'],
              linhas: [
                ['**SPF**', 'lista quais servidores podem enviar e-mail por um domínio'],
                ['**DKIM**', 'assina a mensagem para provar que não foi alterada'],
                ['**DMARC**', 'define o que fazer quando SPF/DKIM falham'],
                ['Filtros e sandbox', 'analisam links e anexos'],
                ['MFA resistente a phishing', 'a chave física só responde ao site verdadeiro'],
              ],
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
          titulo: 'Roteiro: chegou uma mensagem suspeita',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Pare', texto: 'Urgência é a principal arma. Respire antes de agir.' },
                {
                  titulo: 'Não clique nem abra anexos',
                  texto: 'Se já clicou, vá para o passo de reporte.',
                },
                {
                  titulo: 'Confira o remetente real',
                  texto: 'O endereço, não só o nome de exibição.',
                },
                {
                  titulo: 'Veja o link sem clicar',
                  texto: 'Passe o mouse (ou mantenha pressionado no celular).',
                },
                {
                  titulo: 'Confirme por outro canal',
                  texto: 'Ligue para o número oficial, não o da mensagem.',
                },
                { titulo: 'Reporte', texto: 'Use o botão de denúncia ou avise a segurança.' },
                {
                  titulo: 'Se entregou dados',
                  texto: 'Troque a senha, revogue sessões, avise a TI e o banco imediatamente.',
                },
                { titulo: 'Apague e aprenda', texto: 'Compartilhe o caso, sem expor ninguém.' },
              ],
            },
          ],
        },
        {
          titulo: 'Checklist de cinco perguntas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'O que observar'],
              linhas: [
                ['**Quem** mandou de verdade?', 'endereço e domínio'],
                ['**O que** pede?', 'senha, código, dinheiro, anexo'],
                ['**Por que** a pressa?', 'prazo artificial'],
                ['**Para onde** vai o link?', 'domínio real'],
                ['**Posso confirmar** por outro canal?', 'sempre que envolver dinheiro ou acesso'],
              ],
              legenda:
                'Na dúvida, **digite o endereço oficial** no navegador ou use o aplicativo do serviço.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ter um **canal simples de denúncia** e uma **cultura sem culpa** aumenta os relatos e **reduz o tempo de resposta**. Pedidos de **pagamento** ou **mudança de conta bancária** devem ter **dupla verificação** por canal conhecido. Analistas de TI são alvo frequente: **nunca informe senhas ou códigos** a quem ligar "da TI"; a TI **não pede** sua senha.',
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
              texto: '**Confiar no nome de exibição** do remetente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar no cadeado (HTTPS)**: sites falsos também têm certificado; ele só garante a **conexão**, não a **honestidade**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Responder "para confirmar"** ao próprio golpista.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Agir sob pressão** sem verificar.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ter vergonha de reportar**: quem esconde o erro dá mais tempo ao atacante.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Instalar aplicativos por link** de mensagens.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Simulações de phishing** devem **educar**, não humilhar. Punir quem clica reduz os relatos e piora a segurança. Use os resultados para **melhorar o treinamento e os filtros**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O financeiro recebeu um e-mail do "diretor" pedindo um **pagamento urgente** para uma conta nova. A analista **ligou para o diretor** (no número conhecido) antes de pagar; ele **não havia pedido nada**. O golpe de **BEC** foi barrado por **uma ligação de 1 minuto**, e o domínio forjado foi **reportado e bloqueado**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: cabeçalhos e cadeias de ataque',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um e-mail, o campo **From** pode ser **forjado**; o **Return-Path** e os cabeçalhos **Received** mostram o caminho real, e o resultado de **SPF/DKIM/DMARC** aparece em **Authentication-Results**. Um **domínio parecido** (*lookalike*) pode ser registrado por poucos reais, por isso **DMARC em modo de rejeição** protege o **seu** domínio contra uso indevido. A **cadeia do ataque** (*kill chain*) costuma ser: **reconhecimento**, **entrega** (mensagem), **exploração** (o clique ou o anexo), **instalação**, **comando e controle** e **ação final** (roubo de dados, ransomware). Quebrar **qualquer elo** reduz o dano: filtros, **bloqueio de macros**, **isolamento de anexos (sandbox)**, **MFA resistente a phishing**, **menor privilégio** e **detecção** de comportamento anômalo. **Ataques "Adversary-in-the-Middle"** usam **proxies** para roubar **sessões** após o MFA; **chaves FIDO2** e **vinculação do token ao dispositivo** mitigam. Em **IA generativa**, golpes ganham **texto impecável** e **vozes clonadas**: reforce **processos de verificação** em vez de confiar em "parecer estranho".',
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
                ['Alvo', 'a pessoa, não a máquina'],
                ['Sinais', 'urgência, pedido de código, link estranho, anexo inesperado'],
                ['Domínio', 'leia o host pelo fim'],
                ['Verificar', 'por outro canal oficial'],
                ['Se errou', 'avisar logo e trocar credenciais'],
                ['Cultura', 'relatar sem medo'],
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
                  'Qual o alvo principal do phishing?',
                  'a pessoa, induzida a clicar, responder ou entregar dados',
                ],
                ['Qual o domínio real em banco.com.br.golpe.com?', 'golpe.com'],
                [
                  'O cadeado do navegador garante que o site é honesto?',
                  'não, só que a conexão é criptografada',
                ],
                [
                  'O que é BEC?',
                  'golpe por e-mail empresarial forjado ou comprometido, com pedido de pagamento falso',
                ],
                [
                  'O que fazer ao receber pedido de pagamento urgente?',
                  'confirmar por outro canal conhecido antes de agir',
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
                'Próxima aula: **Injeção de SQL: entenda para se defender**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
