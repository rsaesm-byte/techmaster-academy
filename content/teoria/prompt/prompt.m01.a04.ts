import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m01.a04',
  resumo:
    'Exemplos no prompt: zero-shot, one-shot, few-shot, padrão, formato, tom, classificação, exemplos variados e corretos, rótulos, consistência, exemplos de borda, cópia indevida',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Mostrar em vez de descrever',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Às vezes é mais fácil **mostrar** o que você quer do que descrever. É o que fazem os **exemplos** no prompt: pares de **entrada e saída** que revelam o padrão esperado. O modelo percebe o **formato**, o **critério** e o **tom** e continua no mesmo estilo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'O que é', 'Quando usar'],
              linhas: [
                ['Zero-shot', 'só a instrução, sem exemplos', 'tarefas comuns e simples'],
                ['One-shot', 'um exemplo', 'formato específico'],
                [
                  'Few-shot',
                  'alguns exemplos (em geral 2 a 5)',
                  'classificações, padrões e tons particulares',
                ],
              ],
              legenda:
                'Comece por **zero-shot**; acrescente exemplos quando a resposta não vier no padrão.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Ensinar a um estagiário: em vez de uma lista de regras, você mostra **duas ou três fichas já preenchidas** e diz "faça igual". O exemplo é um molde.',
            },
          ],
        },
        {
          titulo: 'Um exemplo clássico',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Crítica: "Adorei!"  -> positivo\nCrítica: "Péssimo."  -> negativo\nCrítica: "Chegou rápido."  ->',
              legenda:
                'O modelo completa o último item seguindo o **padrão dos anteriores**, inclusive o formato curto da resposta.',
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
          titulo: 'Bons exemplos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'Por quê', 'Exemplo'],
              linhas: [
                ['Variados', 'cobrem diferentes casos', 'um exemplo de cada categoria'],
                ['Corretos', 'o modelo imita também os erros', 'conferir cada rótulo'],
                ['Consistentes no formato', 'o formato é copiado', 'sempre "texto -> rótulo"'],
                [
                  'Representativos',
                  'parecidos com os casos reais',
                  'usar mensagens reais (fictícias) do seu contexto',
                ],
                ['Poucos e bons', 'exemplos demais gastam espaço', '2 a 5 costuma bastar'],
              ],
              legenda: 'O modelo **copia** o que vê: cuidado com o que você mostra.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Classifique o chamado como: rede, acesso ou hardware.\n\nChamado: "Não consigo entrar no sistema" -> acesso\nChamado: "O monitor não liga" -> hardware\nChamado: "O Wi-Fi caiu na sala 3" ->',
              legenda:
                'Três categorias, dois exemplos e a pergunta final: o modelo conclui **rede**.',
            },
          ],
        },
        {
          titulo: 'Exemplos de borda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Se há casos **ambíguos** ou que costumam gerar erro, inclua **um exemplo de borda** mostrando como decidir. Por exemplo, "A impressora não conecta no Wi-Fi -> rede" ensina que o problema de conexão tem prioridade sobre o equipamento. Exemplos de borda comunicam **regras de decisão** que seriam longas de descrever.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Se todos os exemplos têm o **mesmo rótulo** ou o mesmo tamanho, o modelo pode concluir que "a resposta é sempre essa". **Varie** para evitar viés.',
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
          titulo: 'Criando um prompt few-shot',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina a tarefa',
                  texto: 'Classificar, reescrever, extrair, padronizar.',
                },
                {
                  titulo: 'Escolha os exemplos',
                  texto: 'Variados, corretos e parecidos com os casos reais.',
                },
                { titulo: 'Mantenha o formato', texto: 'Mesma estrutura em todos os exemplos.' },
                { titulo: 'Deixe o último em aberto', texto: 'A entrada nova, sem a resposta.' },
                {
                  titulo: 'Teste com casos novos',
                  texto: 'Inclua alguns difíceis e ajuste os exemplos.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Reescreva a frase em tom cordial.\n\nFrase: "Preencha o formulário."\nCordial: "Poderia preencher o formulário, por favor?"\n\nFrase: "Não envie anexos grandes."\nCordial: "Se possível, evite enviar anexos muito grandes."\n\nFrase: "Responda até amanhã."\nCordial:',
              legenda: 'Os dois exemplos mostram **o tom e o nível de formalidade** esperados.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Crie um prompt **few-shot** com 3 exemplos para classificar e-mails em "urgente", "normal" ou "informativo".',
                'Reescreva um pedido **zero-shot** que não deu certo, acrescentando **dois exemplos**.',
                'Invente um **exemplo de borda** para um classificador de chamados.',
                'Explique por que exemplos errados **prejudicam** o resultado.',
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
              texto: '**Exemplos com erros**: o modelo reproduz o erro com confiança.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Exemplos todos iguais**: o modelo conclui que a resposta é sempre a mesma.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Formato inconsistente** entre exemplos: a resposta vem misturada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Exemplos reais com dados sensíveis**: use dados fictícios ou anonimizados.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'O modelo pode **copiar trechos** do exemplo na resposta (nomes, números). Revise para garantir que nada dos exemplos vazou para o resultado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: aprendizado no contexto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os exemplos não "treinam" o modelo no sentido de alterar seus parâmetros: o efeito vale **só para aquela conversa**. É o chamado **aprendizado em contexto** (*in-context learning*): o modelo usa o padrão dos exemplos como parte do texto que precisa continuar. Por isso a **ordem** e a **seleção** dos exemplos importam: o último exemplo costuma ter influência forte, e a inclusão de um caso raro pode alterar o comportamento em casos parecidos.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é few-shot?** Incluir alguns exemplos de entrada e saída no prompt.',
                '**Quando usar?** Para formato, tom e classificações.',
                '**Os exemplos treinam o modelo?** Não permanentemente, valem só no contexto.',
                '**Que cuidado ter?** Exemplos corretos, variados e consistentes.',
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
                'Em equipes, bons conjuntos de exemplos viram **ativos reutilizáveis**: uma lista de 5 a 10 exemplos validados para classificar chamados, extrair campos de e-mails ou padronizar respostas. Eles devem ser **versionados**, revisados e **testados** quando o modelo ou a tarefa mudam. Também servem como **casos de teste** para comparar versões de um prompt.  Vale ainda registrar **por que** cada exemplo foi escolhido (qual caso ele cobre), para que outra pessoa da equipe consiga manter o conjunto sem quebrar o comportamento. Quando surgir um erro novo em produção, transforme-o em mais um exemplo de borda e execute novamente todos os casos de teste antes de publicar a mudança.',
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
                ['Zero-shot', 'sem exemplos'],
                ['One-shot', 'um exemplo'],
                ['Few-shot', '2 a 5 exemplos'],
                ['Bons exemplos', 'corretos, variados, consistentes'],
                ['Exemplo de borda', 'mostra a regra nos casos ambíguos'],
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
                ['Exemplos alteram o modelo para sempre?', 'não, só na conversa'],
                ['Quantos exemplos usar?', 'em geral 2 a 5'],
                ['O que acontece com exemplos errados?', 'o modelo os imita'],
                ['Por que variar os exemplos?', 'evitar viés de uma resposta só'],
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
                'Próxima aula: **Controlando o formato da resposta**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
