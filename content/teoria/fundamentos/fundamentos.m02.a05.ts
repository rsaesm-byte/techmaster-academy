import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m02.a05',
  resumo:
    'Por que uma senha longa vence uma senha "complicada", como o computador guarda senhas sem saber quais são, e quais hábitos realmente protegem suas contas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Senha é a chave da sua vida digital',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'E-mail, banco, trabalho e redes sociais dependem de senhas. A maioria dos invasores não "adivinha com genialidade": ela tenta listas de senhas comuns, reaproveita senhas vazadas de outros sites ou engana a pessoa (phishing). Entender como isso funciona mostra onde está a proteção de verdade.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A segurança de uma senha vem de quantas tentativas um atacante precisaria fazer. Cada caractere a mais multiplica esse número; por isso, **tamanho vence complexidade**.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Entropia', texto: 'Medida, em bits, da imprevisibilidade de uma senha.' },
                {
                  termo: 'Hash',
                  texto: 'Impressão digital da senha; o sistema guarda o hash, não a senha.',
                },
                {
                  termo: 'Salt',
                  texto:
                    'Texto aleatório misturado antes do hash para que senhas iguais gerem hashes diferentes.',
                },
                { termo: 'MFA / 2FA', texto: 'Segundo fator (app, chave física) além da senha.' },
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
          titulo: 'Quanto vale cada caractere: entropia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Se uma senha é escolhida ao acaso entre N símbolos possíveis e tem L caracteres, o número de combinações é N elevado a L. Em bits de entropia: **L × log2(N)**. Cada bit a mais dobra o esforço do atacante.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Senha (aleatória)', 'Alfabeto', 'Combinações', 'Entropia aproximada'],
              linhas: [
                ['8 letras minúsculas', '26', 'cerca de 2,1 × 10^11', '37,6 bits'],
                ['8 caracteres de todo o teclado', '94', 'cerca de 6,1 × 10^15', '52,4 bits'],
                ['16 letras minúsculas', '26', 'cerca de 4,4 × 10^22', '75,2 bits'],
                [
                  '4 palavras sorteadas de uma lista de 7.776',
                  '7.776',
                  'cerca de 3,7 × 10^15',
                  '51,7 bits',
                ],
                [
                  '6 palavras sorteadas da mesma lista',
                  '7.776',
                  'cerca de 2,2 × 10^23',
                  '77,5 bits',
                ],
              ],
              legenda:
                'Valores para escolhas realmente aleatórias; senhas "inventadas por humanos" são bem mais previsíveis.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma **frase-senha** de palavras sorteadas é fácil de lembrar e muito forte. Já "Senha@2024!" parece complexa, mas segue um padrão que os atacantes testam logo no início.',
            },
          ],
        },
        {
          titulo: 'Como os sistemas guardam senhas',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Cadastro',
                  texto:
                    'Você escolhe a senha. O sistema cria um salt aleatório e calcula hash(salt + senha).',
                },
                {
                  titulo: 'Armazenamento',
                  texto: 'Guarda só o salt e o hash. A senha em si nunca é guardada.',
                },
                {
                  titulo: 'Login',
                  texto:
                    'Você digita a senha; o sistema refaz o cálculo com o mesmo salt e compara os hashes.',
                },
                {
                  titulo: 'Vazamento',
                  texto:
                    'Se o banco vazar, o atacante tem hashes, não senhas. Hashes lentos e com salt tornam o ataque caro.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Se um site consegue **enviar a sua senha por e-mail** ("lembrete de senha"), ele a guarda de forma recuperável. Isso é um sinal ruim de segurança.',
            },
          ],
        },
        {
          titulo: 'Como as senhas são atacadas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ataque', 'Como funciona', 'Defesa'],
              linhas: [
                [
                  'Força bruta',
                  'tenta todas as combinações',
                  'senhas longas, limite de tentativas',
                ],
                [
                  'Dicionário',
                  'testa palavras e variações comuns',
                  'evitar palavras e padrões previsíveis',
                ],
                [
                  'Credential stuffing',
                  'usa pares e-mail/senha vazados em outros sites',
                  'senha única por serviço, MFA',
                ],
                [
                  'Phishing',
                  'engana a pessoa para entregar a senha',
                  'atenção a links, MFA resistente a phishing',
                ],
                [
                  'Keylogger / malware',
                  'captura o que você digita',
                  'antivírus, atualizações, não instalar fontes duvidosas',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Autenticação de dois fatores: o que muda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um segundo fator combina **algo que você sabe** (senha) com **algo que você tem** (celular, chave física) ou **algo que você é** (biometria). Mesmo que a senha vaze, o atacante ainda precisa do segundo item.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de segundo fator', 'Força', 'Observação'],
              linhas: [
                [
                  'SMS',
                  'básica',
                  'melhor que nada, mas pode ser desviado (troca de chip, interceptação)',
                ],
                [
                  'App autenticador (códigos de 30 segundos)',
                  'boa',
                  'não depende da operadora; faça backup dos códigos de recuperação',
                ],
                [
                  'Chave física (padrão FIDO2) ou passkey',
                  'muito boa',
                  'resiste a phishing, pois só funciona no site verdadeiro',
                ],
              ],
              legenda: 'Prefira, nesta ordem: chave física ou passkey, app autenticador, SMS.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Guarde os **códigos de recuperação** em local seguro e separado do celular. Perder o aparelho sem eles é uma das principais causas de contas perdidas para sempre.',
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
          titulo: 'Montando uma rotina segura',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Use um gerenciador de senhas',
                  texto:
                    'Ele cria senhas longas e únicas e as preenche por você; você só decora uma senha-mestra forte (uma frase).',
                },
                { titulo: 'Uma senha por serviço', texto: 'Se um site vaza, só aquele é afetado.' },
                {
                  titulo: 'Ative o segundo fator',
                  texto: 'Prefira app autenticador ou chave física ao SMS, quando possível.',
                },
                {
                  titulo: 'Priorize o e-mail',
                  texto:
                    'Quem controla seu e-mail redefine todas as outras senhas: proteja-o primeiro.',
                },
                {
                  titulo: 'Verifique vazamentos',
                  texto:
                    'Serviços de verificação mostram se seu e-mail apareceu em vazamentos conhecidos; se sim, troque a senha daquele serviço.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Calculando a entropia no código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function entropiaBits(tamanho, alfabeto) {\n  return Math.round(tamanho * Math.log2(alfabeto) * 10) / 10;\n}\nconsole.log(entropiaBits(8, 26));   // 37.6\nconsole.log(entropiaBits(8, 94));   // 52.4\nconsole.log(entropiaBits(16, 26));  // 75.2',
              legenda: 'Dobrar o tamanho dobra a entropia; ampliar o alfabeto ajuda bem menos.',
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
          titulo: 'Mitos e hábitos que enfraquecem',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**"Troco um número no fim e pronto."** Variações previsíveis (senha1, senha2) estão nas listas dos atacantes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Reusar a mesma senha em vários sites.** É o motivo número um de contas invadidas em cadeia.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Guardar senhas em planilha ou bloco de notas sem proteção.** Um gerenciador criptografado é bem mais seguro.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Nunca compartilhe códigos de verificação com ninguém, nem com quem diz ser do banco ou do suporte. Códigos legítimos não são pedidos por telefone ou mensagem.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira **tamanho**: 14 caracteres ou mais, ou uma frase-senha de 5 a 6 palavras sorteadas.',
                'Troque a senha quando houver suspeita de vazamento, não por calendário fixo.',
                'Em sistemas que você desenvolve: use hash lento com salt (como bcrypt, scrypt ou Argon2), limite tentativas e ofereça MFA.',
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
                ['Entropia', 'L × log2(N) bits'],
                ['Tamanho vs complexidade', 'tamanho vence'],
                ['Hash + salt', 'o sistema não guarda a senha'],
                ['Credential stuffing', 'reuso é o maior risco'],
                ['MFA', 'segundo fator derruba a maioria dos ataques'],
                ['Gerenciador', 'senhas longas, únicas e sem decorar'],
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
                ['Qual a entropia de 10 caracteres de um alfabeto de 64?', '10 × 6 = 60 bits'],
                ['Por que o salt existe?', 'senhas iguais geram hashes diferentes'],
                ['O que é phishing?', 'enganar a pessoa para entregar a senha'],
                ['Frase-senha ou "P@ssw0rd!"?', 'frase-senha, mais longa e imprevisível'],
                ['Qual conta proteger primeiro?', 'o e-mail principal'],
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
                'Faça os exercícios e o laboratório de senhas.',
                'Próximo módulo: **unidades de dados e hierarquia de memória**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
