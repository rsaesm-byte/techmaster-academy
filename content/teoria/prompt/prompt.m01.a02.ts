import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m01.a02',
  resumo:
    'Anatomia de um prompt: papel, tarefa, contexto, formato, restrições, verbo de ação, modelo de prompt, reaproveitamento, quando omitir partes, ordem das partes',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Cinco peças que se encaixam',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um prompt completo costuma ter até **cinco partes**. Nem todo pedido precisa de todas, mas conhecer cada uma permite **montar** e **diagnosticar** prompts: quando a resposta vem ruim, quase sempre falta uma das peças.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'O que define', 'Exemplo'],
              linhas: [
                ['Papel', 'quem o modelo deve ser', '"Você é um professor de redes"'],
                ['Tarefa', 'o que fazer, com um verbo claro', '"Explique o que é DNS"'],
                ['Contexto', 'o que ele precisa saber', '"O aluno é iniciante"'],
                ['Formato', 'como entregar', '"4 linhas, com uma analogia"'],
                ['Restrições', 'o que evitar ou respeitar', '"Sem siglas não explicadas"'],
              ],
              legenda:
                '**Tarefa** e **contexto** quase sempre fazem falta; as outras refinam o resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como pedir um serviço ao **eletricista**: quem é (papel), o que precisa ser feito (tarefa), onde e em que condições (contexto), como quer receber o orçamento (formato) e o que não pode acontecer (restrições).',
            },
          ],
        },
        {
          titulo: 'Funciona em qualquer assistente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A estrutura não depende de produto. O mesmo prompt organizado funciona, com pequenas variações de resultado, em **Claude**, **ChatGPT** e outros assistentes. O que muda é o **estilo** das respostas, não a necessidade de informar bem as cinco partes.',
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
          titulo: 'Cada parte em detalhe',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Dica', 'Armadilha'],
              linhas: [
                [
                  'Papel',
                  'escolha um papel que ajude a calibrar o nível e o vocabulário',
                  'papéis enfeitados que não mudam nada',
                ],
                [
                  'Tarefa',
                  'comece com verbo: resuma, compare, corrija, liste, classifique',
                  'pedir várias tarefas diferentes em uma só frase',
                ],
                [
                  'Contexto',
                  'inclua público, objetivo e o material a ser usado',
                  'deixar o material de fora e esperar que o modelo "saiba"',
                ],
                ['Formato', 'tamanho, estrutura, tom, idioma', 'pedir "bem completo" sem medida'],
                [
                  'Restrições',
                  'diga o que evitar e limites claros',
                  'regras contraditórias entre si',
                ],
              ],
              legenda: 'Revise o prompt parte por parte, como um **checklist**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Papel: você é um professor de redes.\nTarefa: explique o que é DNS.\nContexto: o aluno é iniciante.\nFormato: 4 linhas, com uma analogia.\nRestrição: sem siglas não explicadas.',
              legenda:
                'Rótulos como "Papel:" e "Tarefa:" deixam o prompt **fácil de ler e de ajustar**.',
            },
          ],
        },
        {
          titulo: 'Ordem e organização',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma ordem que funciona bem: **papel**, **tarefa**, **contexto e material**, **formato** e **restrições**. Se há um texto longo para analisar, costuma ser melhor colocar o **material** em um bloco separado e repetir a **tarefa** logo depois, para ela não se perder. Títulos e marcadores simples ajudam o modelo a distinguir o que é instrução e o que é dado.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Guarde seus melhores prompts como **modelos** com lacunas ("[público]", "[tamanho]"). Assim você reaproveita a estrutura em várias situações.',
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
          titulo: 'Montando um prompt com as cinco partes',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina a tarefa', texto: 'Um verbo e um objeto: "resuma este e-mail".' },
                { titulo: 'Escolha o papel', texto: 'Quem responderia melhor a essa tarefa?' },
                {
                  titulo: 'Acrescente o contexto',
                  texto: 'Público, objetivo, situação e o material.',
                },
                { titulo: 'Especifique o formato', texto: 'Tamanho, estrutura e tom.' },
                {
                  titulo: 'Liste as restrições',
                  texto: 'O que evitar, o que não inventar, o limite de tamanho.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Papel: você é um assistente de comunicação de uma equipe de TI.\nTarefa: reescreva a mensagem abaixo para um colaborador de outra área.\nContexto: a pessoa não é técnica e está com o sistema fora do ar.\nFormato: até 5 linhas, tom cordial, com o próximo passo no final.\nRestrições: não use termos técnicos nem culpe o colaborador.\n\nMensagem: "O servidor de autenticação está com latência, aguarde."',
              legenda:
                'O mesmo conteúdo, com as cinco partes, produz uma mensagem muito mais **útil e apropriada** ao público.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escolha uma tarefa sua e escreva o prompt com **as cinco partes**.',
                'Identifique **qual parte falta** em "Escreva um texto sobre segurança".',
                'Transforme um prompt que você já usou em um **modelo com lacunas**.',
                'Escreva **duas restrições** úteis para um resumo de reunião.',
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
                '**Papel decorativo** ("você é o melhor gênio do mundo"): não acrescenta informação e pode até distorcer o tom.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tarefas misturadas**: pedir resumo, tradução e crítica na mesma frase, sem ordem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Restrições contraditórias**: "seja breve, mas inclua todos os detalhes".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Material misturado com instruções**: o modelo pode tratar parte do texto como ordem.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Prompts longos demais, cheios de regras, podem **confundir**. Comece simples e acrescente partes **só quando a resposta mostrar que faltam**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o papel ajuda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao receber um papel, o modelo tende a adotar o **vocabulário, o nível de detalhe e o estilo** associados a ele, porque esses padrões estão presentes nos textos com os quais aprendeu. "Professor de redes para iniciantes" puxa explicações didáticas; "auditor de segurança" puxa uma linguagem mais cautelosa e técnica. O efeito é **de estilo e foco**, não de conhecimento novo: dizer que ele é especialista **não o torna** mais correto nos fatos.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Quais as partes de um prompt?** Papel, tarefa, contexto, formato e restrições.',
                '**Qual é a mais importante?** Tarefa e contexto quase sempre.',
                '**Papel aumenta a precisão dos fatos?** Não, ajusta estilo e foco.',
                '**Como reaproveitar prompts?** Guardando modelos com lacunas.',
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
                'Equipes que usam assistentes com frequência costumam manter uma **biblioteca de prompts**: modelos prontos para resumir reuniões, revisar textos, preparar respostas a clientes ou explicar erros. Cada modelo documenta o **objetivo**, as **lacunas** a preencher e **exemplos de boa saída**. Isso padroniza a qualidade, reduz o retrabalho e facilita o treinamento de novas pessoas.',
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
                ['Papel', 'quem o modelo deve ser'],
                ['Tarefa', 'o que fazer, com um verbo claro'],
                ['Contexto', 'o que ele precisa saber'],
                ['Formato', 'como entregar'],
                ['Restrições', 'o que evitar ou respeitar'],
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
                ['Quais partes quase sempre faltam?', 'tarefa e contexto'],
                ['Papel melhora os fatos?', 'não, ajusta o estilo'],
                [
                  'Como organizar um prompt longo?',
                  'blocos com rótulos e tarefa repetida depois do material',
                ],
                ['Como reaproveitar?', 'modelos com lacunas'],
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
                'Próxima aula: **Clareza e especificidade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
