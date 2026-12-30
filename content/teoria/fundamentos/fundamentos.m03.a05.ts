import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m03.a05',
  resumo:
    'Como esconder informação de quem não deveria vê-la: chave simétrica, chave pública, hash, assinatura digital e o que acontece por trás do cadeado HTTPS.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Os quatro objetivos da criptografia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Criptografia** é a ciência de proteger informação usando matemática. Ela serve para quatro objetivos, que não são a mesma coisa:',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Objetivo', 'Pergunta que responde', 'Ferramenta típica'],
              linhas: [
                [
                  'Confidencialidade',
                  'só quem deve consegue ler?',
                  'criptografia simétrica e assimétrica',
                ],
                ['Integridade', 'alguém alterou o conteúdo?', 'funções de hash'],
                ['Autenticidade', 'quem realmente enviou?', 'assinatura digital, certificados'],
                ['Não repúdio', 'o autor pode negar que enviou?', 'assinatura digital'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**Princípio de Kerckhoffs:** um sistema deve ser seguro mesmo que o inimigo conheça o algoritmo; o segredo está **apenas na chave**. Por isso se usam algoritmos públicos e muito estudados, e nunca "criptografias caseiras".',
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
          titulo: 'Criptografia simétrica: uma chave só',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quem cifra e quem decifra usam a **mesma chave**. É rápida e ideal para grandes volumes de dados (discos, arquivos, tráfego). O desafio é combinar a chave com segurança: como entregá-la sem que alguém a veja?',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Um cadeado com uma chave só: todos os que precisam abrir precisam de uma cópia. O padrão atual é o **AES**, com chaves de 128 ou 256 bits.',
            },
          ],
        },
        {
          titulo: 'Criptografia assimétrica: um par de chaves',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada pessoa tem um **par**: uma **chave pública** (que pode ser divulgada) e uma **chave privada** (guardada em segredo). O que uma cifra, só a outra decifra.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Uso', 'Quem usa qual chave', 'Resultado'],
              linhas: [
                [
                  'Enviar segredo',
                  'cifra com a **pública** do destinatário; ele decifra com a sua **privada**',
                  'só o destinatário lê',
                ],
                [
                  'Assinar',
                  'assina com a sua **privada**; qualquer um verifica com a sua **pública**',
                  'prova a autoria e a integridade',
                ],
              ],
              legenda:
                'É mais lenta que a simétrica; por isso, na prática, usa-se para trocar a chave simétrica e o resto segue com AES.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Analogia: a chave pública é uma **caixa de correio** (qualquer um deposita cartas); a privada é a **chave da caixa** (só o dono retira).',
            },
          ],
        },
        {
          titulo: 'Hash: a impressão digital',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma função de hash transforma qualquer dado em uma sequência de tamanho fixo (por exemplo, 256 bits com SHA-256). Ela é **de mão única** (não dá para voltar) e qualquer mudança mínima no dado muda totalmente o resultado.',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'echo -n "aula" | sha256sum\necho -n "Aula" | sha256sum   # uma letra diferente: hash completamente diferente',
              legenda:
                'Hashes servem para verificar integridade de downloads e para guardar senhas.',
            },
          ],
        },
        {
          titulo: 'Assinatura digital e certificados',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Assinar',
                  texto:
                    'O autor calcula o hash do documento e o cifra com a sua chave privada. Isso é a assinatura.',
                },
                {
                  titulo: 'Verificar',
                  texto:
                    'O receptor decifra a assinatura com a chave pública do autor e recalcula o hash do documento recebido.',
                },
                {
                  titulo: 'Comparar',
                  texto:
                    'Se os dois hashes forem iguais, o documento é íntegro e veio do dono daquela chave.',
                },
                {
                  titulo: 'Confiar na chave',
                  texto:
                    'Um **certificado**, emitido por uma autoridade certificadora, atesta que aquela chave pública pertence a determinado site ou pessoa.',
                },
              ],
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
          titulo: 'O que acontece no HTTPS (visão simplificada)',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Saudação', texto: 'O navegador diz ao site quais algoritmos suporta.' },
                {
                  titulo: 'Certificado',
                  texto:
                    'O site envia o certificado com a sua chave pública; o navegador confere se a autoridade é confiável e se o nome bate com o domínio.',
                },
                {
                  titulo: 'Troca de chave',
                  texto:
                    'Navegador e site combinam uma chave de sessão simétrica por um procedimento seguro (troca de chaves).',
                },
                {
                  titulo: 'Conversa protegida',
                  texto: 'Todo o tráfego passa a ser cifrado com AES usando a chave de sessão.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Guardando senhas do jeito certo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// Ideia (conceitual): nunca guardar a senha, só o hash lento com salt\n// Em produção, use bibliotecas consagradas (bcrypt, scrypt, Argon2)\nconst registro = {\n  usuario: "ana",\n  salt: "valor-aleatorio-unico",\n  hash: "resultado-de-uma-funcao-lenta(salt + senha)"\n};',
              legenda:
                'Na verificação, recalcula-se o hash da senha digitada e compara-se com o guardado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Hash comum e rápido (como SHA-256 puro) **não** é adequado para senhas: o atacante testa bilhões por segundo. Use funções feitas para isso, deliberadamente lentas.',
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
          titulo: 'Mitos e perigos',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Inventar o próprio algoritmo.** Criptografia caseira quase sempre é quebrada. Use bibliotecas padrão e bem auditadas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir codificação com criptografia.** Base64 apenas muda a representação; qualquer pessoa reverte. Não protege nada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Guardar a chave junto com os dados.** Chave no mesmo lugar do dado cifrado equivale a deixar a chave no cadeado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perder a chave privada.** Sem ela, dados cifrados podem ser irrecuperáveis. Faça cópia segura da chave.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'O elo mais fraco costuma ser a pessoa ou a implementação, e não a matemática: senhas fracas, chaves vazadas em repositórios públicos e phishing são as causas reais da maioria dos incidentes.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Cifre dados em trânsito (HTTPS/TLS) e em repouso (disco e backups).',
                'Nunca coloque chaves, senhas ou tokens no código-fonte ou em repositórios.',
                'Troque (rotacione) chaves periodicamente e depois de suspeita de vazamento.',
              ],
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
                ['Simétrica (AES)', 'uma chave; rápida; difícil combinar a chave'],
                [
                  'Assimétrica (RSA, curvas elípticas)',
                  'par público/privado; resolve a troca de chaves',
                ],
                ['Hash (SHA-256)', 'impressão digital; mão única; integridade'],
                ['Assinatura', 'hash cifrado com a privada; prova autoria'],
                ['Certificado', 'liga uma chave pública a um dono'],
                ['HTTPS', 'assimétrica para combinar, simétrica para conversar'],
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
                ['Para enviar um segredo a Ana, uso qual chave?', 'a pública da Ana'],
                ['Quem verifica uma assinatura usa qual chave?', 'a pública do autor'],
                ['Base64 é criptografia?', 'não, é só codificação'],
                ['O que muda se eu alterar uma letra do arquivo?', 'o hash muda por completo'],
                ['Por que não usar SHA-256 puro para senhas?', 'é rápido demais para o atacante'],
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
                'Faça os exercícios e o laboratório de criptografia.',
                'Último módulo de Fundamentos: **virtualização, contêineres, nuvem, Git e bancos de dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
