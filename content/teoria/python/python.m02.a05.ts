import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m02.a05',
  resumo:
    'Reaproveitar código de outras pessoas e organizar o seu: import, módulos e pacotes, pip, requirements.txt e ambientes virtuais (venv) para isolar projetos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Python vem com baterias, e o mundo tem mais',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ninguém escreve tudo do zero. Python traz uma enorme **biblioteca padrão** (datas, arquivos, JSON, expressões regulares, matemática) e uma comunidade que publica centenas de milhares de pacotes no **PyPI**, o repositório oficial. Um **módulo** é um arquivo `.py`; um **pacote** é uma pasta de módulos. Você usa o código de outros com `import`, e instala o que não vem pronto com o **pip**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Cada projeto deve ter o **seu próprio ambiente virtual**: uma pasta isolada com sua versão do Python e suas bibliotecas. Assim, o projeto A pode usar a versão 1 de uma biblioteca e o projeto B a versão 2, sem conflito, e o Python do sistema permanece limpo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Módulo', texto: 'Arquivo .py com funções e variáveis reaproveitáveis.' },
                { termo: 'Pacote', texto: 'Pasta com módulos (e um `__init__.py`).' },
                { termo: 'pip', texto: 'Instalador de pacotes do PyPI.' },
                { termo: 'venv', texto: 'Ferramenta que cria ambientes virtuais.' },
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
          titulo: 'Formas de importar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import math\nprint(math.sqrt(16))            # 4.0\n\nfrom math import pi, floor\nprint(floor(pi))                # 3\n\nimport datetime as dt\nprint(dt.date.today())\n\nfrom pathlib import Path        # importa só o que precisa',
              legenda:
                '`import x` exige usar `x.nome`; `from x import nome` traz o nome direto; `as` cria um apelido.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Evite `from modulo import *`: traz todos os nomes e dificulta saber de onde cada um veio (e pode sobrescrever os seus).',
            },
          ],
        },
        {
          titulo: 'Seu próprio módulo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# arquivo util.py\ndef dobro(x):\n    return x * 2\n\nif __name__ == "__main__":\n    print(dobro(21))   # só roda quando executado diretamente\n\n# arquivo principal.py\nimport util\nprint(util.dobro(5))   # 10',
              legenda:
                'O bloco `if __name__ == "__main__":` permite que o arquivo seja usado como módulo **e** como programa.',
            },
          ],
        },
        {
          titulo: 'pip e o PyPI',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Comando', 'Efeito'],
              linhas: [
                ['pip install requests', 'instala a biblioteca'],
                ['pip install requests==2.32.3', 'instala uma versão exata'],
                ['pip list', 'lista o que está instalado'],
                ['pip freeze > requirements.txt', 'salva as versões instaladas'],
                ['pip install -r requirements.txt', 'instala tudo o que o projeto precisa'],
                ['pip uninstall pacote', 'remove'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Em alguns sistemas o comando é `python -m pip ...`, que garante usar o pip **do mesmo Python** que você vai rodar.',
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
          titulo: 'Criando e usando um ambiente virtual',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Criar', texto: 'Na pasta do projeto: `python -m venv .venv`.' },
                {
                  titulo: 'Ativar',
                  texto:
                    'Linux/macOS: `source .venv/bin/activate`. Windows (PowerShell): `.venv\\Scripts\\Activate.ps1`. O terminal passa a mostrar `(.venv)`.',
                },
                {
                  titulo: 'Instalar',
                  texto: '`pip install requests` instala só dentro deste ambiente.',
                },
                {
                  titulo: 'Congelar',
                  texto:
                    '`pip freeze > requirements.txt` registra as versões para outras pessoas (e servidores) reproduzirem.',
                },
                { titulo: 'Desativar', texto: '`deactivate` volta ao Python do sistema.' },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Para um colega rodar seu projeto: clona o repositório, cria o venv, ativa e executa `pip install -r requirements.txt`. Pronto: mesmo conjunto de versões que você usou.',
            },
          ],
        },
        {
          titulo: 'Usando uma biblioteca externa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import requests\n\nresposta = requests.get("https://api.exemplo.com/dados", timeout=10)\nresposta.raise_for_status()      # levanta erro se o status for 4xx/5xx\ndados = resposta.json()\nprint(dados)',
              legenda:
                'Sempre defina `timeout` em chamadas de rede: sem ele, o programa pode esperar para sempre.',
            },
          ],
        },
        {
          titulo: 'Organização de um projeto pequeno',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'meu_projeto/\n├── .venv/              # ambiente (não vai para o Git)\n├── .gitignore          # inclui .venv/ e __pycache__/\n├── requirements.txt\n├── README.md\n├── src/\n│   ├── __init__.py\n│   └── processa.py\n└── tests/\n    └── test_processa.py',
              legenda:
                'Separar o código em módulos com responsabilidades claras facilita testar e evoluir.',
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
                '**ModuleNotFoundError.** O pacote não está instalado **no ambiente que você está usando**, ou o ambiente não foi ativado. Confira com `pip list` e com `which python`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dar ao seu arquivo o nome de um módulo existente.** Um `random.py` ou `requests.py` na sua pasta "esconde" o módulo verdadeiro e causa erros misteriosos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Instalar tudo no Python global.** Gera conflitos de versão entre projetos. Use sempre um venv.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Versionar a pasta .venv no Git.** Ela é grande e específica da máquina; liste em `.gitignore` e versione só o `requirements.txt`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança da cadeia de suprimentos:** instale apenas pacotes de que você precisa, confira o nome com cuidado (existem pacotes maliciosos com nomes parecidos, *typosquatting*), fixe versões e mantenha as dependências atualizadas.',
            },
          ],
        },
        {
          titulo: 'Como o Python encontra módulos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao ver `import x`, o Python procura em ordem: os módulos já carregados, os módulos embutidos, a pasta do script em execução e as pastas listadas em `sys.path` (onde ficam as bibliotecas instaladas). Se nenhum for encontrado, surge `ModuleNotFoundError`. Isso explica três armadilhas comuns: nomes de arquivos que colidem com módulos existentes, execução do programa a partir de uma pasta diferente da esperada e pacotes instalados em um ambiente mas executados em outro. Conferir `import sys; print(sys.executable)` mostra **qual Python** está rodando.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'No VS Code e em outros editores, selecione o interpretador do projeto (o do `.venv`). Sem isso, o editor pode apontar erros de importação que não existem na execução real.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Um ambiente virtual por projeto, e `requirements.txt` sempre atualizado.',
                'Anote a versão do Python usada (README ou `.python-version`).',
                'Para projetos maiores, conheça `pyproject.toml` e ferramentas como `uv` e `poetry`.',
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
                ['import', 'traz módulos; `as` dá apelido'],
                ['__main__', 'código que só roda ao executar o arquivo'],
                ['pip', 'instala do PyPI'],
                ['venv', 'ambiente isolado por projeto'],
                ['requirements.txt', 'lista de dependências reproduzível'],
                ['Atenção', 'nomes de arquivos não devem colidir com módulos'],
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
                ['Como criar um venv?', 'python -m venv .venv'],
                ['O que faz pip freeze?', 'lista pacotes e versões instaladas'],
                ['Por que usar um venv por projeto?', 'isolar versões e evitar conflitos'],
                ['O que significa ModuleNotFoundError?', 'módulo não encontrado no ambiente atual'],
                [
                  'Para que serve o if __name__ == "__main__"?',
                  'separar o uso como módulo do uso como programa',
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
                'Faça os exercícios e os desafios.',
                'Próximo módulo: **funções avançadas, compreensões, classes e biblioteca padrão**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
