import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'integrador.m01.a03',
  resumo:
    'Construir em pequenos passos: marcos, versão sempre funcionando, commits pequenos, mensagens claras, testes junto do código, progresso ponderado, ramos, demonstração frequente, dívida técnica',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Marcos pequenos, projeto sempre funcionando',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Construir bem é avançar por uma sequência de **marcos pequenos**, cada um deixando o projeto **funcionando**. Em vez de passar semanas sem rodar nada, você cresce o sistema aos poucos, vendo o resultado a cada passo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Marco', 'Entrega', 'Como saber que terminou'],
              linhas: [
                [
                  '1. Estrutura mínima',
                  '"olá, mundo" do seu sistema rodando',
                  'abre no navegador sem erro',
                ],
                [
                  '2. Primeira história de ponta a ponta',
                  'tela, lógica e dados',
                  'o critério de aceite passa',
                ],
                ['3. Mais histórias, uma por vez', 'funcionalidades do MVP', 'testes passam'],
                [
                  '4. Ajustes e polimento',
                  'mensagens, estilo, documentação',
                  'revisão da lista de verificação',
                ],
              ],
              legenda: 'Cada marco termina com o projeto **rodando** e com um **commit**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como **construir uma casa por cômodos prontos**: mesmo sem terminar tudo, você já tem onde morar no primeiro. O oposto é levantar todas as paredes sem nenhum cômodo utilizável.',
            },
          ],
        },
        {
          titulo: 'Git no dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Use **Git** com **commits pequenos** e **mensagens claras** ("Adiciona baixa de estoque com validação"). O histórico conta a sua evolução, permite voltar a versões anteriores e é visto por quem avalia seu portfólio.',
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
          titulo: 'Progresso ponderado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Contar apenas "3 de 10 tarefas prontas" pode enganar, pois tarefas têm tamanhos diferentes. O **progresso ponderado** dá **pesos** conforme o esforço: um marco grande vale mais do que um pequeno.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const marcos = [\n  { nome: "Estrutura", peso: 1, pronto: true },\n  { nome: "Cadastrar produto", peso: 3, pronto: true },\n  { nome: "Dar baixa", peso: 3, pronto: false },\n  { nome: "Aviso de estoque baixo", peso: 2, pronto: false },\n  { nome: "Documentacao", peso: 1, pronto: false },\n];\nconst total = marcos.reduce((s, m) => s + m.peso, 0);\nconst feito = marcos.filter((m) => m.pronto).reduce((s, m) => s + m.peso, 0);\nconsole.log("Progresso: " + Math.round((feito / total) * 100) + "%");',
              legenda:
                'Com pesos, 4 de 10 pontos prontos resultam em **40%**, um retrato mais fiel que "2 de 5".',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Benefício'],
              linhas: [
                ['Commits pequenos', 'fácil de entender e reverter'],
                ['Testes junto do código', 'erros aparecem cedo'],
                ['Demonstração frequente', 'feedback rápido'],
                ['Quadro de tarefas (kanban)', 'visão do que falta'],
                ['Ramos para experimentos', 'a versão principal fica estável'],
              ],
              legenda: 'Escolha poucas práticas e **use sempre**.',
            },
          ],
        },
        {
          titulo: 'Ritmo e dívida técnica',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Trabalhar em **blocos curtos e regulares** (por exemplo, 5 horas por semana) é melhor do que maratonas raras. Atalhos feitos por pressa criam **dívida técnica**: código confuso que cobra juros depois. Reserve tempo para **limpar** e **refatorar** ao final de cada marco.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Mostre o projeto a alguém **ao fim de cada marco**. Um olhar externo descobre problemas que você não percebe.',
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
          titulo: 'Ciclo de cada marco',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Escolha uma história', texto: 'A de maior prioridade no MVP.' },
                { titulo: 'Escreva um teste do critério de aceite', texto: 'Mesmo simples.' },
                { titulo: 'Faça o teste passar', texto: 'Implemente o mínimo necessário.' },
                {
                  titulo: 'Faça commit com mensagem clara',
                  texto: 'Descreva o que mudou e por quê.',
                },
                {
                  titulo: 'Atualize o progresso e mostre',
                  texto: 'Quadro, percentual e demonstração.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Boas mensagens de commit (exemplos)\n- Adiciona cadastro de produto com validação de nome\n- Corrige cálculo de estoque após baixa maior que o saldo\n- Atualiza README com passos para rodar\n\nMás mensagens\n- ajustes\n- mudanças\n- teste2',
              legenda: 'Mensagens claras formam um **diário técnico** do projeto.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Divida seu projeto em **cinco marcos** com pesos.',
                'Escreva **três mensagens de commit** claras para mudanças imaginárias.',
                'Calcule o **progresso ponderado** de um projeto com 7 pontos prontos em 12.',
                'Liste **duas dívidas técnicas** que você evitaria.',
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
              texto: '**Passar semanas sem rodar o projeto**: os erros se acumulam.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Commits gigantes** com mudanças misturadas.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Deixar os testes para o final**.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Perfeccionismo**: polir demais uma parte e nunca terminar as demais.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Nunca envie **senhas, tokens ou dados reais** para o repositório. Mesmo removidos depois, ficam no histórico.',
            },
          ],
        },
        {
          titulo: 'Por dentro: integração contínua em pequena escala',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Profissionais usam **integração contínua**: a cada envio ao repositório, um serviço executa os testes e a construção do projeto, avisando quando algo quebra. Você pode aplicar uma versão simples em projetos pessoais, com um arquivo de automação que roda os testes a cada commit. Isso reforça o hábito de manter o projeto **sempre funcionando**, dá confiança para mudar o código e mostra, no portfólio, um indicador visível de qualidade, como um selo de testes passando.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Como organizou a construção?** Marcos pequenos, com versão sempre funcionando.',
                '**Como acompanhou o progresso?** Percentual ponderado por esforço.',
                '**Por que commits pequenos?** Histórico claro e fácil de reverter.',
                '**O que é dívida técnica?** Atalhos que custam mais tarde.',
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
                'Equipes trabalham em ciclos curtos, com entregas frequentes e revisão contínua. Quem aprende cedo a quebrar trabalho em partes pequenas, registrar mudanças e demonstrar resultados se adapta rápido a qualquer equipe. No portfólio, um histórico de commits bem escrito e um quadro de tarefas mostram **disciplina**, uma qualidade que recrutadores valorizam tanto quanto o código. Vale ainda combinar consigo mesmo uma **definição de pronto** para cada marco: código revisado, testes passando, documentação atualizada e demonstração feita. Assim, o progresso deixa de depender de sensação e passa a ser verificável, o que reduz o risco de deixar partes pela metade.',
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
                ['Marcos', 'pequenos, com projeto sempre rodando'],
                ['Commit', 'pequeno, com mensagem clara'],
                ['Progresso ponderado', 'soma dos pesos prontos ÷ total'],
                ['Testes', 'junto do código'],
                ['Segredos', 'nunca no repositório'],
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
                ['Progresso com 4 de 10 pontos?', '40%'],
                ['O que é dívida técnica?', 'atalhos que custam depois'],
                ['Quando mostrar o projeto?', 'ao fim de cada marco'],
                ['Segredo commitado por engano?', 'continua no histórico'],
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
                'Próxima aula: **Qualidade, segurança e LGPD antes de entregar**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
