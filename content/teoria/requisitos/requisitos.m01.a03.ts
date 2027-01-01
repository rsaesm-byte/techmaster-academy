import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'requisitos.m01.a03',
  resumo:
    'Escrevendo bons requisitos: claro, verificável, atômico, consistente, rastreável, palavras vagas, ambiguidade, modelo O sistema deve, critérios de aceite, Dado Quando Então, identificadores, SRS',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Características de um bom requisito',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um requisito é lido por muita gente: quem programa, quem testa, quem aprova e quem usa. Se ele permitir **duas interpretações**, alguém entregará a errada. Bons requisitos são **claros**, **verificáveis**, **atômicos**, **consistentes** e **rastreáveis**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Requisito é como uma **receita**: "200 g de farinha, 30 minutos a 180 graus" dá o mesmo prato para todos; "tempero a gosto" não.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'Pergunta de revisão', 'Exemplo de problema'],
              linhas: [
                ['Claro', 'só uma interpretação possível?', '"ser amigável"'],
                ['Verificável', 'dá para testar?', '"rápido"'],
                ['Atômico', 'uma ideia só?', '"cadastrar e enviar e-mail"'],
                [
                  'Consistente',
                  'contradiz outro requisito?',
                  'prazo de 2 s e de 5 s para a mesma tela',
                ],
                ['Rastreável', 'tem identificador e origem?', 'requisito sem código nem dono'],
              ],
              legenda: 'Use a tabela como **lista de revisão** de cada requisito.',
            },
          ],
        },
        {
          titulo: 'Palavras que pedem cuidado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Algumas palavras quase sempre indicam **ambiguidade**: *rápido, fácil, amigável, adequado, flexível, moderno, etc., alguns, vários, normalmente, se possível*. Substitua por **números**, **condições** e **listas fechadas**.',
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
          titulo: 'Modelo de escrita e critérios de aceite',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um modelo simples: **"O sistema deve [ação] [objeto] [condição ou medida]."** O **critério de aceite** complementa, dizendo quando o requisito está atendido. O formato **Dado / Quando / Então** descreve um cenário de teste em linguagem do negócio.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Antes:  O sistema deve gerar relatórios rapidamente.   (FICTÍCIO)\nDepois: RNF05 O sistema deve gerar o relatório mensal\n        de vendas em até 5 segundos para até 10 mil registros.\nAceite: Dado um mês com 10 mil vendas,\n        Quando o usuário pede o relatório,\n        Então ele é exibido em até 5 segundos.',
              legenda:
                'A versão "depois" dá ao testador **dados**, **ação** e **resultado esperado**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Vago', 'Verificável'],
              linhas: [
                ['Deve ser seguro', 'Deve bloquear a conta após 5 senhas erradas seguidas'],
                ['Deve ser fácil', 'Um usuário novo deve abrir um chamado em até 3 cliques'],
                [
                  'Deve aceitar vários formatos',
                  'Deve aceitar arquivos PDF, PNG e JPG de até 5 MB',
                ],
              ],
              legenda: 'Toda troca responde a **quanto, quando, para quem**.',
            },
          ],
        },
        {
          titulo: 'Detectando ambiguidade com código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const vagas = ["rapido", "facil", "amigavel", "adequado", "flexivel", "etc"];\nfunction temAmbiguidade(texto) {\n  const t = texto.toLowerCase();\n  return vagas.some((p) => t.includes(p));\n}\nconsole.log(temAmbiguidade("O sistema deve ser rapido"));\nconsole.log(temAmbiguidade("O sistema deve responder em ate 2 segundos"));',
              legenda:
                'Um detector assim **não substitui a revisão humana**, mas aponta onde olhar primeiro.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Leia cada requisito em voz alta perguntando: "como eu **testaria** isso?". Se não sabe, ele precisa melhorar.',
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
          titulo: 'Reescrevendo um requisito',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Ache a palavra vaga', texto: 'Sublinhe o que não dá para medir.' },
                { titulo: 'Pergunte quanto e quando', texto: 'Números, volumes, prazos, perfis.' },
                { titulo: 'Troque por medida', texto: 'Ou por uma lista fechada de opções.' },
                { titulo: 'Separe ideias', texto: 'Um requisito para cada função.' },
                { titulo: 'Escreva o critério de aceite', texto: 'Dado, Quando, Então.' },
              ],
            },
            {
              tipo: 'lista',
              itens: [
                'Dê um **identificador** único (RF12, RNF03).',
                'Registre **origem** e **prioridade**.',
                'Mantenha um **glossário** com o significado dos termos do negócio.',
              ],
            },
          ],
        },
        {
          titulo: 'Exercício para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Reescreva "o sistema deve ser seguro e fácil" em **quatro requisitos verificáveis**.',
                'Separe "o sistema deve cadastrar produtos e enviar alertas de estoque" em dois.',
                'Escreva o critério de aceite (Dado, Quando, Então) para "o usuário pode recuperar a senha".',
                'Procure ambiguidade em um texto de edital ou contrato e reescreva uma frase.',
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
              texto: '**Escrever como desejo**: "seria bom que...". Use "deve" para o obrigatório.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar requisito com solução técnica** ("usar tabela X do banco") sem necessidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Requisitos gigantes** com vários parágrafos e condições.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Medidas sem contexto**: "5 segundos" para quantos dados, em que ambiente?',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Números **inventados** geram falsa precisão: valide os valores com quem usa e com quem opera o sistema.',
            },
          ],
        },
        {
          titulo: 'Por dentro: tipos de ambiguidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Existem ambiguidades **lexicais** (uma palavra com vários sentidos, como "banco"), **sintáticas** (frase que se lê de dois jeitos, como "clientes e fornecedores ativos"), **de referência** (um "ele" sem dono) e **de escopo** (o que a palavra "todos" inclui). Um **glossário** e **frases curtas** reduzem a maioria delas. Em projetos formais, a **especificação de requisitos de software (SRS)** reúne tudo em um documento revisado e versionado; em projetos ágeis, histórias e critérios de aceite cumprem papel parecido.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que torna um requisito bom?** Ser claro, verificável, atômico, consistente e rastreável.',
                '**O que é um critério de aceite?** A condição que diz quando está pronto.',
                '**Como você trataria um requisito vago?** Perguntaria quanto, quando e para quem, e reescreveria com medida.',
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
                'Uma boa prática é fazer **revisão em pares**: outra pessoa lê os requisitos e tenta **imaginar o teste** de cada um. Quando ela não consegue, o requisito precisa de ajuste. Também ajuda manter um **catálogo de padrões**, como modelos prontos para requisitos de desempenho, segurança e disponibilidade, de forma que novos projetos não comecem do zero. Com o tempo, a equipe passa a escrever requisitos melhores já na primeira versão.',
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
                ['Bom requisito', 'claro, verificável, atômico, consistente, rastreável'],
                ['Modelo', 'O sistema deve [ação] [objeto] [medida]'],
                ['Aceite', 'Dado, Quando, Então'],
                ['Evitar', 'palavras vagas e listas abertas'],
                ['Glossário', 'significado único dos termos'],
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
                ['Qual o problema de "rápido"?', 'não é mensurável'],
                ['Quantas ideias por requisito?', 'uma'],
                ['Para que serve o critério de aceite?', 'definir quando está pronto'],
                ['Como melhorar um requisito vago?', 'trocar por número e condição'],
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
                'Próxima aula: **Histórias de usuário e casos de uso**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
