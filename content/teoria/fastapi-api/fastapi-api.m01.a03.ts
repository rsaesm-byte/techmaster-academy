import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fastapi-api.m01.a03',
  resumo:
    'Validação de dados com Pydantic: modelos BaseModel, tipos, Field com restrições, corpo de requisição, validadores personalizados, mensagens de erro 422, modelos de entrada e saída, response_model, dados sensíveis, aninhamento e valores opcionais.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Nunca confie na entrada',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Toda API recebe dados de **fora**: de usuários, de outros sistemas, às vezes de atacantes. Sem validação, um texto onde se esperava número, um preço negativo ou um campo faltando **quebram a aplicação** ou, pior, entram silenciosamente no banco. O **Pydantic** permite **declarar o formato esperado** (campos, tipos e regras) como uma classe; o FastAPI usa essa declaração para **ler o corpo JSON**, **validar**, **converter** e, se algo estiver errado, **responder com um erro 422** e uma **mensagem clara** indicando qual campo falhou e por quê.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **portaria de um prédio**: ela confere o documento (tipo), confirma a lista de visitantes (regras) e recusa quem não está na lista **antes** que entre. O morador (sua lógica de negócio) só recebe visitas já conferidas.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\nclass ItemEntrada(BaseModel):\n    nome: str = Field(min_length=2, max_length=60)\n    preco: float = Field(gt=0, description="Preço em reais")\n    quantidade: int = Field(default=1, ge=0)\n    categoria: str | None = None\n\n@app.post("/itens")\ndef criar(item: ItemEntrada):\n    return {"recebido": item.model_dump()}',
              legenda:
                'A anotação `item: ItemEntrada` diz ao FastAPI: **o corpo do pedido deve ter esta forma**. (Pydantic v2: `model_dump()`; na v1 era `dict()`.) Exemplo não executado neste ambiente.',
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
          titulo: 'O que a validação faz por você',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Entrada (JSON)', 'Resultado', 'Por quê'],
              linhas: [
                [
                  '{"nome":"Mouse","preco":50}',
                  'aceito (quantidade = 1 por padrão)',
                  'dentro das regras',
                ],
                [
                  '{"nome":"Mouse","preco":"50"}',
                  'aceito: preco vira 50.0',
                  'o Pydantic converte texto numérico no modo padrão ("lax")',
                ],
                ['{"nome":"A","preco":50}', '422', 'nome muito curto'],
                ['{"nome":"Mouse","preco":-5}', '422', 'preco deve ser maior que 0'],
                ['{"nome":"Mouse"}', '422', 'campo obrigatório ausente'],
                ['{"nome":"Mouse","preco":"barato"}', '422', 'não é um número'],
              ],
              legenda:
                'O modo `strict` do Pydantic desativa a conversão de tipos quando se deseja rigor total.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Resposta 422 (formato aproximado, Pydantic v2):\n{\n  "detail": [\n    {"type": "string_too_short", "loc": ["body", "nome"],\n     "msg": "String should have at least 2 characters"},\n    {"type": "greater_than", "loc": ["body", "preco"],\n     "msg": "Input should be greater than 0"}\n  ]\n}',
              legenda:
                '`loc` aponta **onde** (corpo → campo), `msg` explica **o que** está errado. O cliente pode mostrar a mensagem ao usuário ou destacar o campo.',
            },
          ],
        },
        {
          titulo: 'Restrições comuns do Field',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Restrição', 'Aplica-se a', 'Significado'],
              linhas: [
                ['min_length / max_length', 'texto, listas', 'tamanho mínimo e máximo'],
                [
                  'gt / ge / lt / le',
                  'números',
                  'maior que, maior ou igual, menor que, menor ou igual',
                ],
                ['pattern', 'texto', 'expressão regular'],
                ['default / default_factory', 'qualquer', 'valor padrão'],
                ['description / examples', 'qualquer', 'documentação em /docs'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from pydantic import BaseModel, Field, field_validator, EmailStr   # EmailStr exige: pip install email-validator\n\nclass UsuarioEntrada(BaseModel):\n    nome: str = Field(min_length=2)\n    email: EmailStr\n    matricula: str = Field(pattern=r"^[A-Z]{2}\\d{4}$")     # ex.: AB1234\n\n    @field_validator("nome")\n    @classmethod\n    def nome_sem_espacos_nas_pontas(cls, v: str) -> str:\n        return v.strip()',
              legenda:
                'Validadores personalizados rodam **depois** das verificações básicas. A expressão regular exige **duas letras maiúsculas e quatro dígitos**. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Modelos de entrada e de saída',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class UsuarioEntrada(BaseModel):\n    nome: str\n    email: EmailStr\n    senha: str = Field(min_length=8)\n\nclass UsuarioSaida(BaseModel):\n    id: int\n    nome: str\n    email: EmailStr             # repare: SEM senha\n\n@app.post("/usuarios", response_model=UsuarioSaida, status_code=201)\ndef criar_usuario(u: UsuarioEntrada):\n    gravado = {"id": 1, "nome": u.nome, "email": u.email, "senha_hash": "..."}   # nunca a senha em texto puro\n    return gravado          # o response_model FILTRA: só id, nome e email saem',
              legenda:
                '`response_model` define e **filtra** o que sai: um campo sensível esquecido no retorno **não vaza**. Guarde senhas apenas como **hash** com algoritmo próprio para isso (bcrypt, Argon2).',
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
          titulo: 'A ideia por trás, em Python puro',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def validar_item(dados: dict):\n    erros = []\n    nome = dados.get("nome")\n    if not isinstance(nome, str) or not (2 <= len(nome) <= 60):\n        erros.append({"campo": "nome", "erro": "texto de 2 a 60 caracteres"})\n    preco = dados.get("preco")\n    if not isinstance(preco, (int, float)) or isinstance(preco, bool) or preco <= 0:\n        erros.append({"campo": "preco", "erro": "número maior que 0"})\n    return erros\n\nprint(validar_item({"nome": "Mouse", "preco": 50}))       # []\nprint(validar_item({"nome": "A", "preco": -1}))\n# [{\'campo\': \'nome\', \'erro\': ...}, {\'campo\': \'preco\', \'erro\': ...}]',
              legenda:
                'Note que o código coleta **todos** os erros de uma vez (e não só o primeiro): melhor experiência para quem consome a API. O Pydantic faz isso de forma declarativa, com mensagens padronizadas. Exemplo didático, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Modelos aninhados e listas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class Anexo(BaseModel):\n    nome_arquivo: str\n    tamanho_kb: int = Field(ge=0)\n\nclass ChamadoEntrada(BaseModel):\n    titulo: str = Field(min_length=5)\n    prioridade: int = Field(ge=1, le=4)\n    anexos: list[Anexo] = []        # lista de objetos validados\n\n# corpo aceito:\n# {"titulo": "VPN não conecta", "prioridade": 2, "anexos": [{"nome_arquivo": "log.txt", "tamanho_kb": 12}]}',
              legenda:
                'Cada anexo é validado individualmente, e o erro aponta a posição, por exemplo `["body","anexos",0,"tamanho_kb"]`. Valores padrão **mutáveis** como `[]` são seguros no Pydantic (cada instância recebe sua cópia).',
            },
          ],
        },
        {
          titulo: 'Enums para valores permitidos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from enum import Enum\n\nclass Status(str, Enum):\n    aberto = "aberto"\n    em_andamento = "em_andamento"\n    fechado = "fechado"\n\nclass Atualizacao(BaseModel):\n    status: Status        # qualquer outro valor → 422, e /docs mostra a lista permitida',
              legenda:
                'Uma lista fechada de valores evita variações como "Aberto", "ABERTO" e "open".',
            },
          ],
        },
        {
          titulo: 'Roteiro para desenhar uma entrada segura',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste os campos',
                  texto: 'Quais são necessários e quais são opcionais?',
                },
                {
                  titulo: 'Escolha tipos e limites',
                  texto: 'Tamanhos máximos, faixas numéricas, padrões.',
                },
                {
                  titulo: 'Separe entrada e saída',
                  texto: 'Modelos distintos; a saída nunca inclui segredos.',
                },
                {
                  titulo: 'Prefira listas fechadas',
                  texto: 'Enum ou `Literal` para valores permitidos.',
                },
                { titulo: 'Escreva mensagens claras', texto: 'Descrição dos campos em `Field`.' },
                {
                  titulo: 'Teste entradas inválidas',
                  texto: 'Faltando, vazio, enorme, tipo errado, caracteres estranhos.',
                },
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
                'Validar **na borda** (a entrada da API) é uma das defesas mais baratas e eficazes de segurança: reduz injeções, estouros e erros de lógica. Além disso, **contratos claros** (modelos documentados em `/docs`) diminuem discussões entre as equipes de front-end, back-end e integrações.',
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
                '**Devolver o mesmo modelo de entrada e saída:** vazam-se campos como senha e dados internos. Use `response_model`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Validar só no front-end:** quem chama a API direto ignora o navegador. A validação do servidor é **obrigatória**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sem tamanho máximo em textos e listas:** pedidos gigantes consomem memória (negação de serviço).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Regex complexa** que pode travar com certos textos (ReDoS) e que tenta validar e-mails ou documentos "perfeitamente". Prefira validadores prontos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mensagens de erro que revelam demais** (caminhos de arquivo, trechos de SQL, versões).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar versões do Pydantic:** a v2 mudou nomes (`model_dump`, `field_validator`, `pattern`). Confira a versão instalada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Aceitar campos extras sem querer** quando a política deve ser rígida: configure `extra="forbid"` se precisar.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Validar não é autorizar.** Um corpo válido de um usuário **sem permissão** continua sendo um pedido indevido. Autenticação e autorização são camadas separadas.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma rota `POST /usuarios` retornava o objeto gravado diretamente do banco. Quando a tabela ganhou a coluna `senha_hash`, **o hash passou a ser devolvido a todos** os clientes, sem que ninguém mudasse a rota. Com um `response_model` listando apenas `id`, `nome` e `email`, a coluna nova **não sairia**. Definir explicitamente o que **sai** é tão importante quanto validar o que **entra**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o Pydantic valida',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Pydantic v2 compila cada modelo em um **esquema** executado por um núcleo escrito em **Rust** (`pydantic-core`), o que o torna muito rápido. A validação percorre os campos, tenta **converter** valores conforme o tipo (no modo *lax*) e **acumula** todos os erros antes de falhar. Os modelos geram **JSON Schema**, base do OpenAPI e da documentação interativa. Há tipos prontos úteis em APIs: `HttpUrl`, `EmailStr`, `UUID`, `datetime`, `Decimal` (para dinheiro, evitando erros de ponto flutuante), `SecretStr` (não aparece em logs). A mesma biblioteca valida **configurações** (`pydantic-settings`, lendo variáveis de ambiente), o que ajuda a manter segredos fora do código.',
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
                ['Pydantic', 'declara a forma dos dados'],
                ['422', 'entrada inválida, com loc e msg'],
                ['Field', 'min_length, gt, ge, le, pattern'],
                ['response_model', 'filtra a saída'],
                ['Entrada x saída', 'modelos separados'],
                ['Validar no servidor', 'sempre'],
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
                  'O que faz um modelo Pydantic no FastAPI?',
                  'define e valida o formato do corpo da requisição',
                ],
                ['Que status devolve uma entrada inválida?', '422 Unprocessable Entity'],
                ['Para que serve o response_model?', 'definir e filtrar o que a API devolve'],
                [
                  'Por que separar modelos de entrada e saída?',
                  'para não expor campos sensíveis ou internos',
                ],
                ['Validar no front-end basta?', 'não: o servidor deve sempre validar'],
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
                'Próxima aula: **Códigos de status e respostas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
