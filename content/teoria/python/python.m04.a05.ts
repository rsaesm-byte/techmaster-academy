import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m04.a05',
  resumo:
    'Juntar tudo em uma ferramenta de linha de comando de verdade: estrutura do projeto, argparse, leitura de dados, validação, processamento, relatório, testes e boas práticas de entrega.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O projeto que fecha o curso',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Você vai montar uma **ferramenta de automação** em Python: um programa de linha de comando que **lê** um arquivo de dados, **valida** cada registro, **processa** (calcula, agrupa, filtra), **gera um relatório** e vem com **testes**. É o tipo de ferramenta que automatiza tarefas repetitivas de um analista de suporte, de dados ou de operações: consolidar planilhas, auditar logs, conferir cadastros, gerar relatórios diários.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Projetos pequenos viram bons quando têm **fronteiras claras**: entrada (ler), regras (validar e processar) e saída (relatório) em módulos separados, cada um testável isoladamente. Essa separação é o que permite trocar o CSV por uma API, ou o relatório de texto por Excel, sem reescrever tudo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'CLI', texto: 'Interface de linha de comando.' },
                { termo: 'argparse', texto: 'Módulo padrão para ler argumentos do terminal.' },
                {
                  termo: 'Pipeline',
                  texto: 'Sequência de etapas: ler, validar, processar, reportar.',
                },
                {
                  termo: 'Idempotência',
                  texto: 'Rodar duas vezes com os mesmos dados produz o mesmo resultado.',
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
          titulo: 'Estrutura do projeto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'relatorio-vendas/\n├── pyproject.toml          # nome, versão, dependências\n├── README.md               # o que faz, como instalar e usar\n├── src/relatorio/\n│   ├── __init__.py\n│   ├── cli.py              # argparse e função main()\n│   ├── leitura.py          # ler CSV/JSON\n│   ├── validacao.py        # regras e mensagens de erro\n│   ├── processamento.py    # cálculos e agrupamentos\n│   └── relatorio.py        # gerar texto/CSV/HTML\n├── tests/\n│   ├── test_validacao.py\n│   └── test_processamento.py\n└── exemplos/vendas.csv     # dados SINTÉTICOS de demonstração',
              legenda: 'Um módulo por responsabilidade; testes espelhando os módulos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Use apenas **dados fictícios** nos exemplos e nos testes. Dados reais de clientes ou de empresa não devem ir para repositórios nem para exemplos públicos.',
            },
          ],
        },
        {
          titulo: 'A porta de entrada: argparse',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import argparse\nfrom pathlib import Path\n\ndef criar_parser():\n    p = argparse.ArgumentParser(description="Gera o relatório de vendas.")\n    p.add_argument("arquivo", type=Path, help="CSV de entrada")\n    p.add_argument("--saida", type=Path, default=Path("relatorio.txt"))\n    p.add_argument("--regiao", help="filtrar por região")\n    p.add_argument("--min-total", type=float, default=0)\n    return p\n\ndef main(argv=None):\n    args = criar_parser().parse_args(argv)\n    ...   # chama leitura, validação, processamento e relatório\n    return 0\n\nif __name__ == "__main__":\n    raise SystemExit(main())',
              legenda:
                '`main(argv=None)` aceita uma lista, o que permite testar a CLI sem terminal. O código de saída 0 indica sucesso.',
            },
          ],
        },
        {
          titulo: 'Validar: separar o bom do ruim',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Venda:\n    produto: str\n    regiao: str\n    qtd: int\n    preco: float\n\ndef validar(linha: dict, numero: int) -> Venda:\n    try:\n        qtd = int(linha["qtd"])\n        preco = float(linha["preco"])\n    except (KeyError, ValueError) as erro:\n        raise ValueError(f"linha {numero}: campo ausente ou inválido ({erro})") from erro\n    if qtd <= 0 or preco < 0:\n        raise ValueError(f"linha {numero}: qtd deve ser positiva e preço, não negativo")\n    return Venda(linha["produto"].strip(), linha["regiao"].strip().title(), qtd, preco)',
              legenda:
                'Cada erro diz **qual linha** falhou e **por quê**. O relatório final pode listar os registros rejeitados.',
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
          titulo: 'O pipeline completo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Ler',
                  texto: '`csv.DictReader` percorre o arquivo linha a linha (sem carregar tudo).',
                },
                {
                  titulo: 'Validar',
                  texto:
                    'Cada linha vira `Venda` ou vai para uma lista de rejeitadas com o motivo.',
                },
                {
                  titulo: 'Processar',
                  texto: 'Somas por região e por produto, ranking, totais gerais.',
                },
                {
                  titulo: 'Reportar',
                  texto:
                    'Texto alinhado (ou CSV/HTML) com o resumo, o ranking e as linhas rejeitadas.',
                },
                {
                  titulo: 'Sair com código certo',
                  texto:
                    '0 se tudo certo; diferente de 0 se houve erro fatal (arquivo inexistente, formato inválido).',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from collections import defaultdict\n\ndef total_por_regiao(vendas):\n    totais = defaultdict(float)\n    for v in vendas:\n        totais[v.regiao] += v.qtd * v.preco\n    return dict(sorted(totais.items(), key=lambda kv: kv[1], reverse=True))',
              legenda:
                'O processamento é uma função pura: recebe dados e devolve dados, sem ler arquivos nem imprimir. Por isso é trivial de testar.',
            },
          ],
        },
        {
          titulo: 'Os testes',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import pytest\nfrom relatorio.validacao import validar\nfrom relatorio.processamento import total_por_regiao\n\ndef test_validar_aceita_linha_boa():\n    v = validar({"produto": " caneta ", "regiao": "sul", "qtd": "3", "preco": "2.5"}, 1)\n    assert (v.produto, v.regiao, v.qtd) == ("caneta", "Sul", 3)\n\n@pytest.mark.parametrize("qtd", ["0", "-1", "abc"])\ndef test_validar_rejeita_qtd_invalida(qtd):\n    with pytest.raises(ValueError):\n        validar({"produto": "x", "regiao": "Sul", "qtd": qtd, "preco": "1"}, 7)\n\ndef test_total_por_regiao_ordena_do_maior_para_o_menor():\n    ...',
              legenda:
                'Teste o caminho feliz, as bordas e as falhas esperadas. Um teste a mais de ponta a ponta (CLI com arquivo temporário) fecha o conjunto.',
            },
          ],
        },
        {
          titulo: 'Entrega e uso',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'O que fazer'],
              linhas: [
                ['README', 'objetivo, instalação, exemplos de uso, formato do arquivo de entrada'],
                ['Dependências', '`pyproject.toml` ou `requirements.txt` com versões'],
                [
                  'Instalação',
                  '`pip install -e .` e, no `pyproject`, um script de console (`relatorio = "relatorio.cli:main"`)',
                ],
                [
                  'Automação',
                  'agendar com cron (Linux) ou Agendador de Tarefas (Windows), ou GitHub Actions',
                ],
                ['Registro', '`logging` em arquivo, com data e nível'],
                ['Versionamento', 'Git, com commits pequenos e mensagens claras'],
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
                '**Um arquivo gigante com tudo.** Mistura leitura, regras e saída, e não dá para testar nada isolado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Parar no primeiro registro ruim.** Em dados reais sempre há linhas defeituosas. Colete os erros, processe o que for válido e reporte o resto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sobrescrever a saída sem avisar.** Mostre onde gravou e use um nome com data ou confirme antes de substituir.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar na formatação regional.** Planilhas brasileiras usam vírgula decimal e ponto e vírgula como separador; trate (`delimiter=";"`, `replace(",", ".")`) ou documente o formato exigido.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Automação roda **sem ninguém olhando**. Antes de agendar, garanta: logs claros, códigos de saída corretos, alerta em caso de falha, **modo de simulação** (`--dry-run`) para ações destrutivas e proteção contra rodar duas vezes ao mesmo tempo. Nunca grave senhas e tokens no código: use variáveis de ambiente.',
            },
          ],
        },
        {
          titulo: 'Autoavaliação do projeto',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Esperado'],
              linhas: [
                ['Eu consigo rodar do zero em outra máquina seguindo o README?', 'sim'],
                ['Os testes passam e cobrem as regras importantes?', 'sim'],
                ['Uma linha com defeito derruba o programa?', 'não, é reportada'],
                ['Há dados reais no repositório?', 'não, só sintéticos'],
                ['Dá para trocar a fonte de dados mexendo em um módulo só?', 'sim'],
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
                ['Pipeline', 'ler, validar, processar, reportar'],
                ['Separar', 'entrada, regras e saída em módulos'],
                ['argparse', 'CLI com argumentos e ajuda automática'],
                ['Funções puras', 'fáceis de testar'],
                ['Erros', 'coletar e reportar, não abortar'],
                ['Entrega', 'README, testes, dependências e logs'],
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
                ['Por que `main(argv=None)`?', 'permite testar a CLI sem terminal'],
                [
                  'O que é uma função pura?',
                  'só depende dos argumentos e não tem efeitos colaterais',
                ],
                ['Por que usar dados sintéticos?', 'evitar expor informações reais'],
                ['O que fazer com linhas inválidas?', 'reportar com número da linha e motivo'],
                ['O que o código de saída 0 significa?', 'sucesso'],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **Python**. Aplique o projeto final com os seus próprios dados sintéticos e publique o repositório.',
                'Caminhos naturais: **SQL e bancos**, **FastAPI e Pydantic em profundidade**, **análise de dados** e **engenharia de dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
