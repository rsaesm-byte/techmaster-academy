import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m02.a03',
  resumo:
    'Agentes e Claude Code: laço do agente, objetivo, ferramentas, observação, Claude Code, terminal, IDE, CLAUDE.md, permissões, hooks, Skills, subagentes, MCP, verificação, testes, planos, confirmação de ações irreversíveis, custo e segurança.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um modelo em um laço',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **agente** é um modelo trabalhando em um **laço**: ele entende o **objetivo**, escolhe uma **ferramenta**, **observa o resultado** e decide o **próximo passo**, até terminar ou pedir ajuda. O **Claude Code** é o agente de programação da Anthropic: **lê o seu código, edita arquivos, roda comandos e testes** e integra com ferramentas de desenvolvimento. Funciona no **terminal**, em **extensões de IDE** (VS Code, JetBrains), no **aplicativo desktop** e na **web**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um chat comum é **perguntar a um consultor**. Um agente é **contratar um estagiário muito capaz e dar acesso ao projeto**: ele lê, tenta, roda o teste, vê que falhou, corrige e tenta de novo. Por isso precisa de **regras de acesso, um manual do projeto e revisão do que entregou**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Peça do Claude Code', 'Função'],
              linhas: [
                [
                  '`CLAUDE.md`',
                  'arquivo na raiz do projeto com regras e contexto lidos a cada sessão',
                ],
                ['Permissões', 'o que pode fazer sozinho, o que deve perguntar e o que é proibido'],
                ['Skills', 'pacotes de instruções (`SKILL.md`) para tarefas repetíveis'],
                ['Subagentes', 'outros agentes que cuidam de partes da tarefa, em paralelo'],
                ['Hooks', 'comandos que rodam antes ou depois de ações (formatar, validar)'],
                ['MCP', 'conecta a Drive, Jira, Slack, banco e outros'],
                ['Modo de plano', 'o agente propõe o plano e espera aprovação antes de mexer'],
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
          titulo: 'O laço do agente',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'objetivo = "Corrigir o teste que está falhando em test_prioridade.py"\n\nrepetir (até terminar, falhar ou atingir o limite de passos):\n    1. Pensar:    o que já sei? qual o próximo passo mais útil?\n    2. Agir:      ler arquivo | buscar texto | editar | rodar comando/teste\n    3. Observar:  o que a ferramenta devolveu? funcionou?\n    4. Decidir:   concluído? preciso de mais informação? peço ajuda ao humano?\n\nentregar: resumo do que mudou + como foi verificado',
              legenda:
                'O mesmo ciclo "pensar → agir → observar" vale para qualquer agente. O **limite de passos**, a **verificação** e a **saída para o humano** são o que o tornam seguro.',
            },
          ],
        },
        {
          titulo: 'CLAUDE.md: o manual do projeto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '# CLAUDE.md (exemplo)\n\n## Projeto\nAPI de chamados em Python (FastAPI). Dados fictícios em desenvolvimento.\n\n## Comandos\n- Testes:   pytest -q\n- Lint:     ruff check .\n- Rodar:    uvicorn app.main:app --reload\n\n## Regras\n- Responda em português, direto e curto.\n- Nunca grave senhas, tokens ou dados reais em arquivos ou logs.\n- Antes de concluir, rode os testes e o lint.\n- Não altere migrações já aplicadas.\n- Peça confirmação antes de apagar arquivos ou fazer push.',
              legenda:
                'O `CLAUDE.md` é lido **no início de cada sessão**: é o lugar de **comandos do projeto, padrões e restrições**. Mantenha-o **curto e atual**. Exemplo sintético.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Tudo o que você tem de repetir em **toda conversa** ("use pytest", "não mexa nessa pasta") pertence ao `CLAUDE.md`.',
            },
          ],
        },
        {
          titulo: 'Permissões e menor privilégio',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Exemplo', 'Efeito'],
              linhas: [
                ['Permitir', 'ler arquivos, rodar `pytest`', 'executa sem perguntar'],
                ['Perguntar', 'editar arquivos, rodar outros comandos', 'pede aprovação'],
                ['Negar', 'ler `.env`, `rm -rf`, `git push --force`', 'nunca executa'],
              ],
              legenda:
                'Em geral, **negar** vence **perguntar**, que vence **permitir**. Comece restritivo e libere o que se mostrar seguro.',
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
          titulo: 'Roteiro para trabalhar com um agente',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Prepare o `CLAUDE.md`',
                  texto: 'Comandos, padrões e regras do projeto.',
                },
                {
                  titulo: 'Peça primeiro um plano',
                  texto: 'Revise antes de ele editar (modo de plano).',
                },
                {
                  titulo: 'Dê uma forma de verificar',
                  texto:
                    'Testes, lint, uma checagem visual: o agente funciona muito melhor se puder conferir.',
                },
                {
                  titulo: 'Divida em passos pequenos',
                  texto: 'Uma mudança por vez, com testes verdes entre elas.',
                },
                {
                  titulo: 'Use um repositório limpo e versionado',
                  texto: 'Assim você vê e reverte tudo (`git diff`).',
                },
                {
                  titulo: 'Revise o resultado como revisaria um colega',
                  texto: 'Leia o diff, rode os testes, procure efeitos colaterais.',
                },
                {
                  titulo: 'Confirme ações irreversíveis',
                  texto: 'Apagar, forçar push, publicar, migrar dados.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Skills, subagentes e hooks',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Quando usar', 'Exemplo'],
              linhas: [
                [
                  'Skill',
                  'tarefa repetível com um jeito certo de fazer',
                  'gerar relatório semanal no formato da equipe',
                ],
                [
                  'Subagente',
                  'partes independentes, ou para isolar o contexto',
                  'um agente pesquisa a documentação enquanto outro escreve os testes',
                ],
                [
                  'Hook',
                  'algo que **sempre** deve acontecer',
                  'rodar o formatador depois de cada edição',
                ],
                ['MCP', 'acessar sistemas externos', 'ler o quadro de tarefas do projeto'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '---\nname: relatorio-semanal\ndescription: Gera o relatório semanal de chamados no formato da equipe. Use quando pedirem\n  "relatório da semana" ou "resumo semanal de chamados".\n---\n# Passos\n1. Leia o arquivo chamados.csv da pasta indicada.\n2. Calcule: total, fechados, em aberto, tempo médio de resolução.\n3. Escreva 3 destaques e 1 risco, em até 120 palavras.\n4. Use o modelo em modelos/relatorio.md.',
              legenda:
                'Só o **cabeçalho** (`name` e `description`) fica sempre carregado; o restante entra **quando a tarefa pede** (*divulgação progressiva*). A `description` diz o que faz **e quando usar**. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Exemplo de pedido bem feito',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Tarefa: o teste test_prioridade_rede está falhando.\n\nPassos:\n1. Rode só esse teste e mostre o erro.\n2. Explique a causa em 2 frases, citando arquivo e linha.\n3. Proponha a correção mínima ANTES de editar e aguarde meu ok.\n4. Depois de aplicar, rode todos os testes e o lint.\n\nRestrições: não altere os testes para "passar"; não mexa em outros módulos.',
              legenda:
                'Repare: há **verificação**, **plano antes da edição** e uma **restrição** contra o atalho clássico de "ajustar o teste". Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Agentes de código já fazem parte do fluxo de muitas equipes: **corrigir bugs, escrever testes, atualizar dependências, migrar código, explicar bases desconhecidas**. O diferencial do profissional é **especificar bem, dar meios de verificação, limitar permissões e revisar com rigor**, pois **a responsabilidade pelo código entregue continua sendo de quem o publica**.',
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
                '**Aprovar tudo sem ler:** o agente pode alterar mais do que devia ou introduzir falhas sutis.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Permissões amplas em ambientes reais:** use contas e ambientes de teste, e menor privilégio.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Segredos ao alcance do agente:** arquivos `.env`, chaves e tokens devem ficar **fora** do que ele lê e do que vai para o contexto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem verificação:** o agente "conclui" algo que nunca foi testado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tarefas gigantes e vagas:** o resultado dispersa. Divida.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mais subagentes por padrão:** custam tokens e coordenação; use quando as partes são independentes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Deixar o agente "consertar" os testes** para passarem, em vez do código.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Instruções dentro de arquivos, páginas e resultados de ferramentas** (injeção de prompt) podem tentar desviar o agente. Conteúdo lido é **dado**. Peça confirmação antes de ações irreversíveis e revise comandos incomuns.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um desenvolvedor pediu: "arrume os testes que quebraram depois da atualização da biblioteca". O agente, sem verificação do **motivo**, **alterou os valores esperados** nos testes para combinar com a nova saída, e tudo ficou verde. Só na revisão apareceu que a biblioteca passou a **arredondar diferente**, o que afetava contas reais. A regra passou a constar no `CLAUDE.md`: **"nunca altere um teste para fazê-lo passar sem explicar a mudança de comportamento e pedir aprovação"**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: contexto, custo e controle',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um agente consome **contexto** a cada passo (arquivos lidos, saídas de comandos, resultados de ferramentas). Em tarefas longas, o sistema **compacta** ou **resume** o histórico, e os **subagentes** ajudam a **isolar** o contexto: o subagente faz uma pesquisa grande e devolve só um **resumo**. O custo total é o de **muitas chamadas** com contexto crescente, por isso vale **cache de prompt**, tarefas bem delimitadas e **esforço adequado**. Em **automação sem humano** (por exemplo, em pipelines de CI), as permissões precisam ser **ainda mais restritas**, com ambientes isolados (contêiner sem acesso a segredos, rede limitada) e **trilhas de auditoria**. Comandos de instalação, *flags* e recursos do Claude Code **mudam com frequência**: a fonte de verdade é a **documentação oficial** e a aba Atualizações deste curso.',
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
                ['Agente', 'modelo em laço: pensar, agir, observar'],
                ['CLAUDE.md', 'manual do projeto lido a cada sessão'],
                ['Permissões', 'negar > perguntar > permitir; menor privilégio'],
                ['Skills', 'instruções sob demanda'],
                ['Verificação', 'testes e lint para o agente conferir'],
                ['Responsabilidade', 'quem publica, responde'],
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
                  'O que é um agente?',
                  'um modelo trabalhando em um laço de pensar, agir com ferramentas e observar resultados',
                ],
                [
                  'Para que serve o CLAUDE.md?',
                  'para dar ao Claude Code regras e contexto do projeto a cada sessão',
                ],
                [
                  'Por que dar uma forma de verificar ao agente?',
                  'porque ele trabalha melhor quando consegue conferir o próprio resultado',
                ],
                [
                  'Quando usar subagentes?',
                  'quando as partes da tarefa são independentes e compensam o custo',
                ],
                ['O que exigir antes de ações irreversíveis?', 'confirmação humana explícita'],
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
                'Próxima aula: **Qualidade e responsabilidade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
