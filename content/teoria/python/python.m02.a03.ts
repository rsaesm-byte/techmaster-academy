import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m02.a03',
  resumo:
    'Ler e gravar arquivos de texto com open e with: modos, codificação UTF-8, leitura linha a linha, CSV e JSON, e caminhos com pathlib.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dados que sobrevivem ao programa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Variáveis somem quando o programa termina. Para **guardar** informações (um relatório, uma lista de tarefas, uma configuração) ou **ler** dados de fora (uma planilha, um log), o programa lê e escreve **arquivos**. Em Python, a porta de entrada é a função `open()`, quase sempre usada com o bloco `with`, que **fecha o arquivo sozinho**, mesmo se acontecer um erro.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Abra o arquivo **no modo certo** e **com a codificação certa**: modo de leitura, escrita ou acréscimo, e `encoding="utf-8"` para textos com acento funcionarem em qualquer sistema.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'open()', texto: 'Abre um arquivo e devolve um objeto de arquivo.' },
                {
                  termo: 'Modo',
                  texto:
                    '"r" (ler), "w" (escrever/sobrescrever), "a" (acrescentar), "x" (criar, falha se existir).',
                },
                { termo: 'with', texto: 'Garante o fechamento do arquivo ao sair do bloco.' },
                { termo: 'Caminho', texto: 'Endereço do arquivo, relativo ou absoluto.' },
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
          titulo: 'Modos de abertura',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Modo', 'O que faz', 'Se o arquivo não existe', 'Cuidado'],
              linhas: [
                ['"r"', 'lê', 'erro (FileNotFoundError)', 'é o padrão'],
                ['"w"', 'grava do zero', 'cria', '**apaga** o conteúdo anterior'],
                ['"a"', 'grava no final', 'cria', 'não apaga'],
                ['"x"', 'cria um novo', 'cria', 'erro se já existir'],
                ['"rb" / "wb"', 'binário (imagens, PDFs)', '-', 'sem encoding'],
              ],
            },
          ],
        },
        {
          titulo: 'Lendo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'with open("notas.txt", encoding="utf-8") as f:\n    tudo = f.read()           # o arquivo inteiro em um texto\n\nwith open("notas.txt", encoding="utf-8") as f:\n    for linha in f:           # uma linha por vez (econômico em memória)\n        print(linha.strip())\n\nwith open("notas.txt", encoding="utf-8") as f:\n    linhas = f.readlines()    # lista com todas as linhas',
              legenda:
                'Percorrer o arquivo com `for` lê sem carregar tudo: ideal para arquivos grandes.',
            },
          ],
        },
        {
          titulo: 'Escrevendo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'with open("saida.txt", "w", encoding="utf-8") as f:\n    f.write("Relatório\\n")\n    f.write(f"Total: {10}\\n")\n\nwith open("saida.txt", "a", encoding="utf-8") as f:\n    f.writelines(["a\\n", "b\\n"])',
              legenda:
                'O `\\n` é a quebra de linha; `write` não a acrescenta sozinho (ao contrário de `print`).',
            },
          ],
        },
        {
          titulo: 'Caminhos com pathlib',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from pathlib import Path\n\npasta = Path("dados")\npasta.mkdir(exist_ok=True)\narq = pasta / "notas.txt"       # o operador / junta partes do caminho\narq.write_text("oi", encoding="utf-8")\nprint(arq.read_text(encoding="utf-8"), arq.exists(), arq.suffix)\nfor f in pasta.glob("*.txt"):\n    print(f.name)',
              legenda:
                '`pathlib` funciona igual no Windows, Linux e macOS, sem se preocupar com barras.',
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
          titulo: 'CSV: tabelas em texto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import csv\n\nwith open("vendas.csv", newline="", encoding="utf-8") as f:\n    leitor = csv.DictReader(f)         # cada linha vira um dicionário\n    total = 0\n    for linha in leitor:\n        total += float(linha["valor"])\nprint(f"Total: {total:.2f}")\n\nwith open("saida.csv", "w", newline="", encoding="utf-8") as f:\n    w = csv.writer(f)\n    w.writerow(["produto", "qtd"])\n    w.writerow(["caneta", 10])',
              legenda:
                '`csv` trata aspas, vírgulas dentro de campos e separadores. Nunca use apenas `split(",")` em CSV real.',
            },
          ],
        },
        {
          titulo: 'JSON: dados estruturados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import json\n\nconfig = {"tema": "escuro", "tamanho": 14, "recentes": ["a.txt", "b.txt"]}\nwith open("config.json", "w", encoding="utf-8") as f:\n    json.dump(config, f, ensure_ascii=False, indent=2)\n\nwith open("config.json", encoding="utf-8") as f:\n    lido = json.load(f)\nprint(lido["tema"])',
              legenda:
                'JSON guarda dicionários, listas, textos, números e booleanos. `ensure_ascii=False` mantém os acentos legíveis.',
            },
          ],
        },
        {
          titulo: 'Exemplo: lista de tarefas persistente',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Carregar',
                  texto:
                    'Ao iniciar, se `tarefas.json` existir, leia-o; senão, comece com lista vazia.',
                },
                { titulo: 'Alterar', texto: 'Adicione ou remova itens na lista em memória.' },
                {
                  titulo: 'Salvar',
                  texto: 'Ao sair (ou a cada mudança), grave a lista no arquivo.',
                },
                {
                  titulo: 'Proteger',
                  texto:
                    'Grave primeiro em um arquivo temporário e depois renomeie, para não perder dados se o programa cair no meio da gravação.',
                },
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
                '**Usar "w" sem querer.** Abre e apaga o arquivo existente. Para acrescentar, use "a". Em caso de dúvida, use "x" ou verifique com `Path.exists()`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o encoding.** Sem `encoding="utf-8"`, o Python usa o padrão do sistema (no Windows, às vezes cp1252), e acentos viram símbolos estranhos em outro computador.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**FileNotFoundError.** O caminho relativo depende da **pasta de onde o programa foi executado**, não de onde está o script. Use caminhos baseados em `Path(__file__).parent`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ler arquivos enormes com `read()`.** Carrega tudo na memória. Percorra linha a linha.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Não fechar o arquivo.** Sem `with`, dados podem ficar no buffer e não serem gravados.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança:** nunca abra caminhos montados diretamente com texto do usuário (ex.: `"../../etc/senhas"`). Valide e restrinja a uma pasta permitida, e jamais carregue arquivos `pickle` de origem desconhecida.',
            },
          ],
        },
        {
          titulo: 'Texto, binário e quando usar cada formato',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Formato', 'Bom para', 'Cuidado'],
              linhas: [
                ['Texto simples (.txt, .log)', 'anotações, registros', 'sem estrutura definida'],
                ['CSV', 'tabelas simples', 'não guarda tipos; cuidado com separador e acentos'],
                ['JSON', 'dados aninhados, APIs, configuração', 'não guarda comentários'],
                ['SQLite', 'muitos registros e consultas', 'precisa de SQL'],
                [
                  'Binário (pickle e similares)',
                  'objetos Python',
                  'inseguro com origem desconhecida',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Escolha o formato mais simples que resolve. Quando você começa a "filtrar e agrupar" dentro de arquivos de texto, é hora de considerar um banco (o SQLite já vem com o Python).',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Sempre `with`, sempre `encoding="utf-8"`.',
                'Trate erros previsíveis: arquivo ausente, sem permissão, formato inválido.',
                'Faça backup antes de reescrever arquivos importantes.',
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
                ['with open(...)', 'fecha sozinho'],
                ['Modos', 'r, w (apaga!), a, x, b'],
                ['Linha a linha', 'for linha in f'],
                ['csv e json', 'módulos padrão para dados tabulares e estruturados'],
                ['pathlib', 'Path("pasta") / "arquivo"'],
                ['encoding', 'utf-8 sempre'],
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
                ['Qual modo acrescenta sem apagar?', '"a"'],
                ['Por que usar with?', 'garante o fechamento do arquivo'],
                [
                  'Como ler um arquivo grande sem estourar a memória?',
                  'percorrer com for, linha a linha',
                ],
                ['Como juntar caminhos de forma portátil?', 'pathlib: pasta / "arquivo"'],
                ['O que `json.load` devolve?', 'dicionários, listas, textos, números'],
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
                'Faça os exercícios e os desafios.',
                'Próxima aula: **tratamento de erros**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
