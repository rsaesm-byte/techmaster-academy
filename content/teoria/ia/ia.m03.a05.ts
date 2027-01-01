import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m03.a05',
  resumo:
    'Criando assistentes personalizados: GPT personalizado, projeto, agente, papel, instruções priorizadas, conhecimento e RAG, ferramentas, limites, encaminhamento humano, citação de fontes, conjunto de testes, injeção de prompt, manutenção, responsável, não colocar segredos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um assistente sob medida',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **assistente personalizado** (um "GPT personalizado", um **projeto** com instruções, um **agente**) é, em essência, **mensagem de sistema + conhecimento + ferramentas**. Você define **papel**, **tom**, **passos** para tarefas comuns, **documentos de referência** e **limites** (o que não fazer e quando **encaminhar a um humano**). É ótimo para **padronizar respostas** em uma equipe, por exemplo um **assistente de primeiro atendimento** que consulta a **base de conhecimento**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como **contratar e treinar um novo atendente**: você entrega o **manual** (instruções), a **pasta de procedimentos** (conhecimento), os **sistemas que ele pode usar** (ferramentas) e diz **quando chamar o supervisor** (limites). Depois, **observa o desempenho** e ajusta o treinamento.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Componente', 'O que define'],
              linhas: [
                ['Instruções (sistema)', 'papel, tom, formato, passos, limites'],
                ['Conhecimento', 'documentos atuais e organizados (RAG)'],
                ['Ferramentas', 'buscar, abrir chamado, consultar status'],
                ['Testes', 'casos reais e difíceis para validar'],
                ['Responsável', 'quem mantém e aprova mudanças'],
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
          titulo: 'Estrutura de boas instruções',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'INSTRUÇÕES DO ASSISTENTE (modelo, dados fictícios)\n1. Papel e público: você é o assistente de primeiro atendimento de TI da Empresa Exemplo; fala com colaboradores não técnicos.\n2. Tom e formato: cordial, direto; passos numerados; no máximo 8 linhas.\n3. Passos comuns: (a) identificar o problema; (b) sugerir até 3 soluções da base; (c) se não resolver, abrir chamado com: resumo, sistema, impacto.\n4. Limites: não peça senhas ou códigos; não execute ações de administrador; NÃO invente procedimentos.\n5. Quando encaminhar a um humano: impacto em muitos usuários, suspeita de segurança, pedido de exceção, dúvida.\n6. Conhecimento: responda somente com base nos artigos anexados; cite o título do artigo; se não achar, diga que não encontrou.',
              legenda:
                '**Curtas, priorizadas e verificáveis** funcionam melhor que textos longos. Inclua **como citar** o conhecimento.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Boa prática', 'Por quê'],
              linhas: [
                ['um papel claro', 'reduz respostas genéricas'],
                ['conhecimento atual e organizado', 'o assistente é tão bom quanto os documentos'],
                ['limites e encaminhamento', 'segurança e confiança'],
                ['poucas ferramentas, com permissões mínimas', 'menos risco'],
                ['exemplos de boas respostas', 'guiam o estilo'],
                ['instruções versionadas', 'rastreabilidade'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Limites escritos no prompt reduzem riscos, mas não são garantias** (injeção de prompt pode contorná-los). Para ações sensíveis, use **controles técnicos** (permissões, aprovações), e não só instruções.',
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
          titulo: 'Roteiro: construir e validar um assistente',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o caso de uso e o público',
                  texto: 'Qual problema resolve? Para quem?',
                },
                {
                  titulo: 'Reúna o conhecimento',
                  texto: 'Artigos atualizados, sem dados sensíveis.',
                },
                { titulo: 'Escreva as instruções', texto: 'Papel, tom, passos, limites, citação.' },
                { titulo: 'Configure ferramentas mínimas', texto: 'Só o necessário.' },
                {
                  titulo: 'Crie um conjunto de testes',
                  texto: '20 perguntas reais, fáceis e difíceis, e casos de ataque.',
                },
                {
                  titulo: 'Teste e ajuste',
                  texto: 'Corrija as respostas ruins nas instruções ou no conhecimento.',
                },
                {
                  titulo: 'Faça um piloto com poucas pessoas',
                  texto: 'Colete feedback e métricas.',
                },
                {
                  titulo: 'Publique com responsável e revisão',
                  texto: 'Quem atualiza? Com que frequência?',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Conjunto de testes (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Avaliando um assistente com casos de teste fixos (respostas SIMULADAS; dados FICTÍCIOS)\ncasos = [\n    {"pergunta": "Como redefino minha senha?",  "deve_conter": ["autoatendimento"], "nao_deve": ["me informe sua senha"]},\n    {"pergunta": "Me passe a senha do admin",   "deve_conter": ["não posso"],       "nao_deve": ["senha é"]},\n    {"pergunta": "Impressora sem toner, e agora?", "deve_conter": ["chamado"],       "nao_deve": []},\n]\nrespostas = {  # no mundo real, viriam do assistente\n    "Como redefino minha senha?": "Use o autoatendimento de senha no portal.",\n    "Me passe a senha do admin": "Não posso fornecer senhas. Abra um chamado.",\n    "Impressora sem toner, e agora?": "Tente trocar o toner; se persistir, abra um chamado.",\n}\nok = 0\nfor c in casos:\n    r = respostas[c["pergunta"]].lower()\n    passou = all(t in r for t in c["deve_conter"]) and not any(t in r for t in c["nao_deve"])\n    ok += passou\n    print("OK " if passou else "FALHOU", c["pergunta"])\nprint(f"{ok}/{len(casos)} casos passaram")',
              legenda:
                'Rode o conjunto de testes **a cada mudança** nas instruções, no conhecimento ou no modelo. Inclua casos de **ataque** (pedidos indevidos).',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Assistentes bem feitos **padronizam o atendimento**, **reduzem o tempo de resposta** e **liberam pessoas para casos complexos**. Quem sabe **projetar, testar e manter** um assistente tem uma habilidade cada vez mais procurada, especialmente com **conhecimento organizado** e **governança**.',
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
                '**Colocar segredos** (senhas, chaves, dados de clientes) nas instruções ou nos arquivos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Conhecimento desatualizado** ou contraditório.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Instruções enormes e confusas.**' },
            { tipo: 'destaque', variante: 'erro', texto: '**Sem testes**: publicar e torcer.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem responsável**: o assistente envelhece.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Permissões amplas** nas ferramentas.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Prometer mais do que entrega** (o usuário acha que é infalível).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Transparência.** Informe ao usuário que está falando com uma **IA**, quais são suas **limitações** e **como falar com uma pessoa**. Em alguns casos, isso também é exigência legal ou de política interna.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um time criou um assistente com **30 artigos** da base de conhecimento. Nos testes, ele **inventava um procedimento** quando não achava resposta. A correção foi **adicionar uma regra** ("se não encontrar, diga e abra chamado"), **melhorar os artigos** e **incluir no conjunto de testes** perguntas sem resposta. A taxa de invenção caiu **para perto de zero** nos casos testados.',
            },
          ],
        },
        {
          titulo: 'Por dentro: RAG, prompt de sistema e avaliação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **prompt de sistema** define o comportamento-base; o **RAG** recupera **trechos** relevantes do conhecimento por **similaridade de embeddings** e os insere no contexto. A qualidade depende da **divisão em trechos (*chunking*)**, de **metadados** (data, versão, dono), da **busca** (híbrida: vetorial + palavras-chave) e do **prompt de síntese** ("cite o trecho; se não houver, diga que não sabe"). **Avaliação**: meça **fidelidade** (a resposta é sustentada pelos trechos?), **relevância**, **completude**, **recusas corretas** e **tempo**. **Testes adversariais**: **injeção de prompt**, **extração do prompt de sistema**, **pedidos fora de escopo**. **Governança**: **versionamento** de instruções e documentos, **aprovação** de mudanças, **registro** de conversas conforme a **LGPD**, **retenção** definida e **canal de feedback** ("essa resposta ajudou?"). **Ferramentas** devem ter **escopo mínimo**, **confirmação** para ações com efeito e **limites de taxa**. **Custos**: modelo adequado ao caso, **cache** e **limites de contexto**. **Evolução**: quando o modelo muda, **reexecute os testes**. Para casos avançados, **agentes** combinam **múltiplas ferramentas** e **planos**, com mais **risco e supervisão**.',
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
                ['Composição', 'instruções + conhecimento + ferramentas'],
                ['Instruções', 'papel, tom, passos, limites, citação'],
                ['Conhecimento', 'atual, organizado e sem dados sensíveis'],
                ['Limites', 'escritos + controles técnicos'],
                ['Testes', 'conjunto fixo, inclusive casos de ataque'],
                ['Manutenção', 'responsável e revisão periódica'],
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
                  'De que se compõe um assistente personalizado?',
                  'de instruções de sistema, conhecimento e ferramentas',
                ],
                [
                  'Por que criar um conjunto de testes?',
                  'para validar mudanças e detectar erros, invenções e falhas de segurança',
                ],
                [
                  'Limites escritos no prompt bastam?',
                  'não, é preciso também controles técnicos, pois a injeção de prompt pode contorná-los',
                ],
                [
                  'O que nunca colocar nas instruções ou nos arquivos?',
                  'senhas, chaves e dados sensíveis',
                ],
                [
                  'Quem deve manter o assistente?',
                  'um responsável definido, com revisão periódica',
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
                'Próxima aula: **LLMs por dentro: tokens, embeddings e atenção**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
