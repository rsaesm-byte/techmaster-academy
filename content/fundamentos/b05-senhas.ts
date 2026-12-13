import { mc, montar, prever, programaJs } from './montar';

export const f10 = montar({
  id: 'fundamentos.m02.a05',
  titulo: 'Senhas e segurança: por que o tamanho importa',
  objetivo:
    'Explicar entropia de senha em bits, comparar senhas curtas e longas e adotar práticas seguras: gerenciador de senhas e verificação em duas etapas.',
  pre: ['fundamentos.m01.a01'],
  min: 25,
  diag: mc(
    'Qual destas senhas é mais difícil de adivinhar por um programa?',
    'Uma frase longa e aleatória, como "cafe-ponte-nuvem-tigre-87"',
    [
      [
        '"Senha@123", porque mistura maiúscula, número e símbolo',
        'Padrões comuns como esse são testados logo no início.',
      ],
      [
        '"Ricardo1990", porque tem nome, números e é longa o bastante',
        'Nome e ano de nascimento são os palpites mais usados.',
      ],
    ],
    'Comprimento e imprevisibilidade importam mais que trocar letras por símbolos de um jeito previsível.',
  ),
  simples: {
    titulo: 'Quantos palpites para acertar?',
    texto:
      'Um atacante pode testar milhões de senhas por segundo. A segurança de uma senha é **quantos palpites** ele precisaria. Medimos em **bits de entropia**: cada bit **dobra** o trabalho.\n\nA conta é simples: entropia = **comprimento × log₂(quantidade de símbolos possíveis)**. Letras minúsculas dão 26 símbolos (4,7 bits cada); com maiúsculas, números e símbolos são 94 (6,6 bits cada). Mas só vale se a senha for **aleatória**: palavras e padrões comuns são testados primeiro.',
    essencial:
      'Entropia (bits) = comprimento × log₂(símbolos). Cada bit dobra o trabalho do atacante. Comprimento pesa mais; e a senha precisa ser imprevisível.',
    guiado:
      'Para estimar uma senha aleatória:\n1. Conte quantos tipos de caractere ela usa (26, 52, 62 ou 94).\n2. Calcule log₂ desse número: ~4,7; 5,7; 6,0 ou 6,6.\n3. Multiplique pelo comprimento.\n4. Compare: abaixo de 40 bits é fraca; acima de 80, muito forte.',
    tecnico:
      'Para senhas geradas por sorteio uniforme, a entropia é L·log₂(N) bits e o tempo médio de busca é 2^(H−1) tentativas. Senhas escolhidas por humanos têm entropia efetiva bem menor, pois seguem padrões. Servidores devem guardar apenas um hash lento e salgado (bcrypt, scrypt, Argon2), nunca a senha em si. A verificação em duas etapas (2FA) protege mesmo se a senha vazar.',
  },
  analogia: {
    titulo: 'Um cadeado de combinação',
    texto:
      'Um cadeado de 3 dígitos tem 1.000 combinações: um ladrão paciente abre em minutos. Um de 6 dígitos tem 1.000.000. Cada dígito a mais multiplica o trabalho por 10. Com senhas é igual: cada caractere a mais multiplica o trabalho pelo tamanho do alfabeto.',
    limites:
      'No cadeado, ninguém suspeita que você usou 1-2-3. Com senhas, atacantes testam primeiro as combinações mais prováveis (datas, nomes, "123456"), então senhas previsíveis valem muito menos do que a conta indica.',
  },
  demo: {
    titulo: 'Teste a força',
    instrucoes:
      'Comece com 8 letras minúsculas: veja a entropia e o tempo de quebra. Depois ligue maiúsculas, números e símbolos. Em seguida, volte para só minúsculas e aumente o comprimento para 16. O que ajudou mais, variar os tipos ou aumentar o tamanho?',
    simulacao: { tipo: 'senha' },
  },
  tecnica: {
    titulo: 'Contas, ataques e defesas',
    texto:
      '**Números:** 8 minúsculas ≈ 38 bits; 8 caracteres com tudo ≈ 52 bits; 12 caracteres com tudo ≈ 79 bits; 16 com tudo ≈ 105 bits.\n\n**Tipos de ataque:** força bruta (testa todas as combinações), dicionário (testa palavras e senhas vazadas) e reaproveitamento (usa uma senha vazada em outros sites).\n\n**Defesas:**\n- Senha longa e única para cada serviço (frases de 4 palavras aleatórias funcionam bem).\n- **Gerenciador de senhas**: gera e guarda tudo; você só decora uma senha mestra.\n- **Verificação em duas etapas (2FA)**: mesmo com a senha vazada, falta o segundo fator.\n- Nunca compartilhe senhas nem as anote em locais visíveis.',
  },
  diagrama: {
    titulo: 'Escolhendo uma senha segura',
    nos: [
      { forma: 'inicio', texto: 'Preciso de uma senha para um serviço' },
      { forma: 'decisao', texto: 'É única e aleatória, com 12 caracteres ou mais?' },
      { forma: 'passo', texto: 'Se não, deixe um gerenciador de senhas gerar uma' },
      { forma: 'passo', texto: 'Ative a verificação em duas etapas' },
      { forma: 'fim', texto: 'Conta protegida contra palpites e vazamentos' },
    ],
    descricao:
      'Pergunte se a senha é única, aleatória e longa. Se não for, use um gerenciador de senhas para gerá-la. Em seguida, ative a verificação em duas etapas. Assim a conta fica protegida contra palpites e contra vazamentos de senha.',
  },
  exemplo: {
    titulo: 'Comparando duas senhas',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'A: "Senha@123"  (previsível: está em listas de vazamentos)\nB: 4 palavras sorteadas, 20 letras minúsculas\n\nentropia de B = 20 × log2(26) = 20 × 4,7 = 94 bits\nentropia efetiva de A: baixíssima, quebrada em segundos',
    },
    comentarios: [
      { linha: 1, texto: 'Misturar tipos de caractere não ajuda se o padrão for comum.' },
      {
        linha: 4,
        texto: 'B só tem letras minúsculas, mas o comprimento e o sorteio dão muita entropia.',
      },
      {
        linha: 5,
        texto: 'O que conta é o quanto a senha é imprevisível, não o quanto parece complicada.',
      },
    ],
  },
  guiado: [
    mc(
      'Cada bit a mais de entropia faz o trabalho de quebrar a senha...',
      'Dobrar, pois cada bit dobra o número de combinações',
      [
        ['Aumentar em 1 tentativa', 'O crescimento é exponencial: dobra a cada bit.'],
        ['Ficar igual', 'Cada bit a mais dobra o espaço de busca.'],
      ],
      'Bits são potências de 2: 10 bits a mais multiplicam o trabalho por 1.024.',
    ),
    prever(
      'Um PIN de 4 dígitos (0–9) tem quantas combinações possíveis?',
      'Símbolos possíveis por posição: 10\nPosições: 4\nCombinações = 10 × 10 × 10 × 10',
      ['10000', '10.000', '10 000'],
      '10^4 = 10.000 combinações.',
      [
        {
          resposta: '40',
          feedback: 'As posições se multiplicam, não se somam: 10 × 10 × 10 × 10.',
        },
      ],
    ),
  ],
  indep: [
    mc(
      'O que aumenta mais a segurança de uma senha aleatória?',
      'Aumentar o comprimento',
      [
        [
          'Trocar uma letra por um símbolo',
          'Ajuda pouco: cada caractere a mais multiplica o trabalho muito mais.',
        ],
        [
          'Escrevê-la em letras maiúsculas',
          'Isso só vale se o atacante não souber que você usa maiúsculas, o que não é o caso.',
        ],
      ],
      'Cada caractere extra multiplica o espaço de busca pelo tamanho do alfabeto (26 a 94).',
    ),
    mc(
      'Para que serve a verificação em duas etapas (2FA)?',
      'Proteger a conta mesmo que a senha seja descoberta',
      [
        [
          'Permitir uma senha mais curta, já que o segundo fator compensa',
          'Senha forte continua necessária; o 2FA é uma camada extra.',
        ],
        [
          'Dispensar o gerenciador de senhas, pois o segundo fator guarda as senhas',
          'O 2FA não guarda senhas; ele confirma que é você.',
        ],
      ],
      'O segundo fator (app, chave ou código) é outra barreira: só a senha não basta para entrar.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva combinacoes(tamanho, alfabeto): devolve quantas senhas diferentes existem com esse tamanho, em que alfabeto é a quantidade de símbolos possíveis em cada posição (10 para dígitos, 26 para letras minúsculas, 62 para letras e dígitos).',
    `function combinacoes(tamanho, alfabeto) {
  // seu código aqui
}`,
    `function combinacoes(tamanho, alfabeto) {
  return alfabeto ** tamanho;
}`,
    'combinacoes',
    [
      { argumentos: [4, 10], esperado: 10000 },
      { argumentos: [8, 26], esperado: 208827064576 },
      { argumentos: [1, 62], esperado: 62 },
      { argumentos: [0, 10], esperado: 1 },
      { argumentos: [6, 62], esperado: 56800235584 },
    ],
    [
      'Cada posição pode ser qualquer um dos símbolos do alfabeto.',
      'As escolhas se multiplicam: alfabeto × alfabeto × ... (tamanho vezes).',
      'Em JavaScript, a potência é o operador **.',
    ],
    'Aumentar o tamanho multiplica as combinações de novo a cada posição, por isso o comprimento pesa mais que a troca de uma letra por símbolo.',
  ),
  rec: [
    mc(
      'Qual é a fórmula da entropia de uma senha aleatória?',
      'Comprimento × log₂(quantidade de símbolos possíveis)',
      [
        [
          'Comprimento somado ao número de símbolos possíveis',
          'A conta é multiplicativa: comprimento × log₂(símbolos).',
        ],
        [
          'Apenas a quantidade de símbolos especiais usados na senha',
          'Importam o comprimento e o conjunto de todos os símbolos.',
        ],
      ],
      'Cada posição multiplica as possibilidades por N; em bits, isso vira L × log₂(N).',
    ),
    mc(
      'Por que "Senha@123" é uma senha ruim apesar de ter letras, número e símbolo?',
      'Porque é um padrão previsível, testado logo no início por atacantes',
      [
        [
          'Porque tem poucas letras e o atacante as adivinha em poucas tentativas',
          'O problema é o padrão previsível, não a quantidade de letras.',
        ],
        [
          'Porque símbolos são proibidos pela maioria dos sistemas de login',
          'Símbolos são permitidos; o ruim é usá-los de forma previsível.',
        ],
      ],
      'Ataques de dicionário testam variações comuns de palavras primeiro. Aleatoriedade vale mais que aparência complexa.',
      2,
    ),
  ],
  explique: {
    enunciado: 'Explique por que uma senha longa é mais segura que uma curta com muitos símbolos.',
    modelo:
      'Cada caractere extra multiplica o número de combinações possíveis, enquanto trocar tipos de caractere só aumenta um pouco o alfabeto. A entropia é o comprimento vezes log₂ do alfabeto, então o comprimento tem efeito maior e dobra o trabalho do atacante a cada bit.',
    rubrica: [
      'Citou que cada caractere a mais multiplica as combinações',
      'Comparou o efeito do comprimento com o do alfabeto',
      'Mencionou entropia ou bits',
    ],
  },
  resumo: [
    'Entropia em bits mede o esforço do atacante: cada bit dobra o trabalho.',
    'Entropia = comprimento × log₂(símbolos); comprimento pesa mais.',
    'Senhas previsíveis valem menos que a conta indica.',
    'Use gerenciador de senhas, uma senha por serviço e ative o 2FA.',
  ],
  cards: [
    [
      'O que é entropia de uma senha?',
      'Uma medida, em bits, de quantos palpites seriam necessários para acertá-la.',
    ],
    ['O que cada bit de entropia faz?', 'Dobra o trabalho de quem tenta adivinhar a senha.'],
    ['Para que serve o 2FA?', 'Proteger a conta mesmo se a senha for descoberta.'],
    [
      'O que é um gerenciador de senhas?',
      'Um app que gera e guarda senhas únicas e fortes para cada serviço.',
    ],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança (Senhas, hash, sal e autenticação multifator): servidores guardam hashes lentos (bcrypt, Argon2) em vez das senhas.',
      'Matemática: entropia usa logaritmos e potências de 2, como o binário.',
      'Desenvolvimento: formulários de cadastro e login precisam aplicar essas boas práticas.',
    ],
    profissional:
      'Num suporte de TI, a maioria dos incidentes de conta começa com senha fraca, repetida ou entregue em golpe de phishing. Orientar o uso de gerenciador e 2FA é uma das ações de maior impacto.',
  },
  extra: {
    contexto:
      'Senhas protegem quase tudo, e a maioria das invasões usa senhas fracas, repetidas ou roubadas. Entender **por que o tamanho importa** (e não só símbolos esquisitos) muda a forma de criar e guardar senhas, e protege você e a empresa.',
    fundamentos:
      '**Entropia: medindo a imprevisibilidade**\nMedida em **bits**: cada bit dobra o número de tentativas de um atacante. Para uma senha aleatória, **entropia ≈ tamanho × log2(tamanho do alfabeto)**.\n- 8 caracteres com 62 símbolos (letras e números): ~48 bits.\n- 4 palavras aleatórias de uma lista de 2.000: ~44 bits (e fáceis de lembrar).\n- 16 caracteres aleatórios: ~95 bits.\n\n**Tamanho vence complexidade.** "Tr0ub4dor&3" é difícil de lembrar e relativamente fraca; uma **frase longa** é forte e fácil.\n\n**Como os ataques funcionam**\n- **Força bruta:** testa tudo. **Dicionário:** testa senhas comuns e variações. **Credential stuffing:** usa senhas vazadas em outros sites.\n- **Hash:** senhas são guardadas **embaralhadas** (hash com sal); um vazamento não deveria expor o texto.\n\n**Boas práticas**\n1. **Gerenciador de senhas:** senhas únicas e longas para cada site.\n2. **Verificação em duas etapas (2FA/MFA):** mesmo com a senha vazada, o invasor não entra.\n3. **Nunca reutilizar** senhas.\n4. Desconfie de pedidos de senha (phishing).',
    casos:
      '**Caso 1 — qual é mais forte?**\n`Abc123!` (7 caracteres) vs `cafe-bicicleta-lua-tijolo` (25 caracteres, palavras aleatórias). A segunda é muito mais forte, e mais fácil de lembrar.\n\n**Caso 2 — vazamento em um site.**\nQuem reutiliza a senha em outros serviços perde várias contas. Com senha única e 2FA, o estrago fica restrito.\n\n**Caso 3 — por que o 2FA ajuda.**\nO invasor tem a senha, mas o código vem do celular do usuário. O acesso é barrado.',
  },
});
