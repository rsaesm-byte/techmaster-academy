import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m03.a01',
  resumo:
    'Saída estruturada e extração de dados: JSON, esquema, campos, tipos, valores permitidos, campos ausentes, validação, nova tentativa, extração de texto livre, formato estável',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Transformar texto livre em dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitas informações úteis chegam como **texto livre**: e-mails, chamados, avaliações, atas. Programas, planilhas e painéis precisam de **dados estruturados**: campos com nomes e tipos definidos. A **extração** pede ao modelo que leia o texto e devolva os campos em um formato fixo, normalmente **JSON**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como preencher uma **ficha cadastral** a partir de uma conversa: a pessoa fala livremente e você anota cada dado no campo certo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Texto livre', 'Dados estruturados'],
              linhas: [
                [
                  '"Olá, sou Ana, meu notebook não liga desde ontem."',
                  '{"nome": "Ana", "problema": "notebook não liga", "desde": "ontem"}',
                ],
                ['"Quero cancelar o pedido 123."', '{"acao": "cancelar", "pedido": 123}'],
              ],
              legenda: 'Os dados são **fáceis de filtrar, somar e guardar**.',
            },
          ],
        },
        {
          titulo: 'Quando usar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Use extração quando a saída for **consumida por um programa** ou precisar ser comparada entre muitos registros: classificar chamados, organizar avaliações, preencher planilhas, preparar dados para relatórios.',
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
          titulo: 'Definindo o esquema',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'O que definir', 'Exemplo'],
              linhas: [
                ['Campos', 'nomes exatos', '"categoria", "urgencia", "resumo"'],
                [
                  'Tipos',
                  'texto, número, lista, verdadeiro/falso',
                  '"urgencia" é texto; "pedido" é número',
                ],
                ['Valores permitidos', 'lista fechada', '"baixa", "media", "alta"'],
                ['Campos ausentes', 'o que fazer sem dado', 'usar null, nunca inventar'],
                ['Formato', 'somente JSON, sem texto extra', '"responda apenas com o JSON"'],
              ],
              legenda: 'O **esquema** é o contrato entre o prompt e o programa.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Extraia os dados do chamado abaixo (fictício).\nResponda somente com JSON neste formato:\n{\n  "categoria": "rede | acesso | hardware | outro",\n  "urgencia": "baixa | media | alta",\n  "resumo": "texto de até 15 palavras",\n  "pedido": numero ou null\n}\nSe um dado não estiver no texto, use null. Não invente.',
              legenda:
                'Campos, valores permitidos e **regra para dados ausentes** deixam a saída previsível.',
            },
          ],
        },
        {
          titulo: 'Validação e nova tentativa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Mesmo com bom prompt, a resposta pode vir com um campo faltando, um valor fora da lista ou texto extra. O programa deve **validar** a saída contra o esquema. Se falhar, pode **tentar novamente** (com a mensagem de erro no prompt) e, se persistir, encaminhar o caso para uma **pessoa**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const resposta = \'{"categoria":"rede","urgencia":"alta","resumo":"Wi-Fi caiu","pedido":null}\';\nconst permitidas = ["baixa", "media", "alta"];\nlet ok = true;\ntry {\n  const dado = JSON.parse(resposta);\n  ok = permitidas.includes(dado.urgencia) && typeof dado.categoria === "string";\n} catch (e) {\n  ok = false;\n}\nconsole.log("valido: " + ok);',
              legenda:
                'A validação é **código comum**: não confie em que o modelo sempre acerta o formato.',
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
          titulo: 'Criando uma extração',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Liste os campos necessários', texto: 'Só o que o programa usa.' },
                { titulo: 'Defina tipos e valores', texto: 'Listas fechadas quando possível.' },
                { titulo: 'Trate dados ausentes', texto: 'null em vez de invenção.' },
                { titulo: 'Dê um ou dois exemplos', texto: 'Entrada e JSON esperado.' },
                {
                  titulo: 'Valide e teste',
                  texto: 'Rode em casos variados, inclusive incompletos.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Texto (fictício): "Carlos pediu segunda via do boleto 4521, com urgência."\n\nSaída esperada:\n{"nome": "Carlos", "acao": "segunda via", "documento": 4521, "urgencia": "alta"}\n\nTexto incompleto: "Preciso de ajuda."\nSaída esperada:\n{"nome": null, "acao": null, "documento": null, "urgencia": null}',
              legenda: 'O caso **incompleto** testa se o modelo evita inventar dados.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Defina o **esquema** para extrair dados de e-mails de solicitação de acesso.',
                'Escreva **dois exemplos**: um completo e um com dados faltando.',
                'Liste **três erros** que a validação deveria detectar.',
                'Explique por que usar **listas fechadas** de valores ajuda.',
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
                '**Permitir invenção**: sem regra para dados ausentes, o modelo pode preencher com suposições.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Campos ambíguos**: "data" sem formato. Especifique (AAAA-MM-DD).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não validar**: um JSON inválido pode quebrar o programa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquema grande demais**: peça só o que será usado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Ao extrair **dados pessoais**, aplique as regras de privacidade (LGPD): colete o mínimo e proteja o armazenamento.',
            },
          ],
        },
        {
          titulo: 'Por dentro: saídas estruturadas garantidas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Alguns serviços oferecem recursos para **forçar** a saída a seguir um esquema (por exemplo, modo JSON ou esquemas tipados), reduzindo erros de formato. Mesmo assim, o **conteúdo** dos campos pode estar errado: o formato válido não garante fatos corretos. Para volumes grandes, vale medir a **taxa de acerto** por campo em uma amostra conferida por pessoas, e acompanhar essa taxa ao longo do tempo, especialmente quando o modelo ou o prompt mudam.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é extração de dados com IA?** Converter texto livre em campos estruturados.',
                '**Por que definir valores permitidos?** Para manter a saída previsível.',
                '**O que fazer com dado ausente?** Usar null, sem inventar.',
                '**Formato válido garante acerto?** Não.',
              ],
            },
          ],
        },
        {
          titulo: 'Na prática profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Extração é um dos usos mais comuns de IA em empresas: triagem de chamados, leitura de e-mails, classificação de documentos. O ganho vem quando a saída entra em um **fluxo automático** com validação, registro de falhas e revisão de amostras. Defina métricas simples, como **percentual de registros válidos** e **percentual de campos corretos** em uma amostra, e acompanhe mensalmente. Mudanças de modelo ou de prompt devem passar pelos mesmos casos de teste antes de entrar em uso. Lembre sempre de usar dados fictícios em estudos. Um cuidado final: antes de colocar uma extração em uso, **guarde exemplos reais anonimizados** em que o modelo errou e transforme-os em casos de teste permanentes. Assim, cada falha encontrada torna o sistema mais confiável e evita que o mesmo erro reapareça quando o prompt ou o modelo forem alterados. Registre também quem aprovou cada mudança e quando ela entrou em vigor.',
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
                ['Extração', 'texto livre em campos'],
                ['Esquema', 'campos, tipos e valores permitidos'],
                ['Ausente', 'null, nunca invenção'],
                ['Validação', 'código confere a saída'],
                ['Nova tentativa', 'com a mensagem de erro; depois, pessoa'],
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
                ['Formato válido garante fatos corretos?', 'não'],
                ['Por que null?', 'evita inventar dados'],
                ['Quem valida?', 'o programa'],
                ['Cuidado com dados pessoais?', 'sim, LGPD'],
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
                'Próxima aula: **Contexto longo, RAG e respostas fundamentadas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
