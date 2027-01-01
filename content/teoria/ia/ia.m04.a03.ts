import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m04.a03',
  resumo:
    'Privacidade e LGPD no uso de IA: dados pessoais, dados sensíveis, princípios de finalidade necessidade minimização transparência segurança, base legal, anonimização e pseudonimização, revisão de decisões automatizadas, RIPD, transferência internacional, contratos com fornecedores, incidentes, encarregado DPO, checklist.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Usar IA sem expor pessoas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **LGPD** (Lei Geral de Proteção de Dados) regula o **tratamento de dados pessoais** no Brasil, inclusive em sistemas de IA. Ao usar assistentes, você pode estar **enviando dados pessoais a terceiros**, **treinando modelos** ou **tomando decisões automatizadas** sobre pessoas. A postura segura é: **use só os dados necessários, com finalidade e base legal, mascare o que puder, use contas aprovadas e envolva o responsável por proteção de dados (encarregado/DPO)**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em **enviar uma carta com documentos de clientes**: você conferiria **quem vai receber**, **o que é realmente necessário anexar**, **se há autorização** e **como o destinatário guardará** o material. Usar IA com dados pessoais pede o **mesmo cuidado**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Princípio', 'Na prática com IA'],
              linhas: [
                ['**Finalidade**', 'usar os dados só para o objetivo declarado'],
                ['**Necessidade / minimização**', 'enviar o mínimo indispensável'],
                ['**Transparência**', 'informar como os dados são tratados'],
                ['**Segurança**', 'contas aprovadas, controle de acesso, criptografia'],
                ['**Prevenção**', 'avaliar riscos antes de começar'],
                ['**Não discriminação**', 'evitar resultados discriminatórios'],
                ['**Responsabilização**', 'registrar e demonstrar conformidade'],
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
          titulo: 'Conceitos-chave',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significa', 'Exemplo'],
              linhas: [
                [
                  'Dado pessoal',
                  'informação que identifica ou pode identificar uma pessoa',
                  'nome, CPF, e-mail, IP, localização',
                ],
                [
                  'Dado pessoal sensível',
                  'categorias especiais, com proteção reforçada',
                  'saúde, biometria, religião, origem racial',
                ],
                [
                  '**Anonimização**',
                  'tornar a pessoa **não identificável, de forma irreversível**',
                  'estatísticas agregadas',
                ],
                [
                  '**Pseudonimização**',
                  'trocar identificadores por códigos, **reversível** com informação adicional',
                  'ID no lugar do nome',
                ],
                [
                  'Base legal',
                  'fundamento que autoriza o tratamento',
                  'consentimento, contrato, obrigação legal, legítimo interesse',
                ],
                [
                  'Controlador / operador',
                  'quem decide / quem trata em nome do controlador',
                  'empresa / fornecedor de IA',
                ],
              ],
              legenda:
                'Dados **pseudonimizados continuam sendo pessoais**. Só a **anonimização efetiva** tira o dado do alcance da lei, e ela é **difícil de garantir**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Checklist LGPD para usar IA em uma tarefa (modelo):\n[ ] A tarefa precisa mesmo de dados pessoais? (se não, use dados fictícios)\n[ ] Finalidade clara e compatível com a original?\n[ ] Base legal definida? (consulte o encarregado/jurídico)\n[ ] Dados mínimos? Mascarados/anonimizados quando possível?\n[ ] Ferramenta e conta aprovadas? Contrato com o fornecedor (tratamento, retenção, treino)?\n[ ] Transferência internacional coberta por salvaguardas?\n[ ] Acesso restrito e registro do uso?\n[ ] Há decisão automatizada que afeta pessoas? Existe revisão humana?\n[ ] Plano para incidentes e para atender pedidos dos titulares?',
              legenda:
                'Um checklist simples evita a maioria dos problemas. **Em dúvida, pergunte ao encarregado (DPO)**.',
            },
          ],
        },
        {
          titulo: 'Direitos dos titulares e decisões automatizadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os titulares têm direitos como **acesso, correção, eliminação, portabilidade e informação**. A LGPD também prevê o direito de **solicitar a revisão de decisões tomadas unicamente com base em tratamento automatizado** que afetem seus interesses (por exemplo, perfis de crédito ou seleção). Para projetos de **maior risco**, faz-se um **Relatório de Impacto à Proteção de Dados (RIPD)**.',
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
          titulo: 'Roteiro: avaliar um uso de IA com dados pessoais',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Descreva o caso',
                  texto: 'Quais dados, de quem, para quê, em que ferramenta.',
                },
                {
                  titulo: 'Teste a necessidade',
                  texto: 'Dá para fazer com dados fictícios ou agregados?',
                },
                { titulo: 'Defina finalidade e base legal', texto: 'Com apoio do jurídico/DPO.' },
                {
                  titulo: 'Minimize e mascare',
                  texto: 'Remova identificadores e campos desnecessários.',
                },
                {
                  titulo: 'Verifique o fornecedor',
                  texto: 'Contrato, retenção, treinamento, localização dos dados.',
                },
                { titulo: 'Restrinja o acesso', texto: 'Contas corporativas, perfis e registros.' },
                { titulo: 'Avalie riscos e registre', texto: 'RIPD quando necessário.' },
                {
                  titulo: 'Prepare resposta a incidentes',
                  texto: 'Quem avisar, em quanto tempo, como conter.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Pseudonimizando (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Pseudonimização simples com tabela de correspondência separada (dados FICTÍCIOS)\nclientes = [{"nome": "Maria Souza", "cidade": "Sorocaba", "queixa": "cobrança duplicada"},\n            {"nome": "João Lima",   "cidade": "Campinas", "queixa": "não recebeu o produto"}]\n\ntabela = {}                       # guardar SEPARADA e protegida\nseguros = []\nfor i, c in enumerate(clientes, 1):\n    codigo = f"CLI-{i:03d}"\n    tabela[codigo] = c["nome"]\n    seguros.append({"id": codigo, "queixa": c["queixa"]})   # cidade removida: minimização\n\nprint(seguros)   # o que poderia ser enviado a uma ferramenta de IA aprovada\n# Atenção: a queixa pode conter dados pessoais em texto livre; revise antes de enviar.',
              legenda:
                'Troque identificadores por códigos e **remova campos desnecessários**. A **tabela de correspondência** precisa de proteção e acesso restrito.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Conhecer a LGPD é **diferencial** em qualquer área de tecnologia. Projetos de IA **privacy by design** (com privacidade desde a concepção) **evitam retrabalho, multas e danos à reputação**, e **geram confiança** de clientes e parceiros.',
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
              texto: '**Achar que "tirar o nome" basta** para anonimizar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar dados coletados para uma finalidade** em outra, sem base.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Enviar dados de clientes a ferramentas não aprovadas.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar dados sensíveis** (saúde, biometria, crianças).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Decisões automatizadas sem revisão humana.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não registrar** o que foi feito (sem responsabilização).',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Esconder um incidente.**' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Este material é educativo e não substitui orientação jurídica.** A aplicação da LGPD depende do caso. Consulte o **encarregado (DPO)**, o **jurídico** e as orientações da **ANPD**. Em caso de incidente, siga o plano da empresa e os prazos legais.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe queria usar IA para **resumir reclamações de clientes**. O DPO orientou: **pseudonimizar IDs**, **remover telefone e endereço**, usar **conta corporativa com retenção controlada** e **registrar o uso**. O projeto foi aprovado com **risco baixo**, e os resumos ficaram **igualmente úteis**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: bases legais, RIPD e governança',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As **bases legais** da LGPD incluem **consentimento**, **cumprimento de obrigação legal**, **execução de contrato**, **exercício regular de direitos**, **proteção da vida**, **tutela da saúde**, **legítimo interesse** (com teste de balanceamento) e **proteção do crédito**, entre outras. Para **dados sensíveis** e **de crianças e adolescentes**, as regras são **mais rígidas**. **Transferências internacionais** (por exemplo, para servidores no exterior) exigem **mecanismos** previstos na lei (cláusulas contratuais, país com proteção adequada etc.). O **RIPD** descreve **processos, riscos e medidas de mitigação**. Em **IA**, riscos específicos incluem **memorização de dados de treino**, **inferência de atributos sensíveis**, **reidentificação** por combinação de dados e **vieses discriminatórios**. **Técnicas**: **minimização**, **anonimização/pseudonimização**, **dados sintéticos**, **privacidade diferencial**, **aprendizado federado** e **controles de acesso**. **Governança**: **inventário de tratamentos (ROPA)**, **políticas de uso de IA**, **avaliação de fornecedores**, **treinamento**, **canal do titular** e **plano de resposta a incidentes** (comunicar ANPD e titulares quando houver risco ou dano relevante). **Regulação**: acompanhe o **Marco Legal da IA** (em tramitação no Brasil) e normas como o **AI Act** europeu, verificando **o estágio atual**. Em empresas, alinhe **IA, segurança da informação e privacidade** como partes do mesmo sistema de governança.',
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
                [
                  'Princípios',
                  'finalidade, necessidade, transparência, segurança, responsabilização',
                ],
                ['Minimização', 'só o necessário'],
                ['Anonimização × pseudonimização', 'irreversível × reversível (continua pessoal)'],
                ['Ferramentas', 'contas aprovadas, contrato, retenção, treinamento'],
                ['Decisões automatizadas', 'direito de revisão; supervisão humana'],
                ['Em dúvida', 'pergunte ao DPO e ao jurídico'],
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
                  'O que é minimização de dados?',
                  'usar apenas os dados estritamente necessários para a finalidade',
                ],
                [
                  'Dados pseudonimizados ainda são dados pessoais?',
                  'sim, porque podem ser reidentificados com informação adicional',
                ],
                [
                  'O que verificar no fornecedor de IA?',
                  'contrato, retenção, uso para treinamento, localização e segurança dos dados',
                ],
                ['Quando fazer um RIPD?', 'em tratamentos de maior risco para os titulares'],
                [
                  'A quem recorrer em dúvida sobre dados pessoais?',
                  'ao encarregado (DPO) e ao jurídico da empresa',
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
                'Próxima aula: **Ética, viés, direitos autorais e impacto no trabalho**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
