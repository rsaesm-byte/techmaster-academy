import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'governanca.m01.a03',
  resumo:
    'LGPD: Lei Geral de Proteção de Dados (Lei 13.709/2018), dado pessoal e sensível, titular, controlador, operador, encarregado, ANPD, bases legais, princípios, direitos do titular, incidentes de segurança, anonimização, pseudonimização e mascaramento.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que a LGPD protege',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **Lei Geral de Proteção de Dados** (Lei nº 13.709/2018) regula o **tratamento de dados pessoais** por pessoas e organizações, no Brasil e sobre pessoas aqui localizadas. **Dado pessoal** é qualquer informação que identifique ou possa **identificar** uma pessoa natural (nome, CPF, e-mail, telefone, endereço, IP, localização). **Tratamento** é praticamente tudo: coletar, armazenar, consultar, compartilhar, apagar. A lei equilibra a **proteção da privacidade** com o **uso legítimo** dos dados.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como emprestar a **chave da sua casa**: você só entrega a quem precisa, pelo tempo necessário, para o fim combinado, e pode **pedir de volta**. Quem recebe a chave tem deveres, e responde se a usar para outra coisa.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado'],
              linhas: [
                ['Dado pessoal', 'identifica ou pode identificar uma pessoa natural'],
                [
                  'Dado pessoal sensível',
                  'origem racial/étnica, religião, opinião política, filiação sindical, saúde, vida sexual, dado genético ou biométrico',
                ],
                ['Titular', 'a pessoa a quem os dados se referem'],
                ['Controlador', 'quem decide **por que e como** tratar os dados'],
                ['Operador', 'quem trata dados **em nome** do controlador'],
                ['Encarregado (DPO)', 'canal entre controlador, titulares e a ANPD'],
                ['ANPD', 'Autoridade Nacional de Proteção de Dados: fiscaliza e orienta'],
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
          titulo: 'Bases legais (art. 7º)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Todo tratamento precisa de uma base legal.** O consentimento é apenas uma delas, e nem sempre a mais adequada.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Base legal', 'Quando usar (exemplo)'],
              linhas: [
                ['Consentimento', 'livre, informado e inequívoco, para finalidade específica'],
                ['Cumprimento de obrigação legal ou regulatória', 'guardar notas fiscais'],
                ['Execução de políticas públicas', 'programas governamentais'],
                ['Estudos por órgão de pesquisa', 'estudos com dados anonimizados quando possível'],
                [
                  'Execução de contrato ou procedimentos preliminares',
                  'dados para entregar o produto comprado',
                ],
                ['Exercício regular de direitos em processo', 'defesa judicial'],
                ['Proteção da vida ou da incolumidade física', 'emergência médica'],
                ['Tutela da saúde', 'por profissionais e serviços de saúde'],
                [
                  'Legítimo interesse',
                  'finalidade legítima do controlador, com teste de balanceamento',
                ],
                ['Proteção do crédito', 'análise de crédito, observada a lei'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Para **dados sensíveis**, as bases são mais restritas (art. 11). Para **crianças e adolescentes**, o tratamento deve atender ao seu **melhor interesse**, e para crianças exige consentimento específico de um responsável.',
            },
          ],
        },
        {
          titulo: 'Princípios (art. 6º)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Princípio', 'Ideia'],
              linhas: [
                ['Finalidade', 'propósitos legítimos, específicos e informados'],
                ['Adequação', 'compatível com a finalidade informada'],
                ['Necessidade', 'só o mínimo indispensável'],
                ['Livre acesso', 'titular consulta facilmente'],
                ['Qualidade dos dados', 'exatos, claros, atualizados'],
                ['Transparência', 'informação clara sobre o tratamento'],
                ['Segurança', 'medidas técnicas e administrativas'],
                ['Prevenção', 'evitar danos'],
                ['Não discriminação', 'sem fins discriminatórios ilícitos'],
                ['Responsabilização e prestação de contas', 'demonstrar conformidade'],
              ],
            },
          ],
        },
        {
          titulo: 'Direitos do titular (art. 18)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Direito', 'Exemplo'],
              linhas: [
                ['Confirmação e acesso', 'saber se há tratamento e obter cópia'],
                ['Correção', 'atualizar dado incompleto ou errado'],
                [
                  'Anonimização, bloqueio ou eliminação',
                  'de dados desnecessários ou tratados em desconformidade',
                ],
                ['Portabilidade', 'levar os dados a outro fornecedor'],
                [
                  'Informação sobre compartilhamento',
                  'com quais entidades os dados foram divididos',
                ],
                ['Revogação do consentimento', 'a qualquer momento'],
                ['Oposição', 'quando o tratamento ocorre sem consentimento e descumpre a lei'],
                ['Revisão de decisões automatizadas', 'pedir revisão humana'],
              ],
              legenda:
                'O controlador deve responder em prazos definidos em regulamento e facilitar o exercício dos direitos.',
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
          titulo: 'Mascaramento, pseudonimização e anonimização',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'O que faz', 'Reversível?', 'Ainda é dado pessoal?'],
              linhas: [
                [
                  'Mascaramento',
                  'oculta parte do dado (CPF 123.***.***-45)',
                  'não, para quem vê',
                  'sim (o original existe)',
                ],
                [
                  'Pseudonimização',
                  'troca o identificador por um código; a tabela de correspondência fica separada',
                  'sim, com a chave',
                  'sim',
                ],
                [
                  'Anonimização',
                  'torna impossível identificar o titular por meios razoáveis',
                  'não',
                  'não (se bem feita)',
                ],
                ['Criptografia', 'embaralha com chave', 'sim, com a chave', 'sim'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def mascarar_cpf(cpf: str) -> str:\n    """Mostra só os 2 últimos dígitos: 123.456.789-09 -> ***.***.***-09"""\n    digitos = [c for c in cpf if c.isdigit()]\n    if len(digitos) != 11:\n        raise ValueError("CPF deve ter 11 dígitos")\n    return "***.***.***-" + "".join(digitos[-2:])\n\ndef mascarar_email(email: str) -> str:\n    usuario, dominio = email.split("@")\n    return usuario[0] + "*" * (len(usuario) - 1) + "@" + dominio\n\nprint(mascarar_cpf("123.456.789-09"))        # ***.***.***-09\nprint(mascarar_email("maria.silva@exemplo.com"))  # m**********@exemplo.com',
              legenda:
                'Dados fictícios. Mostre só o necessário para a tarefa: no atendimento, confirmar a identidade com poucos caracteres basta.',
            },
          ],
        },
        {
          titulo: 'Mapeando o tratamento (inventário)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Atividade: cadastro de visitantes da recepção (exemplo)\nDados: nome, documento, empresa, placa, foto do crachá\nFinalidade: controle de acesso e segurança patrimonial\nBase legal: legítimo interesse (segurança)   Titulares: visitantes\nCompartilhamento: empresa de segurança (operador, com contrato)\nRetenção: 90 dias, depois eliminação automática\nSegurança: acesso restrito à recepção; log de consultas',
              legenda:
                'O **inventário (RoPA)** mostra o que existe e permite agir: justificar a base, reduzir dados e definir prazos.',
            },
          ],
        },
        {
          titulo: 'Se houver um incidente com dados',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Contenha',
                  texto: 'Isole o sistema, revogue acessos, preserve evidências.',
                },
                {
                  titulo: 'Avalie o risco',
                  texto: 'Que dados, quantas pessoas, que dano possível?',
                },
                { titulo: 'Acione o encarregado e a gestão', texto: 'Fluxo definido previamente.' },
                {
                  titulo: 'Comunique quando houver risco relevante',
                  texto: 'À ANPD e aos titulares, em prazo razoável conforme regulamentação.',
                },
                { titulo: 'Corrija e documente', texto: 'Causa, ações, lições aprendidas.' },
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
                'No atendimento de TI, você vê **dados de outras pessoas**: contas, e-mails, arquivos, telas. A LGPD pede **mínimo necessário**, **confidencialidade** e **registro**: não abra o que não precisa, não compartilhe prints com dados em canais abertos, use **mascaramento** em chamados e relatórios, e **comunique incidentes** imediatamente. É também uma oportunidade profissional: **privacidade e proteção de dados** é uma área em crescimento.',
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
                '**"Tenho o consentimento" para tudo:** consentimento genérico é inválido e revogável. Procure a base mais adequada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Coletar dados "por via das dúvidas":** viola necessidade e finalidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar para sempre:** defina prazo de retenção e elimine.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dados reais em ambiente de teste, tutoriais ou prints** compartilhados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Enviar planilhas com dados pessoais por canais inseguros** (mensageiros pessoais, e-mail sem proteção).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Acessar dados por curiosidade:** é infração, mesmo sem vazamento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esconder incidente** para evitar problemas: agrava as consequências.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Sanções:** advertência, multa de até **2% do faturamento** (limitada a **R$ 50 milhões por infração**), publicização, bloqueio e eliminação de dados. Além disso, há dano à reputação e ações dos titulares.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe pediu a um suporte uma planilha com "todos os colaboradores e seus CPFs" para um sorteio interno. O suporte percebeu que o **sorteio só precisava de um número de matrícula** (princípio da **necessidade**), e entregou uma lista **pseudonimizada**: identificadores aleatórios, com a tabela de correspondência guardada pelo RH. O sorteio funcionou, e o risco caiu sem prejudicar a finalidade.',
            },
          ],
        },
        {
          titulo: 'Por dentro: do GDPR à LGPD, e direitos além da lei',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A LGPD foi inspirada no **GDPR** europeu (2018), com estrutura parecida: princípios, bases legais, direitos do titular e autoridade. Há diferenças: a LGPD tem **dez bases legais** (o GDPR, seis), e a atuação da ANPD vem ganhando regulamentos próprios (incidentes, encarregado, transferência internacional, agentes de pequeno porte). Conceitos úteis para projetos: **privacy by design** (privacidade desde a concepção), **privacy by default** (a configuração padrão é a mais protetora), **RIPD** (relatório de impacto à proteção de dados pessoais) e **minimização**. Essas práticas reduzem riscos e custos, porque corrigir tarde é caro. As informações aqui são de caráter educativo, e não substituem a orientação jurídica para casos concretos.',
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
                ['Dado pessoal x sensível', 'identifica pessoa; sensível tem proteção reforçada'],
                ['Papéis', 'titular, controlador, operador, encarregado, ANPD'],
                ['Bases legais', '10 (consentimento é só uma)'],
                ['Princípios', 'finalidade, necessidade, segurança, transparência...'],
                ['Direitos', 'acesso, correção, eliminação, portabilidade, revogação'],
                ['Técnicas', 'mascarar, pseudonimizar, anonimizar'],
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
                  'O que é dado pessoal?',
                  'informação que identifica ou pode identificar uma pessoa natural',
                ],
                ['O consentimento é a única base legal?', 'não: a LGPD prevê dez bases'],
                [
                  'Qual a diferença entre controlador e operador?',
                  'o controlador decide sobre o tratamento; o operador trata em nome dele',
                ],
                ['O que é mascaramento?', 'ocultar parte do dado, mostrando só o necessário'],
                [
                  'O que é o princípio da necessidade?',
                  'tratar apenas o mínimo indispensável à finalidade',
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
                'Próxima aula: **Gestão de riscos e matriz de riscos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
