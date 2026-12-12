import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ed05 = montar({
  id: 'estruturas.m01.a05',
  titulo: 'Tabela hash',
  objetivo: 'Entender como chave e valor viram acesso em O(1) médio, e o que é uma colisão.',
  pre: ['estruturas.m01.a04'],
  min: 30,
  diag: mc(
    'Para achar o telefone de "Ana" numa agenda de 10.000 contatos sem ordem, como evitar ler tudo?',
    'Calcular a partir do nome em qual gaveta ele está',
    [
      ['Não há como: é preciso ler tudo', 'A tabela hash faz exatamente esse cálculo.'],
      ['Ler só os 10 primeiros', 'Ana pode não estar entre eles.'],
    ],
    'A ideia é transformar a chave em um endereço.',
  ),
  simples: {
    titulo: 'Chave vira endereço',
    texto:
      'Uma **tabela hash** guarda pares **chave → valor**. Uma **função de hash** transforma a chave em um número, e esse número escolhe a **gaveta** (posição) onde o valor fica.\n\n- Buscar, inserir e remover: **O(1) em média**.\n- Duas chaves na mesma gaveta é uma **colisão**; ela é tratada, por exemplo, guardando uma pequena lista em cada gaveta.\n\nNo JavaScript: `Map` e objetos `{}` funcionam como tabelas hash.',
    essencial:
      'Hash: a chave vira posição. Acesso O(1) médio. Colisão: duas chaves na mesma posição.',
    guiado:
      'Para guardar "ana" → 99:\n1. Calcule hash("ana"), por exemplo a soma dos códigos das letras.\n2. Divida pelo número de gavetas e pegue o resto.\n3. Guarde o par nessa gaveta.\n4. Para ler, repita o cálculo e vá direto à gaveta.',
    tecnico:
      'Uma boa função de hash é **determinística**, **rápida** e **espalha bem**. O **fator de carga** (itens/gavetas) alto aumenta colisões e leva ao **rehash** (redimensionar). Tratamentos: **encadeamento** (lista por gaveta) e **endereçamento aberto**. Hashes **criptográficos** (SHA-256) são outra coisa: servem para integridade e senhas, não para tabelas.',
  },
  analogia: {
    titulo: 'Armário com gavetas numeradas',
    texto:
      'Você calcula o número da gaveta a partir do nome e abre direto aquela gaveta. Se duas pessoas caem na mesma gaveta, guarda as duas lá dentro e confere o nome ao abrir.',
    limites: 'Se todas as chaves caírem na mesma gaveta, a busca vira O(n).',
  },
  demo: {
    titulo: 'Contando com Map',
    instrucoes: 'Execute e conte as palavras. Mude o texto e veja o resultado.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const texto = "sol lua sol mar sol lua";\nconst contagem = new Map();\nfor (const p of texto.split(" ")) {\n  contagem.set(p, (contagem.get(p) ?? 0) + 1);\n}\nconsole.log([...contagem.entries()].map(([p, n]) => p + "=" + n).join(", "));',
    },
  },
  tecnica: {
    titulo: 'Quando usar hash',
    texto:
      '**Use** para: contar frequências, procurar por chave, detectar repetidos, caches, índices.\n**Cuidado:** a ordem não é o foco, não serve para "o menor" ou "o próximo maior" (use árvore), e chaves precisam ser comparáveis por igualdade.',
  },
  diagrama: {
    titulo: 'Guardar uma chave',
    nos: [
      { forma: 'inicio', texto: 'Chave e valor' },
      { forma: 'passo', texto: 'hash(chave) e resto pelo tamanho: índice da gaveta' },
      { forma: 'decisao', texto: 'Gaveta já tem outra chave?' },
      { forma: 'fim', texto: 'Sim: colisão, guarda junto; não: guarda sozinho' },
    ],
    descricao: 'A chave decide a posição; colisões são tratadas dentro da gaveta.',
  },
  exemplo: {
    titulo: 'Hash simples e gaveta',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'function hash(chave, gavetas) {\n  let soma = 0;\n  for (const c of chave) soma += c.charCodeAt(0);\n  return soma % gavetas;\n}\nconsole.log(hash("ana", 8));',
    },
    comentarios: [
      { linha: 3, texto: 'Soma os códigos das letras.' },
      { linha: 4, texto: 'O resto da divisão escolhe uma das gavetas.' },
    ],
  },
  extra: {
    contexto:
      'Procurar por chave sem percorrer tudo é uma necessidade constante: cadastros, caches, contagens. A tabela hash entrega isso em tempo médio constante.',
    fundamentos:
      '**Funcionamento:** hash(chave) % gavetas dá a posição. A mesma chave sempre cai na mesma gaveta.\n\n**Colisões:** encadeamento (cada gaveta guarda uma lista) ou endereçamento aberto (procura a próxima gaveta livre).\n\n**Fator de carga:** itens ÷ gavetas. Acima de cerca de 0,75 o desempenho cai, e a tabela cresce e redistribui (rehash).\n\n**Limites:** não há ordem entre as chaves; chaves mutáveis podem "sumir" se mudarem depois de inseridas; hash criptográfico (SHA-256) é para integridade, não para tabelas.',
    casos:
      '**Caso 1: contar palavras.** Um Map de palavra para quantidade conta um texto em um único laço.\n\n**Caso 2: cache.** Redis é uma tabela hash em rede.\n\n**Caso 3: detectar duplicados.** Um Set acusa repetição em O(1) por item.',
  },
  guiado: [
    prever(
      'O que o código imprime? (códigos: "a"=97, "b"=98)',
      'function h(s, n) {\n  let t = 0;\n  for (const c of s) t += c.charCodeAt(0);\n  return t % n;\n}\nconsole.log(h("ab", 10));',
      ['5'],
      '97 + 98 = 195; 195 % 10 = 5.',
      [{ resposta: '195', feedback: 'Falta tirar o resto da divisão por 10.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é uma colisão em uma tabela hash?',
      'Duas chaves diferentes caírem na mesma gaveta',
      [
        ['Uma chave ser apagada sem querer', 'Isso é um erro de remoção, não colisão.'],
        ['A tabela ficar sem memória', 'É outro problema.'],
      ],
      'Isso é normal e é tratado pela tabela.',
    ),
  ],
  indep: [
    mc(
      'Qual é o custo médio de buscar numa tabela hash?',
      'O(1)',
      [
        ['O(n)', 'Só no pior caso, com muitas colisões.'],
        ['O(log n)', 'Isso é das árvores equilibradas.'],
      ],
      'A chave leva direto à gaveta.',
    ),
    mc(
      'Qual estrutura é melhor para achar "o menor valor maior que x"?',
      'Árvore binária de busca',
      [
        ['Tabela hash', 'Hash não mantém ordem.'],
        ['Pilha', 'A pilha só enxerga o topo.'],
      ],
      'Perguntas de ordem pedem estrutura ordenada.',
    ),
  ],
  desafio: programaJs(
    'Escreva frequencias(texto): conte quantas vezes cada palavra aparece (tudo em minúsculas, palavras separadas por espaço) usando um Map. Devolva uma lista de pares [palavra, quantidade] ordenada alfabeticamente pela palavra. Texto vazio devolve [].',
    'function frequencias(texto) {\n  // seu código aqui\n}',
    'function frequencias(texto) {\n  const m = new Map();\n  for (const p of texto.toLowerCase().split(" ")) {\n    if (p === "") continue;\n    m.set(p, (m.get(p) ?? 0) + 1);\n  }\n  return [...m.entries()].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));\n}',
    'frequencias',
    [
      {
        argumentos: ['sol lua sol'],
        esperado: [
          ['lua', 1],
          ['sol', 2],
        ],
      },
      { argumentos: [''], esperado: [] },
      { argumentos: ['A a A'], esperado: [['a', 3]] },
      { argumentos: ['mar'], esperado: [['mar', 1]] },
    ],
    [
      'Use texto.toLowerCase().split(" ").',
      'map.get(p) ?? 0 evita ler undefined.',
      'Ordene com sort no fim.',
    ],
    'Um laço só, com Map: O(n) para contar, mais a ordenação final.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Função de hash', 'Transforma a chave em número'],
        ['Gaveta', 'Posição onde o par é guardado'],
        ['Colisão', 'Duas chaves na mesma gaveta'],
        ['Fator de carga', 'Itens divididos pelo número de gavetas'],
      ],
      'Peças de uma tabela hash.',
    ),
    completar(
      'Complete: o Map guarda o valor com ___.',
      'mapa.___("chave", 10);',
      [{ aceitas: ['set'], feedback: 'set(chave, valor) guarda; get(chave) lê.' }],
      'Map.set.',
    ),
  ],
  explique: {
    enunciado: 'Explique como uma tabela hash acha um valor em O(1) médio e o que é uma colisão.',
    modelo:
      'Uma função de hash transforma a chave num número que, após o resto pelo tamanho, indica a gaveta onde o valor está, então a busca vai direto a ela. Se duas chaves caem na mesma gaveta há uma colisão, tratada guardando ambas ali; com muitas colisões o custo sobe para O(n).',
    rubrica: ['Explicou função de hash e gaveta', 'Explicou colisão', 'Citou o custo médio'],
  },
  resumo: [
    'Hash: chave vira posição.',
    'Acesso O(1) em média.',
    'Colisão é normal e tratada.',
    'Sem ordem: para ordem, use árvore.',
  ],
  cards: [
    ['O que é uma tabela hash?', 'Estrutura de pares chave-valor com acesso por hash.'],
    ['O que é colisão?', 'Duas chaves na mesma gaveta.'],
    ['Custo médio da busca?', 'O(1).'],
    ['Estruturas hash no JS?', 'Map, Set e objetos.'],
  ],
  conexoes: {
    disciplinas: [
      'Segurança: hashes criptográficos para senhas e integridade.',
      'Banco de Dados: índices hash e joins por hash.',
      'Inteligência Artificial: contagem de palavras e vocabulários em NLP.',
    ],
    profissional: 'Dicionários do Python, Map do JavaScript e caches (Redis) são tabelas hash.',
  },
});
