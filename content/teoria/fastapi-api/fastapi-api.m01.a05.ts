import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fastapi-api.m01.a05',
  resumo:
    'Testes de API: por que testar, pirâmide de testes, pytest, TestClient do FastAPI, asserts de status e corpo, fixtures, parametrização, isolamento de estado, substituição de dependências, cobertura, testes de regressão e integração contínua.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Teste é a rede de segurança das mudanças',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **teste automatizado** é um pequeno programa que **executa seu código e confere o resultado esperado**. Numa API, isso significa chamar uma rota e comparar **status e corpo** com o que se espera. Sem testes, cada alteração exige "testar tudo na mão", o que ninguém faz direito; com testes, você muda com **confiança**, porque algo quebrado é **apontado em segundos**, ainda antes de ir para produção.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'São os **checklists de um piloto antes de decolar**: sempre os mesmos itens, na mesma ordem, sem depender da memória. Quanto mais importante o voo, mais valioso é o checklist, e mais barato descobrir o problema no solo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de teste', 'O que verifica', 'Velocidade'],
              linhas: [
                ['Unitário', 'uma função isolada', 'muito rápido'],
                [
                  'De integração / de API',
                  'rotas, validação, banco, dependências juntas',
                  'rápido a médio',
                ],
                ['Ponta a ponta (E2E)', 'o sistema todo, como o usuário', 'lento'],
                ['De carga', 'desempenho sob muitos acessos', 'específico'],
                ['De segurança', 'falhas conhecidas', 'específico'],
              ],
              legenda:
                'A **pirâmide de testes**: muitos unitários e de API (rápidos e baratos), poucos ponta a ponta (lentos e frágeis).',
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
          titulo: 'TestClient e pytest',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# test_api.py   (instalar: pip install pytest httpx)\nfrom fastapi.testclient import TestClient\nfrom main import app, itens          # app e o "banco" em memória\n\nclient = TestClient(app)\n\ndef test_saude():\n    r = client.get("/saude")\n    assert r.status_code == 200\n    assert r.json() == {"status": "ok"}\n\ndef test_item_inexistente_retorna_404():\n    r = client.get("/itens/999")\n    assert r.status_code == 404\n    assert r.json()["detail"] == "Item não encontrado"\n\n# executar:   pytest -v',
              legenda:
                'O `TestClient` **chama a aplicação diretamente**, sem abrir porta de rede, e devolve respostas com `status_code`, `json()` e `headers`. O `pytest` encontra funções `test_*` e mostra, em caso de falha, **o valor esperado e o obtido**. Exemplo não executado neste ambiente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Função'],
              linhas: [
                ['assert', 'afirma que algo é verdadeiro; falha o teste se não for'],
                ['r.status_code', 'código da resposta'],
                ['r.json()', 'corpo convertido em dicionário/lista'],
                ['r.headers', 'cabeçalhos (por exemplo, Location)'],
                ['pytest -v', 'executa mostrando cada teste'],
                ['pytest -k nome', 'executa só os que casam com o nome'],
                ['pytest -x', 'para no primeiro erro'],
              ],
            },
          ],
        },
        {
          titulo: 'Estrutura de um bom teste: preparar, agir, conferir',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def test_criar_item_retorna_201_e_location():\n    # 1. PREPARAR (Arrange)\n    corpo = {"nome": "Mouse", "preco": 50}\n\n    # 2. AGIR (Act)\n    r = client.post("/itens", json=corpo)\n\n    # 3. CONFERIR (Assert)\n    assert r.status_code == 201\n    dados = r.json()\n    assert dados["nome"] == "Mouse"\n    assert r.headers["location"] == f"/itens/{dados[\'id\']}"',
              legenda:
                'Um teste deve verificar **um comportamento** e ter um nome que diga qual: `test_<ação>_<resultado esperado>`. Quando falhar, o nome já indica o problema.',
            },
          ],
        },
        {
          titulo: 'Fixtures e isolamento de estado',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import pytest\nimport main\n\n@pytest.fixture(autouse=True)\ndef limpar_estado():\n    main.itens.clear()\n    main.proximo_id = 1\n    yield                      # o teste roda aqui\n    main.itens.clear()         # limpeza depois\n\n@pytest.fixture\ndef item_criado():\n    r = client.post("/itens", json={"nome": "Teclado", "preco": 120})\n    return r.json()\n\ndef test_apagar_item(item_criado):\n    r = client.delete(f"/itens/{item_criado[\'id\']}")\n    assert r.status_code == 204\n    assert client.get(f"/itens/{item_criado[\'id\']}").status_code == 404',
              legenda:
                '**Cada teste deve começar do zero**: um teste que depende do que outro deixou é frágil, e falha só às vezes ou só em certa ordem. Fixtures preparam e limpam o ambiente.',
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
          titulo: 'Vários casos com parametrização',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '@pytest.mark.parametrize(\n    "corpo, status_esperado",\n    [\n        ({"nome": "Mouse", "preco": 50}, 201),      # válido\n        ({"nome": "A", "preco": 50}, 422),          # nome curto\n        ({"nome": "Mouse", "preco": -1}, 422),      # preço inválido\n        ({"nome": "Mouse"}, 422),                   # falta preço\n        ({}, 422),                                  # vazio\n    ],\n)\ndef test_validacao_na_criacao(corpo, status_esperado):\n    assert client.post("/itens", json=corpo).status_code == status_esperado',
              legenda:
                'Uma só função testa **vários cenários**. Inclua sempre os **limites** (zero, vazio, máximo, texto enorme) e os **casos de erro**, pois é onde os defeitos moram.',
            },
          ],
        },
        {
          titulo: 'A ideia por trás: comparar esperado e obtido',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def conferir(nome, esperado, obtido):\n    if esperado == obtido:\n        print(f"OK   {nome}")\n        return True\n    print(f"FALHOU {nome}: esperado={esperado!r} obtido={obtido!r}")\n    return False\n\ndef dobro(x):\n    return x * 2\n\nresultados = [\n    conferir("dobro de 3", 6, dobro(3)),\n    conferir("dobro de 0", 0, dobro(0)),\n    conferir("dobro de -2", -4, dobro(-2)),\n]\nprint(f"{sum(resultados)} de {len(resultados)} passaram")   # 3 de 3 passaram',
              legenda:
                'É o que o `assert` do pytest faz, com mensagens melhores e execução automática de todos os testes. Exemplo didático, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Dependências e isolamento do mundo externo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from fastapi import Depends\n\ndef obter_repositorio():\n    return RepositorioBanco()          # versão real\n\n@app.get("/chamados")\ndef listar(repo = Depends(obter_repositorio)):\n    return repo.listar()\n\n# no teste: troca a dependência real por uma versão falsa, rápida e previsível\nclass RepositorioFalso:\n    def listar(self):\n        return [{"id": 1, "titulo": "VPN"}]\n\napp.dependency_overrides[obter_repositorio] = lambda: RepositorioFalso()',
              legenda:
                '`dependency_overrides` permite testar sem banco, sem internet e sem relógio real. Lembre-se de **limpar** as substituições ao final (`app.dependency_overrides.clear()`).',
            },
          ],
        },
        {
          titulo: 'Roteiro para testar uma rota nova',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escreva o caso feliz',
                  texto: 'Entrada válida → status e corpo esperados.',
                },
                { titulo: 'Escreva os erros previstos', texto: '404, 409, 422, 401/403.' },
                { titulo: 'Teste os limites', texto: 'Vazios, extremos, tamanhos máximos.' },
                { titulo: 'Isole o estado', texto: 'Fixture que limpa antes e depois.' },
                { titulo: 'Rode tudo', texto: '`pytest`; os testes antigos continuam passando?' },
                { titulo: 'Automatize', texto: 'Execute os testes a cada commit (CI).' },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Equipes sérias rodam os testes **automaticamente a cada alteração** (integração contínua: GitHub Actions, GitLab CI, Azure Pipelines) e **bloqueiam a publicação** se algo falhar. Testes também servem de **documentação viva**: mostram, com exemplos executáveis, como a API deve se comportar. Quem escreve bons testes é visto como alguém em quem se pode confiar para mexer no sistema.',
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
              texto: '**Testes dependentes entre si** (a ordem importa): isole com fixtures.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testar a implementação, não o comportamento:** o teste quebra a cada refatoração, mesmo com o resultado certo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Só o caminho feliz:** os defeitos estão nos erros e nos limites.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testes que dependem de internet, relógio ou aleatoriedade** sem controle: viram "testes intermitentes" (*flaky*).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dados reais ou segredos nos testes:** use dados fictícios e variáveis de ambiente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`assert` sem mensagem útil** em condições complexas: comparar o objeto inteiro mostra o diff.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar testes que falham** ("depois eu arrumo"): a confiança no conjunto acaba.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Cobertura não é qualidade:** 100% das linhas executadas não significa que os comportamentos importantes foram **verificados**. Use a cobertura (`pytest --cov`) para achar o que **nunca** é testado, não como meta absoluta.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe alterou o formato da data na resposta (de `"2025-03-04"` para `"04/03/2025"`) para agradar uma tela. **Três outros sistemas** que consumiam a API quebraram em silêncio. Um teste simples que verificava `r.json()["aberto_em"]` no formato ISO teria **falhado na mesma hora** e barrado a publicação. Testes de **contrato** (formato da resposta) protegem quem depende da sua API.',
            },
          ],
        },
        {
          titulo: 'Por dentro: TDD, mocks e contratos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No **TDD** (desenvolvimento guiado por testes), escreve-se primeiro um teste que **falha**, depois o código mínimo para passar, e então se **refatora**: o ciclo vermelho–verde–refatorar. **Mocks e fakes** substituem partes externas para tornar os testes rápidos e determinísticos, mas o excesso de mocks afasta o teste da realidade, e por isso equipes combinam testes rápidos com **testes de integração** usando bancos reais descartáveis (por exemplo, em contêineres). **Testes de contrato** (como Pact e validação do OpenAPI) garantem que consumidor e provedor concordam sobre o formato. Ferramentas como **Hypothesis** geram entradas aleatórias (*property-based testing*) e acham casos que ninguém previu, e **testes de mutação** avaliam se os testes realmente detectam alterações no código.',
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
                ['Teste automatizado', 'executa o código e compara esperado x obtido'],
                ['TestClient', 'chama a API sem rede'],
                ['pytest', 'assert, fixtures, parametrize'],
                ['Isolamento', 'cada teste começa do zero'],
                ['Cenários', 'feliz, erros e limites'],
                ['CI', 'roda a cada alteração'],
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
                  'O que faz o TestClient?',
                  'chama a aplicação FastAPI diretamente, sem abrir uma porta de rede',
                ],
                ['Para que servem as fixtures?', 'preparar e limpar o ambiente de cada teste'],
                [
                  'O que é parametrizar um teste?',
                  'executar a mesma função com vários conjuntos de dados',
                ],
                [
                  'Por que isolar o estado entre testes?',
                  'para que não dependam da ordem nem se contaminem',
                ],
                [
                  '100% de cobertura garante qualidade?',
                  'não: mostra o que foi executado, não o que foi verificado',
                ],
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
                'Você concluiu a teoria de **FastAPI e APIs**.',
                'Pratique criando uma pequena API para um tema do seu trabalho (por exemplo, registrar e consultar chamados), com validação, status corretos e ao menos dez testes.',
                'Próximo passo natural: **C++**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
