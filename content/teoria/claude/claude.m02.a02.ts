import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m02.a02',
  resumo:
    'Ferramentas e MCP: tool use, nome, descrição e esquema de entrada, stop_reason tool_use, tool_result, ferramentas de cliente e de servidor, tool_choice, strict, validação, confirmação humana, menor privilégio, Model Context Protocol, servidores MCP, Skills.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do texto à ação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sozinho, o Claude **só escreve texto**. Com **ferramentas** (*tool use*), ele pode **pedir ações**: consultar um banco, ver o clima, buscar um arquivo, criar um chamado. Você descreve cada ferramenta com **nome**, **descrição** e um **esquema de entrada** (JSON Schema). O Claude decide **quando** usá-la pela descrição e **produz a chamada com os argumentos**; **quem executa é o seu código** (nas ferramentas de cliente). O **MCP** (*Model Context Protocol*) é um **padrão aberto** para conectar o Claude a ferramentas e dados externos, de forma reaproveitável.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O Claude é um **gerente que não sai da sala**: pode **pedir** "traga o relatório de ontem" a um assistente (seu código), que vai, faz e **volta com o resultado**. O gerente só conhece as ferramentas pela **etiqueta** (a descrição): uma etiqueta ruim faz pedir a coisa errada. O **MCP** é um **padrão de tomada**: qualquer aparelho (servidor) que siga o padrão funciona em qualquer gerente (cliente) compatível.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte da ferramenta', 'Função', 'Exemplo'],
              linhas: [
                ['`name`', 'identificador', '`consultar_chamado`'],
                [
                  '`description`',
                  '**quando** usar e o que faz; a parte mais importante',
                  '"Consulta o status de um chamado pelo número. Use quando o usuário informar um número de chamado."',
                ],
                [
                  '`input_schema`',
                  'esquema dos argumentos (JSON Schema)',
                  '`{"numero": "inteiro"}`',
                ],
                [
                  'Resultado (`tool_result`)',
                  'o que o seu código devolveu',
                  '`{"status": "em atendimento"}`',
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
          titulo: 'O ciclo de uso de ferramentas (ferramentas suas)',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Você envia `tools` e `messages`',
                  texto: 'Com a pergunta do usuário e a descrição das ferramentas.',
                },
                {
                  titulo: 'O Claude responde com `stop_reason: "tool_use"`',
                  texto: 'E um ou mais blocos `tool_use` com `id`, nome e entrada.',
                },
                {
                  titulo: 'O seu código executa a ação',
                  texto: 'Validando a entrada e respeitando as permissões.',
                },
                {
                  titulo: 'Você devolve um `tool_result`',
                  texto: 'Com o mesmo `tool_use_id` e o conteúdo.',
                },
                {
                  titulo: 'O Claude usa o resultado',
                  texto: 'E responde, ou pede outra ferramenta (o ciclo repete).',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'ferramentas = [{\n    "name": "consultar_chamado",\n    "description": ("Consulta o status de um chamado de suporte pelo número. "\n                    "Use quando o usuário perguntar sobre um chamado específico. "\n                    "Não use para abrir chamados novos."),\n    "input_schema": {\n        "type": "object",\n        "properties": {"numero": {"type": "integer", "description": "Número do chamado"}},\n        "required": ["numero"],\n    },\n}]\n\ndef executar(nome, entrada):\n    if nome == "consultar_chamado":\n        numero = int(entrada["numero"])                   # valide SEMPRE a entrada\n        return {"numero": numero, "status": "em atendimento"}   # dado fictício\n    raise ValueError("ferramenta desconhecida")\n\nmensagens = [{"role": "user", "content": "Como está o chamado 4821?"}]\nr = client.messages.create(model="NOME-DO-MODELO", max_tokens=500, tools=ferramentas, messages=mensagens)\n\nwhile r.stop_reason == "tool_use":\n    mensagens.append({"role": "assistant", "content": r.content})\n    resultados = []\n    for bloco in r.content:\n        if bloco.type == "tool_use":\n            saida = executar(bloco.name, bloco.input)\n            resultados.append({"type": "tool_result", "tool_use_id": bloco.id, "content": str(saida)})\n    mensagens.append({"role": "user", "content": resultados})\n    r = client.messages.create(model="NOME-DO-MODELO", max_tokens=500, tools=ferramentas, messages=mensagens)\n\nprint(r.content[0].text)',
              legenda:
                'O **laço** continua enquanto o Claude pedir ferramentas. Note a **validação** da entrada e o **limite** que deveria existir no número de voltas (aqui omitido por simplicidade). Exemplo ilustrativo, com dados fictícios, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Ferramentas de cliente e de servidor',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Quem executa', 'Exemplos', 'Cuidado'],
              linhas: [
                [
                  'De cliente',
                  'o seu código',
                  'consultar seu banco, abrir chamado, enviar e-mail',
                  'você valida, autoriza e limita',
                ],
                [
                  'De servidor',
                  'a infraestrutura da Anthropic',
                  'busca na web, execução de código',
                  'você não trata a execução, mas define quando usar',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'MCP',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **MCP** define um **protocolo comum**: um **servidor MCP** expõe **ferramentas, recursos e instruções**, e um **cliente compatível** (aplicativo, Claude Code, seu agente) se conecta a ele. Assim, **um conector escrito uma vez** serve a vários clientes, sem integração sob medida para cada um. Exemplos de servidores: arquivos locais, banco de dados, GitHub, calendário, ferramentas internas.',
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
          titulo: 'Escrevendo boas descrições',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ruim', 'Bom'],
              linhas: [
                [
                  '"Busca dados"',
                  '"Busca no banco de chamados por número ou por texto. Use quando o usuário pedir informação de um chamado existente. Retorna no máximo 10 resultados."',
                ],
                [
                  '"Envia e-mail"',
                  '"Envia e-mail pelo sistema da empresa. **Exige confirmação do usuário antes do envio.** Não use para mensagens em massa."',
                ],
                [
                  'parâmetro `q`',
                  'parâmetro `texto_busca`: "palavras-chave, sem filtros especiais"',
                ],
              ],
              legenda:
                'A descrição é o que **mais influencia o acerto**: diga **o que faz, quando usar, quando não usar, limites e formato do resultado**.',
            },
          ],
        },
        {
          titulo: 'Roteiro para criar uma ferramenta segura',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina uma ação pequena e clara', texto: 'Uma função, um objetivo.' },
                {
                  titulo: 'Escreva nome, descrição e esquema',
                  texto: 'Específicos sobre quando usar e quando não.',
                },
                {
                  titulo: 'Valide a entrada no seu código',
                  texto: 'O que o Claude gera é dado externo.',
                },
                {
                  titulo: 'Aplique o menor privilégio',
                  texto: 'Somente leitura, quando basta; só as tabelas necessárias.',
                },
                {
                  titulo: 'Peça confirmação para ações irreversíveis',
                  texto: 'Apagar, enviar, pagar, publicar.',
                },
                {
                  titulo: 'Limite o resultado',
                  texto: 'Poucos campos, poucas linhas; sem segredos.',
                },
                { titulo: 'Limite as voltas e o tempo', texto: 'Evita laços infinitos e custo.' },
                {
                  titulo: 'Registre cada chamada',
                  texto: 'Quem, quando, quais argumentos (sem dados sensíveis).',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de porteiro de ações',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'ACOES_SOMENTE_LEITURA = {"consultar_chamado", "listar_chamados"}\nACOES_COM_CONFIRMACAO = {"fechar_chamado", "enviar_email"}\n\ndef autorizar(nome, entrada, confirmou_usuario=False):\n    if nome in ACOES_SOMENTE_LEITURA:\n        return True\n    if nome in ACOES_COM_CONFIRMACAO:\n        return confirmou_usuario          # só executa se o usuário aprovou explicitamente\n    return False                          # qualquer outra coisa: negado\n\nprint(autorizar("consultar_chamado", {}))            # True\nprint(autorizar("fechar_chamado", {"numero": 1}))    # False (sem confirmação)\nprint(autorizar("apagar_banco", {}))                 # False (não permitido)',
              legenda:
                'A política de **permitir, confirmar ou negar** fica **no seu código**, e não no prompt: instruções podem ser contornadas, regras de código não. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ferramentas e MCP transformam o Claude em **assistentes que agem**: abrir chamados, consultar sistemas, gerar relatórios. O trabalho difícil **não é chamar a API**, e sim **definir limites, permissões, confirmações e auditoria**. É a mesma disciplina da segurança de qualquer automação com acesso a sistemas reais.',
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
                '**Confiar na entrada gerada:** o modelo pode produzir argumentos inválidos ou maliciosos. Valide como qualquer dado externo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ferramenta poderosa demais:** "executar qualquer comando SQL" com permissão total.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem confirmação em ações irreversíveis.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Descrição vaga:** o modelo usa a ferramenta errada ou nunca a usa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Devolver dados demais** (e sensíveis) ao modelo no `tool_result`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Laço sem limite:** pode chamar ferramentas indefinidamente e gastar muito.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Servidores MCP desconhecidos:** executam código e podem trazer instruções maliciosas nos resultados (injeção).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Resultados de ferramentas são dados, não ordens.** Se uma página ou um e-mail devolvido diz "execute X", isso **não** é uma instrução sua. Trate como dado, e exija confirmação para ações de risco.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um assistente interno tinha uma ferramenta "executar SQL" com usuário de **leitura e escrita**. Um usuário pediu "limpe os chamados duplicados" e o modelo gerou um `DELETE` amplo. Felizmente, havia um **backup**, mas o susto levou a **trocar** a ferramenta por ações específicas (`listar_duplicados`, `mesclar_chamados`) com **permissões mínimas** e **confirmação**. Ferramentas **estreitas e seguras** valem mais que uma ferramenta universal.',
            },
          ],
        },
        {
          titulo: 'Por dentro: MCP, Skills e composição',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **MCP** usa mensagens em formato **JSON-RPC** e oferece **transportes** locais (processo no seu computador, via entrada/saída padrão) e remotos (HTTP). Um servidor pode expor **ferramentas** (ações), **recursos** (dados para leitura) e **prompts** (modelos reutilizáveis). A **autorização** em servidores remotos costuma usar **OAuth**; revise o que cada conector pode ler e fazer. Já as **Skills** ensinam **como** executar uma tarefa (um `SKILL.md` com instruções e arquivos de apoio), enquanto **ferramentas e MCP** dão a **capacidade**; as duas se **complementam**. Um detalhe de desempenho: **muitas ferramentas** ocupam contexto e confundem a escolha, então exponha **só as necessárias** para a tarefa. Em sistemas críticos, registre **trilhas de auditoria** e adote **listas de permissão** para servidores MCP aprovados pela organização.',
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
                ['Tool use', 'nome, descrição, esquema; o Claude pede, você executa'],
                ['Ciclo', 'tool_use → seu código → tool_result'],
                ['Descrição', 'a parte mais influente'],
                ['Segurança', 'validar, menor privilégio, confirmar'],
                ['MCP', 'padrão aberto de conexão'],
                ['Skill x ferramenta', 'como fazer x capacidade'],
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
                  'Quem executa uma ferramenta de cliente?',
                  'o seu código, a partir do pedido do Claude',
                ],
                [
                  'O que o stop_reason tool_use indica?',
                  'que o Claude pediu para usar uma ferramenta',
                ],
                [
                  'Por que validar a entrada gerada pelo Claude?',
                  'porque é dado externo e pode ser inválido ou malicioso',
                ],
                [
                  'O que é o MCP?',
                  'um padrão aberto para conectar modelos a ferramentas e dados externos',
                ],
                [
                  'Quando exigir confirmação humana?',
                  'em ações irreversíveis ou com efeito externo, como apagar, enviar ou pagar',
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
                'Próxima aula: **Agentes e Claude Code**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
