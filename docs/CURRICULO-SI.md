# Cobertura do curso de Sistemas de Informação

Objetivo: o TechMaster deve cobrir **tudo** o que um curso de Sistemas de Informação
aborda (fase 1) e só depois abrir as **especializações**, começando por **IA e
desenvolvimento** (fase 2).

> Aviso honesto: este mapa usa a grade típica de SI no Brasil (diretrizes da SBC/MEC),
> **não a grade oficial da Impacta**, que ainda não foi conferida. Quando o Rick enviar a
> grade (ou o plano de ensino de cada disciplina), este arquivo deve ser corrigido.
> Contagens abaixo vêm de `content/*/disciplina.ts` em 2026-12-12.

## Fase 1: núcleo de Sistemas de Informação

Legenda: ✅ coberto (≥ 15 aulas) · 🟡 parcial (5–14 aulas) · ❌ sem conteúdo

| Eixo do curso                                          | Onde está no TechMaster                                                               | Situação |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------- | -------- |
| Lógica e algoritmos                                    | `logica` (10) + labs de algoritmos                                                    | 🟡       |
| Linguagens (Python, JS, Java, C#, C++)                 | `python`, `javascript`, `java`, `csharp`, `cpp`                                       | ✅       |
| Programação orientada a objetos                        | `poo` (5) + aulas por linguagem                                                       | 🟡       |
| Estruturas de dados                                    | lab `estruturas` (sem trilha de aulas)                                                | 🟡       |
| Banco de dados (modelagem, SQL, transações)            | `bancos` (10) + `sql` (10)                                                            | ✅       |
| Desenvolvimento web                                    | `web` (20) + `javascript`                                                             | ✅       |
| Engenharia de software (UML, arquitetura, testes)      | `engsoft` (5)                                                                         | 🟡       |
| Análise e projeto de sistemas (UML, casos de uso)      | só menções em `engsoft`                                                               | ❌       |
| Gestão de projetos (Scrum, PMBOK, custos, riscos)      | só Scrum básico em `engsoft`                                                          | ❌       |
| UX/UI e IHC                                            | `ux` (5)                                                                              | 🟡       |
| Arquitetura e organização de computadores              | `fundamentos` (20)                                                                    | ✅       |
| Sistemas operacionais (processos, memória, arquivos)   | `so` (5, nova) + `fundamentos` + `infra` (5)                                          | 🟡       |
| Redes de computadores                                  | `redes` (10) + `redescorp` (20)                                                       | ✅       |
| Servidores e infraestrutura                            | `servcorp` (20) + `infra` (5)                                                         | ✅       |
| Segurança da informação                                | `ciberseguranca` (5) + `servcorp`                                                     | 🟡       |
| Governança de TI (ITIL, COBIT, ISO 27001), LGPD        | `governanca` (5: ITIL, ISO 27001, LGPD, riscos, SLA)                                  | 🟡       |
| Sistemas de Informação nas organizações (ERP, CRM, BI) | `sio` (5: tipos de SI, ERP, CRM, BI, processos)                                       | 🟡       |
| Gestão de projetos                                     | `projetos` (5: EAP, caminho crítico, PERT, EVM, ágil)                                 | 🟡       |
| Empreendedorismo, ética e carreira                     | `carreira` (5: Canvas, equilíbrio, MVP, ética, preço)                                 | 🟡       |
| Projeto integrador                                     | `integrador` (5: escopo, histórias, construção, qualidade e LGPD, README e portfólio) | 🟡       |
| Sistemas de informação nas organizações (ERP, CRM, BI) | —                                                                                     | ❌       |
| Matemática: discreta, cálculo, álgebra linear          | `matematica` (5: vetores, matrizes, derivada)                                         | 🟡       |
| Estatística e probabilidade                            | `matematica` (5: estatística, Bayes)                                                  | 🟡       |
| Inteligência artificial (introdução)                   | `ia` (20) + `prompt` (20)                                                             | ✅       |
| Empreendedorismo, ética e legislação em TI             | —                                                                                     | ❌       |
| Projeto integrador / TCC                               | `javascript` m03 (projeto de tarefas)                                                 | 🟡       |

## Ordem de ataque (da lacuna que mais pesa à menor)

1. **Estruturas de dados e algoritmos**: trilha de aulas ligada aos labs que já existem.
2. **Engenharia de software ampliada**: UML, casos de uso, arquitetura, Scrum a fundo.
3. ~~Banco de dados ampliado~~ (feito: ER avançado, relacional, mapeamento, álgebra, NoSQL).
   (O Rick está estudando exatamente isso agora.)
4. ~~Sistemas operacionais~~ (feito: processos, escalonamento, memória virtual, deadlock, arquivos; faltam E/S, segurança do SO e sistemas distribuídos).
5. ~~Matemática e estatística para IA~~ (feito o módulo 1: estatística, probabilidade, vetores, matrizes e gradiente; faltam matemática discreta, lógica proposicional e combinatória).
6. ~~Governança, riscos e LGPD~~ (feito); **SI nas organizações (ERP, CRM, BI)** também está feito; **gestão de projetos** e **empreendedorismo, ética e carreira** também estão feitos, e o **projeto integrador** também.
7. **Empreendedorismo, ética e projeto integrador**.

Cada item entra como disciplina (ou módulos novos) seguindo `docs/CONTEUDO.md`, com
14 etapas por aula, questões com solução testada no CI e, onde fizer sentido, um
laboratório visual no motor de simulações.

## Fase 2: especialização em IA e desenvolvimento

Só começa depois do núcleo. Rascunho do que vem:

- **IA/ML**: Python para dados (NumPy/pandas), estatística aplicada, regressão e
  classificação, avaliação de modelos, redes neurais, NLP, LLMs, RAG, agentes e MCP,
  MLOps, ética e IA responsável.
- **Desenvolvimento**: TypeScript/React avançado, APIs (REST, FastAPI), testes,
  arquitetura limpa, mensageria, containers, CI/CD, nuvem, observabilidade.
- Projeto final integrando os dois (aplicação com modelo de IA publicada).

## Análise de dados (feito)

Pedido do Rick em 2026-12-13, entregue como a disciplina `analise-dados` (escola F, nível Intermediário, 5 aulas):
ciclo da análise e tipos de dados, limpeza, média/mediana/outliers (IQR), agrupar e agregar (GROUP BY) e
visualização com correlação. Exercícios em JavaScript com dados sintéticos. Pendente para uma versão futura:
NumPy/pandas de verdade, histogramas interativos e um projeto de análise ponta a ponta (fase 2).

## Python para Dados (fase 2, primeira disciplina)

Disciplina `python-dados` (escola F, 5 aulas): tabela como lista de dicionários, NumPy e vetorização,
pandas (Series, DataFrame, filtros), groupby e merge, limpeza e valores ausentes. NumPy e pandas
não rodam no navegador (Pyodide foi descartado por tamanho e CSP): cada aula ensina a função da
biblioteca e o aluno resolve o mesmo problema em Python puro, corrigido pelo interpretador próprio
(`src/engines/python`). O laboratório vinculado reaproveita `/lab/fatias` e `/lab/outliers`.

## Machine Learning com Python (fase 2, IA)

Disciplina `ml-python` (escola K, 5 aulas): regressão linear por mínimos quadrados, gradiente
descendente, treino/teste e overfitting, métricas (precisão e revocação) e k-means. Tudo é
construído à mão em Python puro, corrigido pelo interpretador próprio; scikit-learn não roda no
navegador. Laboratórios vinculados: `/lab/regressao` (gradiente descendente e taxa de aprendizagem) e
`/lab/outliers` (sensibilidade da regressão a pontos fora do padrão). Complementa a disciplina `ia` (k-NN, redes neurais, LLMs).

## APIs com FastAPI (fase 2, desenvolvimento)

Disciplina `fastapi-api` (escola C, 5 aulas): rotas e métodos, parâmetros de caminho e de consulta,
validação com Pydantic, códigos de status e testes de API. O FastAPI não roda no navegador: cada
aula mostra o código real do framework (somente leitura) e o desafio reimplementa a lógica
(roteamento, extração de parâmetros, validação, escolha do status, comparação de respostas) em
Python puro, corrigido pelo interpretador próprio. O laboratório vinculado é `/lab/http`.

## GitHub (matéria completa)

Disciplina `github` (escola F, 8 aulas em 2 módulos). Módulo 1, colaborar: Git por dentro
(commits, branches, ancestrais), remotos/clone/push/fork, pull requests e revisão, issues e
conflitos de merge. Módulo 2, automatizar e publicar: GitHub Actions e CI, segurança
(segredos, tokens, 2FA, Dependabot), releases e versionamento semântico, Pages, README e
portfólio. O GitHub real não roda no navegador: os exemplos de comandos e YAML são de leitura e
cada desafio reimplementa a lógica em Python puro (grafo de commits, comparação local/remoto,
regras de proteção de PR, merge de três vias, ordem dos jobs, busca de segredos, SemVer,
checagem de README). Laboratórios vinculados: `/lab/git` e `/lab/conflito` (merge de três vias com marcadores e resolução).

## LLMs e RAG na prática (especialização em IA)

Disciplina `llm-rag` (escola K, 5 aulas em 1 módulo): tokens e janela de contexto, embeddings e
similaridade de cosseno, chunking com sobreposição, recuperação top-k e montagem do prompt com
fontes numeradas e recusa. Nenhum modelo real roda no navegador: cada desafio reimplementa a
lógica em Python puro (`truncar_contexto`, `mais_parecido`, `dividir`, `recuperar`,
`montar_prompt`) e é corrigido por execução. Laboratórios vinculados: `/lab/cosseno` e
`/lab/temperatura`.

Disciplina `engenharia-dados` (escola K, 5 aulas em 1 módulo): ETL, qualidade de dados, formatos e
particionamento, carga incremental idempotente (upsert) e orquestração por DAG. Desafios em Python
corrigidos pelo interpretador: `transformar`, `validar`, `particionar`, `carga_incremental`,
`ordem_execucao`. Conteúdo próprio com dados fictícios; não é a grade oficial da Impacta.

Disciplina `vue` (escola D, 5 aulas em 1 módulo), parte do grupo de estudo "Stack de desenvolvimento da
empresa": interpolação e componentes, diretivas, reatividade (ref, computed, watch), props e eventos, consumo de
API com os quatro estados de tela e rotas. Os desafios reimplementam a lógica em JavaScript puro; o Vue em si não roda
no navegador do app.

Disciplina `sql-server` (escola H, 5 aulas em 1 módulo), parte do grupo "Stack de desenvolvimento da empresa":
tipos e visão geral do T-SQL, consultas (TOP, ISNULL, CASE, anti-join), transações com TRY...CATCH e
isolamento, views, procedures e triggers, e índices com filtros SARGable. Os desafios usam SQL portátil
(LEFT JOIN, GROUP BY/HAVING) e lógica em JavaScript; recursos exclusivos do T-SQL são ensinados por
questões, pois o simulador do app não executa T-SQL.

Disciplina `aspnet-legado` (escola D, 5 aulas em 1 módulo), parte do grupo "Stack de desenvolvimento da empresa":
Web Forms (postback, ciclo de vida, ViewState), MVC clássico e rotas, estado e Web.config com transformações,
ADO.NET com parâmetros e migração gradual (strangler) para o .NET moderno. Os desafios reimplementam a
lógica em JavaScript; o .NET Framework não roda no navegador do app.

Disciplina `nodejs` (escola D, 5 aulas em 1 módulo), parte do grupo "Stack de desenvolvimento da empresa":
fundamentos (npm, package.json, versionamento semântico), event loop e assíncrono, Express com rotas e
middlewares, API REST com validação e banco, e produção (variáveis de ambiente, testes, logs, Docker). Os
desafios reimplementam a lógica em JavaScript puro; o Node não roda no navegador do app.

Disciplina `flutter` (escola D, 5 aulas em 1 módulo), parte do grupo "Stack de desenvolvimento da empresa":
Dart e null safety, árvore de widgets, layout (Row, Column, Expanded), estado e navegação, e consumo de API
(Future, JSON, três estados da tela). Os desafios reimplementam a lógica em JavaScript; o Flutter não roda no
navegador do app.

Disciplina `claude` (escola K, 20 aulas em 3 módulos; o módulo 3 trata de visual, efeitos, animações e como pedir cada coisa) com aba **Atualizações** (novidades datadas, fonte oficial e
"como usar", em `src/content/novidades.ts`; rotina em `docs/ATUALIZAR-CLAUDE.md`): família de modelos, prompts
para o Claude, raciocínio e contexto, aplicativos, API, ferramentas e MCP, agentes e Claude Code, qualidade e
responsabilidade. Informação volátil (nomes de modelos, preços) é conferida nas fontes oficiais e datada.

Grupo de estudo `claude-completo` (Claude: do primeiro uso ao visual único): reúne `ia`, `prompt`, `claude`, `web`, `javascript`, `ux`, `llm-rag` e `github`.

## Padrão TechMaster 2.0 (evidência no app)

O app mostra, em `#/padrao`, quais disciplinas já estão no padrão novo. A conferência é
automática (`content/padrao.ts`) e usa cinco critérios: aulas completas de 14 etapas (5 ou
mais), desafio corrigido por execução, aprofundamento "Ainda não entendi", glossário (um
termo por aula, no mínimo) e laboratório interativo.

Limites honestos do quadro: a ligação disciplina-laboratório é manual; o critério de desafio
por execução tende a reprovar matérias conceituais (UX, IA) mesmo quando elas estão boas; e o
quadro mede **presença** dos recursos, não a qualidade pedagógica de cada aula.
