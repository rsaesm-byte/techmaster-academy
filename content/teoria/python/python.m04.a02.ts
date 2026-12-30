import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m04.a02',
  resumo:
    'Testes automatizados com pytest (assert, fixtures, parametrização, mocks) e type hints com mypy e ruff para pegar erros antes de o programa rodar.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Código que se prova',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '"Funciona na minha máquina" não é um critério. **Testes automatizados** são pequenos programas que executam o seu código com entradas conhecidas e verificam se as saídas são as esperadas. Eles dão **confiança para mudar**: ao alterar algo, você roda os testes e descobre em segundos se quebrou outra coisa. As **dicas de tipo** (*type hints*) somam a isso: documentam o que cada função espera e devolve, e ferramentas como o **mypy** verificam essas promessas sem executar o código.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Testar não prova que não há bugs; prova que **os casos que você pensou** funcionam e que, no futuro, **não vão quebrar sem você perceber**. Cada bug corrigido deve virar um teste (teste de regressão).',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'pytest', texto: 'O framework de testes mais usado em Python.' },
                {
                  termo: 'Fixture',
                  texto: 'Dado ou recurso de preparação reutilizável nos testes.',
                },
                { termo: 'Type hint', texto: 'Anotação do tipo esperado: `def f(x: int) -> str`.' },
                {
                  termo: 'Linter',
                  texto: 'Ferramenta que aponta problemas de estilo e erros prováveis (ruff).',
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
          titulo: 'O primeiro teste',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# arquivo calculos.py\ndef media(valores):\n    if not valores:\n        raise ValueError("lista vazia")\n    return sum(valores) / len(valores)\n\n# arquivo test_calculos.py\nimport pytest\nfrom calculos import media\n\ndef test_media_simples():\n    assert media([2, 4, 6]) == 4\n\ndef test_media_lista_vazia():\n    with pytest.raises(ValueError):\n        media([])',
              legenda:
                'Arquivos `test_*.py`, funções `test_*` e `assert` simples. Rode com `pytest` no terminal.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Um bom teste segue **Arrange, Act, Assert**: preparar os dados, executar a ação e verificar o resultado. Um teste, uma ideia.',
            },
          ],
        },
        {
          titulo: 'Parametrização e fixtures',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import pytest\n\n@pytest.mark.parametrize("entrada, esperado", [\n    ([1, 2, 3], 2),\n    ([10], 10),\n    ([0, 0], 0),\n])\ndef test_media(entrada, esperado):\n    assert media(entrada) == esperado\n\n@pytest.fixture\ndef notas():\n    return [8, 6, 10]\n\ndef test_media_fixture(notas):\n    assert media(notas) == 8',
              legenda:
                '`parametrize` roda o mesmo teste com vários dados; a fixture prepara dados e é recebida pelo nome como parâmetro.',
            },
          ],
        },
        {
          titulo: 'Type hints',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def aplicar_desconto(preco: float, taxa: float = 0.1) -> float:\n    return round(preco * (1 - taxa), 2)\n\nnomes: list[str] = ["ana", "bia"]\nestoque: dict[str, int] = {"caneta": 10}\n\ndef achar(nomes: list[str], alvo: str) -> int | None:    # int ou None (3.10+)\n    return nomes.index(alvo) if alvo in nomes else None',
              legenda:
                'Python **não impõe** os tipos na execução: são para pessoas e ferramentas. O mypy verifica: `mypy arquivo.py`.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Função'],
              linhas: [
                ['pytest', 'roda os testes'],
                ['pytest-cov', 'mede a cobertura (quais linhas os testes executam)'],
                ['mypy / pyright', 'verificação de tipos'],
                ['ruff', 'linter e formatador muito rápido'],
                ['pre-commit', 'roda essas verificações antes de cada commit'],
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
          titulo: 'Testando com um dublê (mock)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando a função depende de algo externo (internet, banco, relógio), o teste não deve depender disso. Um **mock** substitui a dependência por um objeto controlado.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from unittest.mock import patch\n\ndef cotacao_dolar():\n    import requests\n    return requests.get("https://api.exemplo.com/dolar", timeout=5).json()["valor"]\n\ndef preco_em_reais(usd):\n    return round(usd * cotacao_dolar(), 2)\n\ndef test_preco_em_reais():\n    with patch("__main__.cotacao_dolar", return_value=5.0):\n        assert preco_em_reais(10) == 50.0',
              legenda:
                'O teste fica rápido, previsível e sem rede. (O caminho do `patch` deve apontar para onde o nome é **usado**.)',
            },
          ],
        },
        {
          titulo: 'Fluxo de trabalho com testes',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escreva o teste que falha',
                  texto: 'Descreva o comportamento esperado em um teste novo (vermelho).',
                },
                {
                  titulo: 'Faça passar',
                  texto: 'Escreva o código mínimo para ele passar (verde).',
                },
                {
                  titulo: 'Melhore',
                  texto: 'Refatore com segurança, rodando os testes a cada passo.',
                },
                {
                  titulo: 'Repita',
                  texto: 'Esse ciclo é o TDD (desenvolvimento guiado por testes).',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Ao encontrar um bug ("média de lista com None quebra"), escreva primeiro um teste que reproduz o problema, depois corrija. O teste fica para sempre protegendo esse caso.',
            },
          ],
        },
        {
          titulo: 'Cobertura e CI',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '`pytest --cov` mostra a porcentagem do código executado pelos testes. Cobertura alta **não garante** qualidade (é possível executar uma linha sem verificar nada), mas cobertura baixa indica áreas não testadas. Em projetos reais, os testes rodam automaticamente a cada envio de código (integração contínua, como o GitHub Actions) e bloqueiam a entrada de mudanças que os quebram.',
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
                '**Testes dependentes entre si ou da ordem.** Cada teste deve ser independente e poder rodar sozinho.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testar a implementação, não o comportamento.** Testes que quebram a cada refatoração, mesmo sem mudar o resultado, atrapalham em vez de ajudar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testes que dependem de rede, relógio ou aleatoriedade.** Ficam instáveis ("flaky"). Use mocks, fixe a data e a semente aleatória.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar cegamente nos type hints.** Eles não são validados em tempo de execução. Dados vindos de fora (JSON, formulários) precisam de validação real (Pydantic).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Um teste que **nunca falha** é inútil. Confira ao menos uma vez que ele falha quando o código está errado (altere o código de propósito e veja o teste ficar vermelho).',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Nomeie os testes pelo comportamento: `test_media_de_lista_vazia_gera_erro`.',
                'Teste os casos de borda: vazio, zero, negativo, enorme, texto com acento.',
                'Rode `ruff check` e `mypy` junto com os testes no CI.',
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
                ['pytest', 'arquivos test_*.py; assert simples'],
                ['pytest.raises', 'verifica que um erro é lançado'],
                ['parametrize', 'mesmo teste, vários dados'],
                ['fixture', 'preparação reutilizável'],
                ['mock / patch', 'substitui dependências externas'],
                ['type hints + mypy', 'verificação de tipos sem executar'],
                ['ruff', 'lint e formatação'],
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
                  'Como verificar que uma função lança ValueError?',
                  'with pytest.raises(ValueError):',
                ],
                [
                  'O que são testes de regressão?',
                  'testes que impedem a volta de bugs já corrigidos',
                ],
                ['Python valida type hints ao executar?', 'não'],
                [
                  'Por que mockar chamadas de rede nos testes?',
                  'rapidez, previsibilidade e independência',
                ],
                ['O que mede a cobertura?', 'a parte do código executada pelos testes'],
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
                'Próxima aula: **concorrência com threads e asyncio**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
