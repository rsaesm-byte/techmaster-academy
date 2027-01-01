import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m03.a02',
  resumo:
    'Contexto longo, RAG e respostas fundamentadas: janela de contexto, trechos recuperados, citar a fonte, responder só com o material, admitir que não sabe, perdido no meio, chunking, conflitos entre fontes',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Responder com base em documentos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O modelo não conhece os documentos internos da sua organização e pode não lembrar fatos recentes. A solução comum é **fornecer o material no próprio prompt**: colar o trecho relevante e pedir que a resposta use **somente** aquele conteúdo. Quando um sistema busca automaticamente os trechos certos em uma base de documentos e os coloca no prompt, chamamos isso de **RAG** (geração aumentada por recuperação).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **prova com consulta**: o aluno responde olhando o material permitido e indicando de onde tirou cada informação.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sem material', 'Com material no prompt'],
              linhas: [
                ['responde de memória, pode inventar', 'responde a partir do texto fornecido'],
                ['sem fonte', 'pode citar o trecho usado'],
                ['informação possivelmente desatualizada', 'usa a versão enviada'],
              ],
              legenda: 'Fornecer o material **reduz invenção**, mas não a elimina.',
            },
          ],
        },
        {
          titulo: 'Janela de contexto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O modelo só "vê" uma quantidade limitada de texto por vez, a **janela de contexto**, medida em tokens. Tudo o que entra (instruções, material, histórico e resposta) compete por esse espaço. Por isso é importante **escolher bem os trechos**.',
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
          titulo: 'Prompt fundamentado',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Responda à pergunta usando SOMENTE o material entre as tags.\nCite o trecho usado entre aspas.\nSe a resposta não estiver no material, diga: "Não encontrei no material."\n\n<material>\nPolítica (fictícia): reembolsos são aceitos em até 7 dias após a compra,\nmediante apresentação do comprovante.\n</material>\n\nPergunta: Qual o prazo para pedir reembolso?',
              legenda:
                'O prompt define **fonte permitida**, **citação** e o que fazer quando **não há resposta**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Efeito'],
              linhas: [
                ['"Use somente o material"', 'reduz respostas de memória'],
                ['Pedir citação do trecho', 'permite conferir'],
                ['Permitir "não sei"', 'evita invenção'],
                ['Trechos curtos e relevantes', 'economiza contexto e melhora o foco'],
                ['Indicar a data/versão do documento', 'evita usar regra antiga'],
              ],
              legenda: 'Combine as técnicas: **fonte, citação e saída honesta**.',
            },
          ],
        },
        {
          titulo: 'Problemas comuns com contexto longo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em textos muito longos, o modelo pode dar menos atenção ao **meio** do material (efeito de "perdido no meio"). Também pode misturar informações parecidas de documentos diferentes ou ignorar **conflitos** entre versões. Boas práticas: enviar só o **necessário**, colocar o material **organizado em tags** por documento, e pedir que o modelo **aponte conflitos** em vez de escolher um lado em silêncio.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Em RAG, a qualidade da resposta depende muito da **qualidade da busca**. Se o trecho certo não chega ao prompt, nenhum prompt conserta.',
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
          titulo: 'Montando uma consulta fundamentada',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Selecione os trechos', texto: 'Só o que é relevante para a pergunta.' },
                { titulo: 'Delimite o material', texto: 'Tags por documento, com título e data.' },
                {
                  titulo: 'Defina regras',
                  texto: 'Usar só o material, citar, admitir que não sabe.',
                },
                { titulo: 'Faça a pergunta', texto: 'Clara e específica.' },
                {
                  titulo: 'Confira as citações',
                  texto: 'Verifique se o trecho citado realmente diz isso.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '<doc titulo="Manual A (2025)">Suporte das 8h às 18h.</doc>\n<doc titulo="Manual B (2026)">Suporte das 7h às 19h.</doc>\n\nPergunta: Qual o horário do suporte?\nRegra: se os documentos divergirem, mostre as duas versões e indique a mais recente.',
              legenda: 'Pedir para **apontar divergências** evita escolhas silenciosas.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva um prompt que **só use o material** e admita quando não há resposta.',
                'Crie **dois trechos conflitantes** e peça ao modelo para apontar o conflito.',
                'Explique por que **citar o trecho** facilita a conferência.',
                'Liste **três riscos** de enviar documentos longos demais.',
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
                '**Supor que o material elimina alucinação**: o modelo ainda pode interpretar mal ou extrapolar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Enviar documentos enormes** sem necessidade: custo alto e atenção dispersa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Não revisar a busca**: trechos errados geram respostas bem escritas e erradas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar na citação sem conferir**: verifique se o trecho existe e apoia a resposta.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Documentos internos podem ter **informações sensíveis**. Envie a serviços externos apenas o que a política permite.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como funciona o RAG',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um sistema RAG, os documentos são divididos em **trechos** (*chunks*) e transformados em vetores numéricos (*embeddings*) que representam o significado. Quando chega uma pergunta, ela também vira um vetor, e o sistema busca os trechos **mais próximos**. Esses trechos entram no prompt junto com a pergunta e as regras. O modelo gera a resposta usando esse material. Problemas típicos: trechos **grandes demais** (misturam assuntos), **pequenos demais** (perdem contexto), busca que traz conteúdo parecido mas irrelevante, e documentos desatualizados no índice.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é RAG?** Buscar trechos relevantes e colocá-los no prompt para fundamentar a resposta.',
                '**Por que permitir "não sei"?** Evita invenção.',
                '**O que é janela de contexto?** O limite de tokens que o modelo considera de uma vez.',
                '**RAG elimina erros?** Não, reduz.',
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
                'Assistentes internos para políticas, manuais e procedimentos usam essa abordagem. Para que sejam confiáveis, monte **perguntas de teste** com respostas conhecidas, confira se os trechos certos foram recuperados e acompanhe casos em que o assistente disse "não encontrei". Esses casos mostram **lacunas na documentação** e oportunidades de melhoria. Mantenha os documentos atualizados e indique data e versão em cada trecho. Vale ainda criar um **painel simples** com o número de perguntas, a proporção de respostas com citação, os casos sem resposta e as avaliações de quem usa. Esses números mostram se o assistente está realmente ajudando e onde a base de documentos precisa de reforço, sem depender de impressões isoladas.',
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
                ['RAG', 'buscar trechos e fundamentar a resposta'],
                ['Regras', 'usar só o material, citar, admitir que não sabe'],
                ['Janela de contexto', 'limite de tokens por vez'],
                ['Conflitos', 'pedir que sejam apontados'],
                ['Busca', 'qualidade dela limita a resposta'],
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
                ['RAG zera alucinações?', 'não'],
                ['Por que citar o trecho?', 'permite conferir'],
                ['Material longo demais?', 'custo e atenção dispersa'],
                ['O que revelam respostas "não encontrei"?', 'lacunas na documentação'],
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
                'Próxima aula: **Ferramentas e agentes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
