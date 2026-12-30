import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m02.a01',
  resumo:
    'Textos em Python (str): imutabilidade, indexação e fatiamento, os métodos mais úteis (strip, split, join, replace, find) e formatação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Texto é uma sequência de caracteres',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um texto (`str`) em Python é uma **sequência de caracteres Unicode**. Ele se comporta como uma lista de letras em vários aspectos: tem tamanho (`len`), aceita índices e fatias, e pode ser percorrido com `for`. Mas há uma diferença decisiva: textos são **imutáveis**. Você nunca altera um texto; cria um novo.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Os métodos de texto **não modificam** o original, eles **devolvem** um novo texto. Por isso é preciso guardar o resultado: `nome = nome.strip()`. Escrever só `nome.strip()` não muda nada na variável.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'str', texto: 'Tipo de texto, imutável.' },
                { termo: 'Método', texto: 'Função que pertence ao tipo: `"abc".upper()`.' },
                { termo: 'Fatia', texto: 'Trecho do texto: `t[2:5]`.' },
                {
                  termo: 'Unicode',
                  texto:
                    'Padrão que permite acentos, símbolos e emojis em qualquer texto Python 3.',
                },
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
          titulo: 'Criando e acessando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'nome = "Python"\nprint(len(nome))     # 6\nprint(nome[0])       # P\nprint(nome[-1])      # n\nprint(nome[1:4])     # yth\nprint(nome[::-1])    # nohtyP\ncarta = """Linha 1\nLinha 2"""            # aspas triplas: várias linhas',
              legenda:
                'Aspas simples e duplas são equivalentes; use as que evitarem barras: "It\'s" ou \'Ele disse "oi"\'.',
            },
          ],
        },
        {
          titulo: 'Métodos essenciais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'O que faz', 'Exemplo'],
              linhas: [
                ['upper() / lower() / title()', 'muda a caixa', '"ana".title() dá "Ana"'],
                ['strip()', 'remove espaços (e quebras) das pontas', '"  oi ".strip() dá "oi"'],
                ['split(sep)', 'divide em lista', '"a,b,c".split(",") dá ["a","b","c"]'],
                [
                  'join(lista)',
                  'junta uma lista usando o texto como cola',
                  '"-".join(["a","b"]) dá "a-b"',
                ],
                ['replace(a, b)', 'troca ocorrências', '"casa".replace("a","o") dá "coso"'],
                ['find(x)', 'posição da primeira ocorrência (ou -1)', '"banana".find("na") dá 2'],
                ['startswith / endswith', 'testa o início / o fim', '"foto.png".endswith(".png")'],
                ['isdigit() / isalpha()', 'testa o conteúdo', '"123".isdigit() dá True'],
                ['count(x)', 'conta ocorrências', '"banana".count("a") dá 3'],
              ],
            },
          ],
        },
        {
          titulo: 'Formatação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Prefira **f-strings** (`f"Olá, {nome}"`). Há também `"{} tem {}".format(a, b)` e o antigo `%`. Para alinhar colunas em relatórios, as f-strings aceitam largura e alinhamento: `f"{nome:<10}{preco:>8.2f}"` alinha o nome à esquerda em 10 posições e o preço à direita em 8.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'linhas = [("Caneta", 2.5), ("Caderno", 18.9)]\nfor nome, preco in linhas:\n    print(f"{nome:<10}R$ {preco:>7.2f}")\n# Caneta    R$    2.50\n# Caderno   R$   18.90',
              legenda: 'A tabela fica alinhada porque cada campo tem largura fixa.',
            },
          ],
        },
        {
          titulo: 'Comparações e caixa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Textos são comparados caractere a caractere pelo código Unicode: `"a" < "b"` é verdadeiro, mas `"Z" < "a"` também, pois as maiúsculas vêm antes. Para comparar sem diferenciar caixa, normalize: `a.lower() == b.lower()` (ou `casefold()`, mais robusto para idiomas diferentes).',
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
          titulo: 'Limpando dados digitados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'entrada = "  Ana Souza  "\nnome = entrada.strip().title()      # "Ana Souza"\npartes = nome.split()                # ["Ana", "Souza"]\niniciais = "".join(p[0] for p in partes)  # "AS"\nprint(nome, iniciais)',
              legenda: 'Encadear métodos é comum: cada um devolve um novo texto para o seguinte.',
            },
          ],
        },
        {
          titulo: 'Verificando um e-mail simples',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def parece_email(texto):\n    texto = texto.strip().lower()\n    return "@" in texto and "." in texto.split("@")[-1] and " " not in texto\n\nprint(parece_email(" Ana@Exemplo.com "))  # True\nprint(parece_email("ana@exemplo"))        # False',
              legenda:
                'É uma verificação superficial. Para validar de verdade, a única prova é enviar um e-mail de confirmação.',
            },
          ],
        },
        {
          titulo: 'Contando palavras e letras',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'frase = "O rato roeu a roupa do rei de Roma"\npalavras = frase.lower().split()\nprint(len(palavras))                       # 9\nprint(sum(p.startswith("r") for p in palavras))  # 5\nvogais = sum(1 for c in frase.lower() if c in "aeiou")\nprint(vogais)                              # 15',
              legenda: '`sum` de booleanos conta os verdadeiros (True vale 1).',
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
                '**Esquecer que o texto é imutável.** `t[0] = "X"` gera TypeError. Crie um novo: `t = "X" + t[1:]`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Não guardar o resultado do método.** `nome.upper()` sozinho não altera `nome`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Concatenar em laço grande.** `s += parte` milhares de vezes cria muitos textos intermediários. Junte uma lista com `"".join(lista)`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `find` e testar como booleano.** `if "ab".find("a"):` é falso quando acha na posição 0! Use `in` ou compare com `-1`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Acentos e normalização:** "é" pode ser um caractere único ou "e" + acento combinado, e visualmente são idênticos mas comparam como diferentes. Para comparar textos com acentos de origens diversas, normalize com `unicodedata.normalize("NFC", texto)`.',
            },
          ],
        },
        {
          titulo: 'Codificação: bytes versus texto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um `str` é texto abstrato; um `bytes` é uma sequência de números de 0 a 255. Para gravar ou transmitir, o texto é **codificado** (`"é".encode("utf-8")` dá `b"\\xc3\\xa9"`, dois bytes) e, para ler, **decodificado** (`bytes.decode("utf-8")`). Quase todos os problemas de "acento estranho" vêm de codificar de um jeito e decodificar de outro. A regra de ouro é a mesma do início do curso: use **UTF-8** em tudo e deixe isso explícito ao abrir arquivos e ao falar com APIs.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Para procurar um trecho, prefira `in`; use `find` só se precisar da posição.',
                'Para padrões complexos (telefone, CPF, datas), use expressões regulares (módulo `re`).',
                'Nunca monte comandos SQL ou de terminal juntando textos de usuários; use consultas parametrizadas.',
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
                ['Imutável', 'métodos devolvem novo texto'],
                ['Fatia', 't[i:j:p]; t[::-1] inverte'],
                ['strip, split, join', 'limpar, dividir, juntar'],
                ['in', 'testa se um trecho existe'],
                ['f-string', 'formatação moderna com alinhamento'],
                ['join em vez de +=', 'para montar textos grandes'],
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
                ['O que devolve "a-b-c".split("-")?', '["a", "b", "c"]'],
                ['Como inverter um texto?', 't[::-1]'],
                [
                  'Por que `s.upper()` sozinho não faz nada?',
                  'devolve um novo texto, o original não muda',
                ],
                ['Como juntar ["x","y"] com vírgulas?', '",".join(["x","y"])'],
                ['Como testar prefixo?', 't.startswith(prefixo)'],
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
                'Faça os exercícios e os desafios de textos.',
                'Próxima aula: **tuplas e conjuntos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
