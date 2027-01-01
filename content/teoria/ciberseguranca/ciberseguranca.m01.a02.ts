import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ciberseguranca.m01.a02',
  resumo:
    'Senhas, hash, sal e MFA: hash de mão única, sal por usuário, bcrypt scrypt Argon2, SHA-256 rápido demais, dicionário e força bruta, tabelas arco-íris, credential stuffing, gerenciador de senhas, frases-senha, MFA por app, chave física FIDO2 passkeys, SMS, fadiga de MFA, recuperação de conta.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Guardar sem saber',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um sistema bem projetado **não sabe a sua senha**. Ele guarda apenas o **hash**: uma "impressão digital" calculada por uma **função de mão única**. No login, o servidor calcula o hash do que você digitou e **compara** com o guardado. Se o banco de dados vazar, o invasor leva **hashes**, e não as senhas. O **sal** (um valor aleatório **único por usuário**) impede que duas pessoas com a mesma senha tenham o mesmo hash. E o **MFA** (autenticação multifator) protege a conta **mesmo que a senha vaze**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O hash é como a **impressão digital**: serve para **conferir** quem é, mas não dá para **reconstruir a pessoa** a partir dela. O sal é um **carimbo diferente por usuário**. O MFA é uma **segunda fechadura**: quem tem a chave da primeira **ainda não entra**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Função', 'Lembre-se'],
              linhas: [
                ['Hash', 'guardar sem revelar', 'mão única: não se "descriptografa"'],
                ['Sal', 'individualizar o hash', 'único por usuário; não é segredo'],
                [
                  'Hash lento (bcrypt, scrypt, Argon2)',
                  'encarecer cada tentativa',
                  'o SHA-256 puro é rápido demais para senhas',
                ],
                ['MFA', 'exigir mais de um fator', 'algo que sabe + tem + é'],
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
          titulo: 'Como senhas são atacadas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ataque', 'Como funciona', 'Defesa'],
              linhas: [
                [
                  'Força bruta',
                  'testa todas as combinações',
                  'senhas longas, hash lento, bloqueio de tentativas',
                ],
                [
                  'Dicionário',
                  'testa senhas comuns e variações',
                  'evitar palavras e padrões previsíveis',
                ],
                ['Tabela arco-íris', 'hashes pré-calculados', 'sal único por usuário'],
                [
                  'Credential stuffing',
                  'usa senhas vazadas de outro site',
                  'senha única por site, MFA',
                ],
                [
                  'Phishing',
                  'engana a pessoa para entregar a senha',
                  'MFA resistente a phishing, atenção',
                ],
                [
                  'Keylogger/malware',
                  'captura o que se digita',
                  'sistema atualizado, antivírus, MFA',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Só para entender a ideia (dados FICTÍCIOS). NÃO use isto em produção:\n# em sistemas reais use bcrypt, scrypt ou Argon2 de uma biblioteca confiável.\nimport hashlib, os\n\ndef hash_didatico(senha: str, sal: bytes) -> str:\n    return hashlib.pbkdf2_hmac("sha256", senha.encode(), sal, 200_000).hex()\n\nsal_ana = os.urandom(16)\nsal_bia = os.urandom(16)\nprint(hash_didatico("cavalo-bateria-lua", sal_ana)[:16])\nprint(hash_didatico("cavalo-bateria-lua", sal_bia)[:16])   # mesma senha, hash diferente\n# Login: recalcula com o sal guardado e compara; a senha em si nunca é guardada.',
              legenda:
                'O **sal** faz a mesma senha gerar **hashes diferentes**, e as iterações tornam **cada tentativa cara** para o atacante.',
            },
          ],
        },
        {
          titulo: 'Senhas e MFA na prática',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Boa prática', 'Por quê'],
              linhas: [
                [
                  '**Tamanho vence complexidade**: "cavalo-bateria-grampo-lua" > "P@ssw0rd!"',
                  'o espaço de busca cresce com o tamanho',
                ],
                ['Uma senha **única** por site', 'um vazamento não abre as outras contas'],
                ['**Gerenciador de senhas**', 'gera e guarda sem depender da memória'],
                ['MFA por **app** ou **chave física** (FIDO2/passkey)', 'mais forte que SMS'],
                ['Nunca informar **códigos** por mensagem ou telefone', 'é o golpe mais comum'],
                ['Proteger a **recuperação de conta**', 'o e-mail de recuperação é a chave-mestra'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**SMS é melhor que nada, mas é o MFA mais fraco** (troca de chip, interceptação). Prefira **app autenticador** ou **chave física**. E desconfie de **pedidos repetidos de aprovação**: pode ser um ataque de **fadiga de MFA**.',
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
          titulo: 'Roteiro: blindar suas contas em uma tarde',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Instale um gerenciador de senhas',
                  texto: 'Crie uma senha-mestra longa (frase) e guarde uma cópia em local seguro.',
                },
                {
                  titulo: 'Comece pelas contas críticas',
                  texto: 'E-mail principal, banco, nuvem, redes sociais.',
                },
                {
                  titulo: 'Troque as senhas repetidas',
                  texto: 'O gerenciador aponta as reutilizadas e as vazadas.',
                },
                {
                  titulo: 'Ative o MFA',
                  texto: 'App autenticador ou chave física; guarde os códigos de recuperação.',
                },
                {
                  titulo: 'Revise a recuperação de conta',
                  texto: 'E-mail e telefone de recuperação atualizados e protegidos.',
                },
                {
                  titulo: 'Remova sessões e apps antigos',
                  texto: 'Desconecte dispositivos desconhecidos.',
                },
                { titulo: 'Teste o processo', texto: 'Entre com MFA em outro aparelho.' },
                {
                  titulo: 'Repita a revisão a cada semestre',
                  texto: 'Novos serviços, novos riscos.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Quantas combinações? (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Tamanho e espaço de busca (dados FICTÍCIOS e ilustrativos)\nalfabeto_8 = 62            # maiúsculas + minúsculas + dígitos\nprint("8 caracteres, 62 símbolos:", f"{alfabeto_8 ** 8:,}")\npalavras = 7776            # lista de palavras tipo "diceware"\nprint("4 palavras sorteadas:    ", f"{palavras ** 4:,}")\nprint("6 palavras sorteadas:    ", f"{palavras ** 6:,}")\n# Frases sorteadas são fáceis de lembrar e muito difíceis de adivinhar.',
              legenda:
                'Crescer **o tamanho** aumenta o espaço de busca **exponencialmente**. Mas só vale se a escolha for **aleatória**, não uma frase famosa.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quem desenvolve sistemas precisa **nunca guardar senha em texto**, usar **bcrypt/Argon2**, limitar tentativas e oferecer **MFA**. Quem atende usuários precisa **nunca pedir a senha** e orientar sobre **golpes de código**. Em auditorias, **senhas em texto puro** e **falta de MFA em administradores** são achados clássicos.',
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
              texto: '**Guardar senha em texto puro** ou com criptografia reversível.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar MD5 ou SHA-256 puro** para senhas.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Sal fixo e igual** para todos.' },
            { tipo: 'destaque', variante: 'erro', texto: '**Inventar seu próprio algoritmo.**' },
            { tipo: 'destaque', variante: 'erro', texto: '**Reutilizar senhas**.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Informar códigos de MFA** a quem ligou "do banco".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Perguntas de recuperação óbvias** (nome da mãe, cidade natal).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Troca obrigatória frequente** de senhas costuma levar a senhas piores ("Senha1", "Senha2"). As recomendações atuais favorecem **senhas longas e únicas**, trocadas **quando há suspeita de vazamento**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma pessoa usava a **mesma senha** em um fórum e no e-mail. O fórum vazou; atacantes testaram a senha no e-mail (**credential stuffing**), entraram e usaram "**esqueci a senha**" para tomar **outras contas**. Com **senha única** e **MFA por app**, o vazamento do fórum teria **ficado restrito ao fórum**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: KDFs, pimenta e passkeys',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As **KDFs** (funções de derivação de chave) como **PBKDF2, bcrypt, scrypt e Argon2** aplicam **custo configurável** (iterações, memória) para **encarecer** cada tentativa; **Argon2id** é a recomendação moderna e resiste a **GPUs** por usar memória. O **sal** vai **junto do hash**; a **pimenta** (*pepper*) é um segredo **fora do banco** (no aplicativo ou HSM) somado ao hash. **Comparações** devem ser de **tempo constante** para evitar vazar informação. O **TOTP** (códigos de 6 dígitos) deriva o código de um **segredo compartilhado** e do **tempo**; o **FIDO2/WebAuthn** usa **criptografia de chave pública**: a chave privada **nunca sai do dispositivo** e a resposta é **vinculada ao domínio**, o que **impede phishing**. As **passkeys** estendem isso para **substituir a senha**. **Gerenciadores** criptografam o cofre localmente com a senha-mestra. **Vazamentos** podem ser consultados em serviços como o *Have I Been Pwned*. Em aplicações, aplique **limites de tentativas**, **bloqueio progressivo**, **detecção de login anômalo** e **notificações** de acesso novo.',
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
                ['Hash', 'mão única; conferir, não recuperar'],
                ['Sal', 'único por usuário; derrota tabelas prontas'],
                ['Hash lento', 'bcrypt, scrypt, Argon2'],
                ['Senha', 'longa, única, em gerenciador'],
                ['MFA', 'app ou chave física; SMS é o mais fraco'],
                ['Códigos', 'nunca informar a ninguém'],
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
                  'Por que o sistema guarda o hash e não a senha?',
                  'porque um vazamento expõe hashes, dos quais não se recupera a senha',
                ],
                [
                  'Para que serve o sal?',
                  'para que a mesma senha gere hashes diferentes e tabelas prontas não funcionem',
                ],
                [
                  'Por que não usar SHA-256 puro para senhas?',
                  'porque é rápido demais e facilita testar bilhões de tentativas',
                ],
                [
                  'O que é credential stuffing?',
                  'testar senhas vazadas de um site em outros serviços',
                ],
                ['Qual MFA resiste melhor a phishing?', 'chaves físicas e passkeys (FIDO2)'],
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
                'Próxima aula: **Engenharia social e phishing**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
