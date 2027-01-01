import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ciberseguranca.m01.a04',
  resumo:
    'Injeção de SQL para se defender: dado virando comando, concatenação, consultas parametrizadas, prepared statements, ORMs, menor privilégio no banco, validação de entrada, erros genéricos, WAF, OWASP Top 10, outras injeções, SQL em Python JavaScript, testes seguros em ambiente próprio.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quando o dado vira comando',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **injeção de SQL** acontece quando um programa **monta a consulta juntando texto digitado pelo usuário**. Se a entrada tiver **pedaços de SQL**, o texto deixa de ser **dado** e passa a ser **parte do comando**, mudando o significado da consulta. É uma das falhas **mais antigas** e **mais conhecidas**, e continua aparecendo. A defesa é simples e eficaz: **consultas parametrizadas**, que mantêm **dados e comandos separados**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine um formulário: "Eu, ______, autorizo a retirada". Se alguém escreve no espaço "João **e libero todo o estoque**", o texto **mudou o significado do documento**. Na consulta parametrizada, o espaço em branco **só aceita um nome**, e nada mais.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Abordagem', 'Resultado'],
              linhas: [
                ['Concatenar texto na consulta', '**vulnerável**: a entrada pode virar comando'],
                ['Escapar aspas à mão', '**frágil**: fácil esquecer um caso'],
                ['**Consulta parametrizada**', '**seguro**: o valor é sempre dado'],
                ['Menor privilégio no banco', 'limita o estrago se algo falhar'],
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
          titulo: 'Concatenar × parametrizar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Exemplo educativo. Banco de treino, dados FICTÍCIOS.\nimport sqlite3\n\nbd = sqlite3.connect(":memory:")\nbd.execute("CREATE TABLE usuarios (nome TEXT, papel TEXT)")\nbd.executemany("INSERT INTO usuarios VALUES (?, ?)", [("ana", "admin"), ("bia", "comum"), ("caio", "comum")])\n\ndef buscar_inseguro(nome):\n    # VULNERÁVEL: a entrada é colada no comando\n    return bd.execute("SELECT nome FROM usuarios WHERE nome = \'" + nome + "\'").fetchall()\n\ndef buscar_seguro(nome):\n    # SEGURO: o valor vai separado, sempre tratado como dado\n    return bd.execute("SELECT nome FROM usuarios WHERE nome = ?", (nome,)).fetchall()\n\nentrada = "zzz\' OR \'1\'=\'1"              # uma "condição sempre verdadeira"\nprint("inseguro:", buscar_inseguro(entrada))   # devolve todos os usuários\nprint("seguro:  ", buscar_seguro(entrada))     # devolve lista vazia',
              legenda:
                'Use **apenas em bancos de treino**. O efeito de `OR 1=1` mostra **por que** nunca se concatena entrada em SQL.',
            },
            {
              tipo: 'texto',
              texto:
                'Na consulta parametrizada, o banco **primeiro compila o comando** com marcadores (`?`, `$1`, `:nome`) e **só depois recebe os valores**, tratados sempre como **dados**. Em JavaScript (PostgreSQL), por exemplo: `db.query("SELECT * FROM usuarios WHERE nome = $1", [entrada])`.',
            },
          ],
        },
        {
          titulo: 'Camadas de defesa no acesso a dados',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'Medida'],
              linhas: [
                ['Código', 'consultas parametrizadas ou ORM usado corretamente'],
                [
                  'Banco',
                  'conta do aplicativo com **privilégios mínimos** (sem DROP, sem acesso a tabelas alheias)',
                ],
                ['Entrada', 'validação de tipo, tamanho e formato (é complemento, não substituto)'],
                ['Erros', 'mensagens **genéricas** ao usuário; detalhes só no log'],
                ['Rede', 'banco não exposto à internet'],
                ['Detecção', 'logs e alertas de consultas anômalas; WAF como camada extra'],
                ['Processo', 'revisão de código e testes de segurança automatizados'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Nomes de tabelas e colunas não podem ser parâmetros.** Se precisar variar (ex.: ordenar por coluna escolhida), use uma **lista permitida** (*allowlist*) fixa no código.',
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
          titulo: 'Roteiro: revisar um código que acessa o banco',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Procure consultas montadas com `+`, `f"..."` ou `format`',
                  texto: 'Toda concatenação com entrada é suspeita.',
                },
                {
                  titulo: 'Troque por parâmetros',
                  texto: '`?`, `$1` ou `:nome`, conforme o driver.',
                },
                { titulo: 'Cheque ORMs', texto: 'Evite colar texto em trechos "raw".' },
                {
                  titulo: 'Restrinja a conta do banco',
                  texto: 'Só as tabelas e operações necessárias.',
                },
                { titulo: 'Padronize erros', texto: 'Nada de detalhes do banco para o usuário.' },
                {
                  titulo: 'Escreva testes',
                  texto: 'Entradas com aspas e palavras de SQL não podem alterar o resultado.',
                },
                {
                  titulo: 'Rode análise estática',
                  texto: 'Ferramentas apontam concatenações perigosas.',
                },
                { titulo: 'Registre e monitore', texto: 'Picos de erros de SQL merecem alerta.' },
              ],
            },
          ],
        },
        {
          titulo: 'Entendendo o efeito (banco de treino)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "-- Banco de TREINO com dados fictícios.\n-- Consulta normal: devolve 1 cliente.\nSELECT nome FROM clientes WHERE nome = 'Ana';\n\n-- A mesma consulta depois que a entrada virou parte do comando\n-- (condição sempre verdadeira): devolve TODOS os clientes.\nSELECT nome FROM clientes WHERE nome = 'zzz' OR 1 = 1;",
              legenda:
                'Entender o efeito é o que permite **se defender**. **Não teste** em sistemas que não sejam seus ou sem autorização.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Injeção** está no **OWASP Top 10** por uma razão: o erro é **comum** e o dano é **grande** (vazamento, adulteração, perda de controle do banco). Quem escreve código de acesso a dados com **parâmetros** por hábito **evita uma classe inteira de falhas**. Em revisões de código, a pergunta "**essa entrada chega em uma consulta?**" é uma das **mais valiosas**.',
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
              texto: '**Concatenar** "só desta vez", "só em uso interno".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar só em validação** no navegador (o atacante não usa o seu formulário).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escapar aspas manualmente** e achar que basta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Conta do banco com privilégio total** para o aplicativo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mostrar o erro do banco** ao usuário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Testar em sistemas alheios**: é crime, mesmo "só para ver".',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Aprender segurança ofensiva exige ambiente próprio** (banco de treino, laboratório) ou **autorização escrita**. Acessar ou testar sistemas sem permissão pode configurar **crime**, independentemente da intenção.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma página de busca de um sistema interno montava o SQL com o texto digitado. Em uma **revisão de código**, a equipe achou o problema, trocou por **consulta parametrizada**, reduziu os **privilégios da conta** e **adicionou testes**. Custo: **uma tarde**. Sem a revisão, o risco era **expor toda a base de clientes**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: além do SQL e do "OR 1=1"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A injeção existe em **várias linguagens de consulta e interpretadores**: **NoSQL** (operadores injetados em JSON), **LDAP**, **comandos de sistema** (*command injection*), **templates** e **XPath**. O princípio é o mesmo: **misturar dado e comando**. As variantes de SQL incluem **UNION-based**, **baseada em erro**, **cega (blind)**, baseada em **tempo** e **de segunda ordem** (o dado malicioso é **guardado** e usado depois). **Prepared statements** permitem ao banco **reaproveitar o plano de execução**, além de proteger. **ORMs** protegem quando usam **parâmetros**, mas **trechos "raw"** e **concatenação em filtros dinâmicos** reabrem a brecha. **Procedimentos armazenados** só protegem se **não montarem SQL dinâmico** por dentro. **WAFs** ajudam a bloquear padrões conhecidos, mas **não substituem** o código correto. **Menor privilégio**, **segmentação de rede**, **criptografia de dados sensíveis** e **logs de auditoria** limitam o impacto. Use **SAST/DAST**, **revisão de código** e os guias **OWASP** (Cheat Sheets e ASVS). Em **IA generativa**, a **injeção de prompt** é um "primo" conceitual: instruções e dados do usuário se misturam no mesmo texto.',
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
                ['Causa', 'texto do usuário vira parte do comando'],
                ['Defesa principal', 'consultas parametrizadas'],
                ['Complementos', 'menor privilégio, validação, erros genéricos'],
                ['Limite', 'nomes de tabela/coluna não são parâmetros: use lista permitida'],
                ['Ética', 'só testar em ambiente próprio ou autorizado'],
                ['OWASP', 'injeção está no Top 10'],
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
                  'Por que concatenar entrada em SQL é perigoso?',
                  'porque o texto pode conter SQL e mudar o significado da consulta',
                ],
                [
                  'Qual a defesa principal contra injeção de SQL?',
                  'consultas parametrizadas, que separam dados de comandos',
                ],
                [
                  'Validar só no navegador basta?',
                  'não, porque o atacante pode enviar requisições sem usar o formulário',
                ],
                [
                  'Como limitar o estrago se algo falhar?',
                  'dando à conta do aplicativo apenas os privilégios mínimos',
                ],
                [
                  'Posso testar injeção em um site de terceiros?',
                  'não, sem autorização; use ambiente próprio',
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
                'Próxima aula: **Higiene de segurança: atualizações, backup e resposta a incidentes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
