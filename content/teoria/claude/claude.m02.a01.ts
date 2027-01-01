import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m02.a01',
  resumo:
    'API de mensagens do Claude: model, max_tokens, messages, system, resposta em blocos, uso de tokens, histórico reenviado, streaming, SDK oficial, chave de API, variáveis de ambiente, erros 400, 429 e 529, novas tentativas com espera, custo, beta.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Como o seu programa conversa com o Claude',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **API de Mensagens** é a porta pela qual **o seu programa** conversa com o Claude. Você envia uma requisição com: o **modelo** (`model`), um limite de tamanho da resposta (`max_tokens`), a lista de **mensagens** (`messages`, turnos de `user` e `assistant`) e, opcionalmente, um **`system`** (instruções gerais: papel e regras). O Claude devolve a resposta em **blocos de conteúdo** e informa o **uso** (tokens de entrada e saída), que é a **base do custo**. A API **não guarda a conversa**: a cada chamada **você reenvia o histórico**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como **mandar cartas a um consultor que não tem memória entre as cartas**: em cada carta você precisa anexar as anteriores para ele saber onde parou. O **system** é o bilhete fixo no topo ("você é um analista cuidadoso"), e o **uso de tokens** é o recibo dos Correios.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Campo', 'Função', 'Observação'],
              linhas: [
                ['`model`', 'qual modelo usar', 'nomes mudam; use os da documentação'],
                ['`max_tokens`', 'teto da resposta', 'defina com folga, sem exagero'],
                [
                  '`messages`',
                  'turnos `user` e `assistant`',
                  'o histórico é seu: você envia de novo',
                ],
                ['`system`', 'instruções gerais', 'papel, regras, formato'],
                ['`stream`', 'respostas aos poucos', 'melhora a sensação de velocidade'],
                [
                  'Resposta: `content`',
                  'lista de blocos (texto, uso de ferramenta...)',
                  'use o bloco de texto',
                ],
                ['Resposta: `usage`', 'tokens de entrada e saída', 'base de custo e monitoramento'],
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
          titulo: 'Uma chamada com o SDK de Python',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# pip install anthropic       (a chave vem de ANTHROPIC_API_KEY, no ambiente do servidor)\nimport anthropic\n\nclient = anthropic.Anthropic()\n\nresposta = client.messages.create(\n    model="NOME-DO-MODELO",          # consulte a tabela de modelos na documentação\n    max_tokens=500,\n    system="Você é um assistente de suporte de TI. Responda em até 3 frases, em português.",\n    messages=[\n        {"role": "user", "content": "Meu Wi-Fi cai toda hora. Por onde começo?"},\n    ],\n)\n\nprint(resposta.content[0].text)\nprint(resposta.usage.input_tokens, resposta.usage.output_tokens)',
              legenda:
                'O SDK cuida de **cabeçalhos, autenticação, novas tentativas e formato**. A **chave** nunca vai no código: fica em variável de ambiente ou em um cofre de segredos. O nome do modelo é um marcador: substitua pelo da documentação. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Continuando a conversa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'historico = []\n\ndef perguntar(texto):\n    historico.append({"role": "user", "content": texto})\n    r = client.messages.create(\n        model="NOME-DO-MODELO", max_tokens=500,\n        system="Responda em português, de forma curta.",\n        messages=historico,                     # reenvia TUDO a cada chamada\n    )\n    resposta = r.content[0].text\n    historico.append({"role": "assistant", "content": resposta})\n    return resposta, r.usage.input_tokens\n\n# Cada turno reenvia o que veio antes: os tokens de ENTRADA crescem a cada chamada.',
              legenda:
                'Por isso conversas longas ficam **mais caras a cada turno**: resuma ou corte o histórico antigo. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Streaming',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Com **streaming**, a resposta chega **aos poucos** (evento por evento) e a tela pode mostrar o texto enquanto ele é escrito. O custo em tokens é o mesmo; muda a **percepção de velocidade** e a possibilidade de **interromper**. É essencial em chats, e útil em respostas longas para evitar tempos limite.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'with client.messages.stream(\n    model="NOME-DO-MODELO", max_tokens=800,\n    messages=[{"role": "user", "content": "Explique o que é um balanceador de carga."}],\n) as fluxo:\n    for pedaco in fluxo.text_stream:\n        print(pedaco, end="", flush=True)',
              legenda: 'Exemplo ilustrativo; os detalhes do SDK mudam. Consulte a documentação.',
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
          titulo: 'Tratando erros e novas tentativas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Código', 'Significado', 'Ação'],
              linhas: [
                [
                  '400',
                  'requisição inválida (campo errado, parâmetro não aceito)',
                  'corrigir o código; não adianta repetir',
                ],
                ['401/403', 'chave inválida ou sem permissão', 'conferir a chave e as permissões'],
                ['404', 'recurso inexistente (modelo inválido, por exemplo)', 'conferir o nome'],
                [
                  '429',
                  'limite de taxa excedido',
                  'esperar e tentar de novo, com espera crescente',
                ],
                [
                  '500/529',
                  'erro do servidor ou sobrecarga',
                  'tentar de novo mais tarde, com limite de tentativas',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import random, time\nimport anthropic\n\ndef chamar_com_tentativas(**args):\n    for tentativa in range(5):\n        try:\n            return client.messages.create(**args)\n        except (anthropic.RateLimitError, anthropic.InternalServerError):\n            espera = min(2 ** tentativa + random.random(), 30)     # 1, 2, 4, 8... s com jitter\n            time.sleep(espera)\n    raise RuntimeError("Falhou após 5 tentativas")',
              legenda:
                '**Espera crescente com aleatoriedade** (*exponential backoff com jitter*) evita que muitos clientes tentem ao mesmo tempo. **Limite** o número de tentativas. O SDK já faz algumas tentativas automáticas; veja a configuração. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Roteiro de uma integração',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Guarde a chave com segurança',
                  texto: 'Variável de ambiente ou cofre; nunca no Git, nem no front-end.',
                },
                {
                  titulo: 'Chame a API sempre pelo servidor',
                  texto: 'Celular e página web falam com o **seu** servidor.',
                },
                { titulo: 'Monte o prompt por código', texto: 'Estrutura fixa, dados variáveis.' },
                {
                  titulo: 'Defina `max_tokens` e o modelo por tarefa',
                  texto: 'Modelo menor nas etapas simples.',
                },
                {
                  titulo: 'Trate os erros e registre o uso',
                  texto: 'Tokens por chamada e por usuário.',
                },
                { titulo: 'Limite o uso por usuário', texto: 'Evita abuso e contas surpresa.' },
                {
                  titulo: 'Avalie a cada mudança',
                  texto: 'Conjunto de casos de teste (próximas aulas).',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Custo em números',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def custo_mensal(pedidos_por_dia, tokens_in, tokens_out, preco_in, preco_out, dias=30):\n    por_pedido = tokens_in / 1e6 * preco_in + tokens_out / 1e6 * preco_out\n    return por_pedido * pedidos_por_dia * dias\n\n# Valores FICTÍCIOS (use os da documentação): US$ 3 e US$ 15 por milhão de tokens\nprint(f"{custo_mensal(2_000, 1_500, 300, 3, 15):.2f}")   # 2000 × 30 × (0,0045 + 0,0045) = 540.00',
              legenda:
                'Conferindo: 1500/1.000.000 × 3 = 0,0045 e 300/1.000.000 × 15 = 0,0045; por pedido 0,009; × 2000 × 30 = 540. Preços inventados para ilustrar. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Integrar a API é um trabalho de **engenharia de software** comum: autenticação, tratamento de erros, observabilidade, custo e segurança. O diferencial está em **medir qualidade** e **controlar custo**: quem entrega uma integração com **avaliações, alertas de custo e limites** ganha confiança do time.',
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
                '**Chave de API em aplicativo de celular, página web ou repositório:** é roubada e usada por terceiros. Fica **no servidor**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esperar que a API lembre a conversa:** ela não lembra; você reenvia.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Histórico infinito:** o custo de entrada cresce a cada turno.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Repetir sem limite em erro 400:** o erro é seu; repetir não resolve.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`max_tokens` muito baixo:** a resposta é cortada no meio; **muito alto**: risco de custo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem limite por usuário:** um laço ou abusador gera conta enorme.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Registrar o conteúdo completo** das conversas com dados pessoais nos logs.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Recursos em beta** entram com um cabeçalho de ativação e podem mudar. Use com cautela em produção e acompanhe as notas de versão.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma startup colocou a chave da API no JavaScript da página para "ir mais rápido". Em dois dias, a chave foi achada por um robô e usada por outras pessoas, gerando uma **conta altíssima**. Eles **revogaram a chave**, criaram um **servidor intermediário** que valida o usuário, aplica **limites por usuário** e chama a API, e configuraram **alertas de gasto**. Segredo no cliente **não é segredo**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: ferramentas, lotes e cache na API',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A mesma API de mensagens suporta **uso de ferramentas** (a resposta pode pedir a execução de uma função sua; próxima aula), **entrada de imagens e documentos**, **saídas estruturadas** (o modelo segue um esquema) e **cache de prompt** (reduz custo de prefixos repetidos). Há também processamento em **lote** (*batch*), assíncrono e mais barato, para grandes volumes sem urgência, como classificar milhares de textos durante a noite. Os **limites de taxa** dependem do seu nível de uso e são medidos em **requisições** e **tokens** por minuto. A resposta inclui o motivo de parada (`stop_reason`): terminou normalmente, atingiu `max_tokens`, pediu uma ferramenta, entre outros, e seu código deve **tratar cada caso**. Os **SDKs** oficiais existem para várias linguagens (Python, TypeScript e outras) e cuidam de novas tentativas, tempos limite e tipos; fixe a **versão** do SDK no projeto e leia as **notas de versão** ao atualizar.',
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
                ['Requisição', 'model, max_tokens, messages, system'],
                ['Sem memória', 'reenvie o histórico a cada chamada'],
                ['Usage', 'tokens de entrada e saída = custo'],
                ['Streaming', 'texto aos poucos'],
                ['Erros', '400 seu; 429/529 tentar com espera'],
                ['Chave', 'sempre no servidor'],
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
                  'A API do Claude guarda a conversa?',
                  'não: o histórico precisa ser reenviado a cada chamada',
                ],
                [
                  'Onde deve ficar a chave de API?',
                  'no servidor, em variável de ambiente ou cofre, nunca no cliente',
                ],
                [
                  'Por que o custo cresce em conversas longas?',
                  'porque o histórico reenviado aumenta os tokens de entrada a cada turno',
                ],
                [
                  'O que fazer no erro 429?',
                  'esperar e tentar novamente, com espera crescente e limite de tentativas',
                ],
                [
                  'Para que serve o streaming?',
                  'mostrar a resposta aos poucos, melhorando a percepção de velocidade',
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
                'Próxima aula: **Ferramentas e MCP**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
