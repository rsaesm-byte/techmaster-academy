import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const py20 = montar({
  id: 'python.m04.a05',
  titulo: 'Projeto final: ferramenta de automação em Python',
  objetivo:
    'Montar uma ferramenta de linha de comando que lê dados, processa, valida, testa e gera um relatório.',
  pre: ['python.m04.a04'],
  min: 40,
  diag: mc(
    'Qual é a melhor sequência para começar um projeto Python novo?',
    'Criar o ambiente virtual, definir a estrutura e escrever o primeiro teste',
    [
      [
        'Instalar todos os pacotes globalmente e escrever tudo em um só arquivo',
        'Isso dificulta manutenção e reprodução.',
      ],
      [
        'Começar pela documentação final e só depois escrever qualquer código',
        'A documentação cresce com o projeto.',
      ],
    ],
    'Base organizada e reproduzível.',
    0,
  ),
  simples: {
    titulo: 'Do script ao projeto',
    texto:
      'Um bom projeto de automação tem:\n\n1. **Ambiente virtual** (`python -m venv .venv`) e **`requirements.txt`** ou **`pyproject.toml`**.\n2. **Estrutura:** `src/`, `tests/`, `README.md`.\n3. **Entrada:** argumentos com `argparse` (ex.: `--arquivo vendas.csv`).\n4. **Processamento:** funções pequenas e testáveis.\n5. **Erros tratados** com mensagens claras e **logs** (`logging`).\n6. **Saída:** relatório em CSV, JSON ou texto.\n7. **Testes** com pytest e **CI**.\n8. **Documentação:** como instalar, usar e contribuir.\n\n**Exemplo de ideia:** ler a planilha de chamados, calcular o tempo médio por categoria e gerar um relatório mensal.\n\nSepare **lógica** (funções puras) de **entrada e saída** (arquivos e rede): fica mais fácil testar.',
    essencial:
      'Ambiente virtual, estrutura, argparse, funções testáveis, logs, relatório, testes e documentação formam um projeto completo.',
    guiado:
      'Roteiro do projeto:\n1. Defina o problema.\n2. Monte ambiente e estrutura.\n3. Escreva testes e funções.\n4. Adicione CLI, logs e README.',
    tecnico:
      'Boas práticas: **injeção de dependências** simples (passe arquivos e clientes como parâmetros), **configuração por variáveis de ambiente** (nunca commite segredos), **idempotência** (rodar duas vezes não duplica efeitos), **logs estruturados** e **empacotamento** com `pyproject.toml` (entry point de console). Para agendar, use cron ou GitHub Actions. Meça tempo e memória antes de otimizar.',
  },
  analogia: {
    titulo: 'Cozinha organizada',
    texto:
      'Uma cozinha profissional tem ingredientes separados, receitas anotadas e utensílios no lugar. Quem chega depois consegue cozinhar sem perguntar nada.',
    limites:
      'Uma cozinha tem pessoas; um projeto precisa de documentação para fazer o papel delas.',
  },
  demo: {
    titulo: 'Relatório em JavaScript',
    instrucoes:
      'O código calcula a média de tempo por categoria, a mesma lógica do projeto em Python.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const chamados = [\n  { cat: "rede", min: 30 }, { cat: "rede", min: 50 }, { cat: "acesso", min: 10 },\n];\nconst por = {};\nfor (const c of chamados) { (por[c.cat] ||= []).push(c.min); }\nfor (const [k, v] of Object.entries(por)) console.log(k, v.reduce((a, b) => a + b, 0) / v.length);',
    },
  },
  tecnica: {
    titulo: 'Estrutura sugerida',
    texto:
      '- projeto/\n  - src/pacote/ (código)\n  - tests/ (pytest)\n  - README.md\n  - pyproject.toml\n  - .gitignore (inclui .venv e .env)',
  },
  diagrama: {
    titulo: 'Etapas do projeto',
    nos: [
      { forma: 'inicio', texto: 'Definir o problema e os dados' },
      { forma: 'passo', texto: 'Ambiente, estrutura e testes' },
      { forma: 'passo', texto: 'Funções, CLI e logs' },
      { forma: 'fim', texto: 'README, CI e relatório final' },
    ],
    descricao: 'Do problema ao relatório documentado.',
  },
  exemplo: {
    titulo: 'Entrada por linha de comando',
    codigo: {
      linguagem: 'python',
      fonte:
        'import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument("--arquivo", required=True)\nargs = parser.parse_args()\nprint(args.arquivo)',
    },
    comentarios: [
      { linha: 1, texto: 'argparse trata os argumentos da linha de comando.' },
      { linha: 4, texto: 'Define o argumento obrigatório --arquivo.' },
      { linha: 6, texto: 'Mostra o caminho informado.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'dados = [("a", 10), ("b", 20)]\nprint(sum(v for _, v in dados) / len(dados))',
      ['15.0'],
      '(10 + 20) / 2 = 15.0 (divisão devolve float).',
      [{ resposta: '15', feedback: '/ sempre devolve float em Python.' }],
      [],
      'python',
    ),
    mc(
      'Por que separar a lógica da entrada e saída?',
      'Para testar a lógica sem depender de arquivos ou rede',
      [
        ['Para o código ficar com menos linhas no total', 'O objetivo não é encurtar o código.'],
        ['Para impedir que outras pessoas leiam o programa', 'A separação não esconde nada.'],
      ],
      'Funções puras são fáceis de testar.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'def media(xs):\n    return sum(xs) / len(xs) if xs else 0\n\nprint(media([]))',
      ['0'],
      'Lista vazia devolve 0 antes de dividir.',
      [],
      [],
      'python',
    ),
    mc(
      'Onde guardar a senha de um serviço usado pelo script?',
      'Em variável de ambiente ou cofre, fora do repositório',
      [
        ['Direto no código, para facilitar a vida de quem clonar', 'Segredos no código vazam.'],
        ['No README, em texto simples, para quem precisar', 'O README é público no repositório.'],
      ],
      'Nunca commite segredos.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene as etapas de um projeto de automação.',
    [
      'Definir o problema e os dados de entrada',
      'Criar ambiente virtual e estrutura de pastas',
      'Escrever testes e funções de processamento',
      'Adicionar argparse, logs, README e CI',
    ],
    'Planeje, estruture, implemente e documente.',
  ),
  rec: [
    associar(
      'Associe a prática ao benefício.',
      [
        ['Ambiente virtual', 'Dependências isoladas por projeto'],
        ['argparse', 'Entrada por linha de comando'],
        ['logging', 'Rastrear o que o programa fez'],
        ['Variáveis de ambiente', 'Segredos fora do código'],
      ],
      'Práticas de projeto.',
    ),
    completar(
      'Complete: o módulo para ler argumentos da linha de comando é ___.',
      'import argparse\nparser = ___.ArgumentParser()',
      [{ aceitas: ['argparse'], feedback: 'Padrão da biblioteca padrão.' }],
      'Gera ajuda automática.',
    ),
  ],
  explique: {
    enunciado: 'Descreva a estrutura e o fluxo de uma ferramenta de relatório em Python.',
    modelo:
      'Crio um ambiente virtual e a estrutura com src, tests e README. Escrevo funções puras e testadas para ler e calcular, uso argparse para a entrada, logging para rastrear, gero o relatório em CSV ou JSON, mantenho segredos em variáveis de ambiente e rodo os testes na CI.',
    rubrica: [
      'Citou ambiente e estrutura',
      'Citou testes e funções',
      'Citou entrada, logs ou segredos',
    ],
  },
  resumo: [
    'Ambiente virtual e estrutura organizam o projeto.',
    'Funções puras e testes dão confiança.',
    'argparse, logging e relatório completam a ferramenta.',
    'Segredos ficam fora do código.',
  ],
  cards: [
    ['Isolar dependências?', 'venv.'],
    ['Entrada por CLI?', 'argparse.'],
    ['Rastrear a execução?', 'logging.'],
    ['Onde ficam segredos?', 'Variáveis de ambiente.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: estrutura, testes e CI.',
      'SQL: relatórios a partir de dados.',
      'Fundamentos de Cibersegurança: gestão de segredos.',
    ],
    profissional: 'Um projeto de automação bem entregue é um ótimo item de portfólio.',
  },
  extra: {
    contexto:
      'Neste projeto você junta tudo: ler dados, processar, validar, tratar erros, testar e gerar um relatório em uma ferramenta de linha de comando. Esse é o tipo de automação que economiza horas no trabalho e vira portfólio.',
    fundamentos:
      '**Anatomia de uma boa ferramenta**\n1. **Entrada:** argumentos de linha de comando com `argparse` (`--entrada dados.csv --saida relatorio.csv`).\n2. **Leitura:** CSV/JSON com módulos da biblioteca padrão ou pandas.\n3. **Validação:** conferir colunas e tipos; **reportar linhas inválidas** em vez de quebrar.\n4. **Processamento:** funções pequenas e puras (fáceis de testar).\n5. **Saída:** relatório (CSV, texto, JSON).\n6. **Logs:** `logging` com nível (INFO, ERROR) em vez de `print`.\n7. **Testes:** pytest para as funções centrais.\n8. **Código de saída:** `sys.exit(0)` ok; diferente de 0 em erro (útil para automação).\n\n**Estrutura de pastas sugerida:** `src/` (código), `tests/`, `README.md`, `requirements.txt`, `.gitignore`.\n\n**Passo a passo recomendado**\n- Comece com uma versão mínima que lê e imprime.\n- Adicione validação, depois o relatório, depois testes.\n- Teste com dados **sujos** (campos vazios, tipos errados).\n- Documente no README: o que faz, como instalar e como usar, com exemplo.\n\n**Qualidade:** type hints, ruff/mypy, commits pequenos no Git.',
    casos:
      '**Caso 1 — rodar a ferramenta.**\n`python -m app --entrada vendas.csv --saida resumo.csv` lê, valida e gera o resumo, imprimindo quantas linhas foram rejeitadas.\n\n**Caso 2 — arquivo sujo.**\nCom 3 linhas sem preço em 1.000, a ferramenta registra "3 linhas ignoradas (linhas 14, 77, 402)" e segue.\n\n**Caso 3 — automatizar.**\nAgende no Agendador de Tarefas/cron; o código de saída diferente de zero dispara um alerta.',
  },
});
