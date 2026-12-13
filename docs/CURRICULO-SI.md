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

## Pedido anotado: análise de dados

O Rick pediu (2026-12-13) que **análise de dados** entre no projeto. Hoje só existem pedaços
(estatística descritiva em `matematica`, SQL em `sql`, dicionários em `python`, avaliação de
modelos em `ia`). Falta uma matéria própria, a entrar logo após o núcleo ou no começo da fase 2:

- Ciclo da análise (pergunta, coleta, limpeza, exploração, comunicação).
- Python para dados: listas de registros, agrupamento e agregação, depois NumPy e pandas.
- Limpeza: valores ausentes, duplicados, tipos e outliers.
- Exploração e visualização: distribuições, correlação, gráficos que não enganam.
- SQL analítico: GROUP BY, janelas, junções para métricas.
- Comunicação: contar a história dos dados (dashboard, relatório).
- Projeto: analisar um conjunto de dados sintético do começo ao fim.

Segue o padrão de sempre: aulas com 14 etapas, desafios corrigidos por testes, cena no seletor,
glossário e posição na jornada (Intermediário, depois de SQL e Matemática).

## Padrão TechMaster 2.0 (evidência no app)

O app mostra, em `#/padrao`, quais disciplinas já estão no padrão novo. A conferência é
automática (`content/padrao.ts`) e usa cinco critérios: aulas completas de 14 etapas (5 ou
mais), desafio corrigido por execução, aprofundamento "Ainda não entendi", glossário (um
termo por aula, no mínimo) e laboratório interativo.

Limites honestos do quadro: a ligação disciplina-laboratório é manual; o critério de desafio
por execução tende a reprovar matérias conceituais (UX, IA) mesmo quando elas estão boas; e o
quadro mede **presença** dos recursos, não a qualidade pedagógica de cada aula.
