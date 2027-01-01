# Histórico de mudanças

Formato inspirado em [Keep a Changelog](https://keepachangelog.com/pt-BR/).

## Graduação em Sistemas de Informação (escola M)

- Nova escola **M** em Escolas > Por escola: o curso por semestre (1º e 2º com as matérias que já existem no app; 3º com Estrutura de Dados e as novas matérias marcadas "em construção": APIs e Microsserviços, Engenharia de Requisitos, DevOps, Sociedade e Sustentabilidade).

## Simulado CTFL 4.0

Nova página **Simulado CTFL 4.0** (`/simulado/ctfl`, também listada em Laboratórios e na disciplina do preparatório): prova de treino com 40 questões próprias (não oficiais), 60 minutos com contagem regressiva, aprovação com 26 acertos (65%) e os mesmos pesos por capítulo do exame (8, 6, 4, 11, 9 e 2; 8 K1, 24 K2 e 8 K3). Ordem das questões e das alternativas muda a cada tentativa; dá para marcar questões para revisar e navegar pelo mapa. O resultado mostra acertos por capítulo e a revisão de cada questão, com explicação e link para a aula. Carregada sob demanda, fora do pacote principal.

## Preparatório CTFL 4.0 (8 aulas)

Nova disciplina (`ctfl`), adicionada ao grupo **Vaga: Analista de Testes de TI Jr**: treinamento completo para o exame Certified Tester Foundation Level 4.0 (ISTQB). Uma aula por tema do programa (fundamentos e 7 princípios, processo e testware, ciclo de desenvolvimento, testes estáticos, técnicas de caixa-preta, caixa-branca e experiência, gerenciamento e ferramentas com estratégia de prova), com exercícios de aplicação no estilo K3. Pesos por capítulo e regras da prova conferidos nas tabelas oficiais do ISTQB.

## Sociedade e Sustentabilidade (5 aulas)

Nova disciplina (`sociedade`), na escola M (3º semestre), que fecha o semestre: tecnologia e inclusão digital, sustentabilidade, ODS e ESG, TI verde e descarte, ética e LGPD, acessibilidade e futuro do trabalho, cada aula com teoria em abas.

## Práticas em Desenvolvimento e Operação - DevOps (5 aulas)

Nova disciplina (`devops`), na escola M (3º semestre): cultura DevOps e métricas DORA, integração contínua, entrega e estratégias de implantação, contêineres e infraestrutura como código, monitoramento, SLO e DevSecOps, cada aula com teoria em abas.

## Engenharia de Requisitos (5 aulas)

Nova disciplina (`requisitos`), na escola M (3º semestre): tipos de requisito, elicitação, escrita e critérios de aceite, histórias de usuário e casos de uso, priorização, rastreabilidade e mudanças, com teoria em abas.

## Desenvolvimento de APIs e Microsserviços (5 aulas)

Nova disciplina (`apis-micro`), na escola M (3º semestre): REST, HTTP e JSON, projeto de API, segurança, microsserviços, gateway, contêineres e resiliência, cada aula com teoria em abas.

## Testes de Software e CTFL (5 aulas)

Nova disciplina (`testes`): fundamentos e 7 princípios, níveis e tipos, casos de teste e técnicas de caixa-preta, automação com TestComplete e defeitos com Azure DevOps, cada aula com teoria em abas. Entrou no grupo da vaga de testes.

## Grupo de estudo: vaga de Analista de Testes de TI Jr

Novo grupo com as disciplinas ligadas à vaga (engenharia de software, C#, JavaScript, web, SQL, Flutter e GitHub). Os dados dos grupos e da graduação passaram para `content/`, fora do orçamento do app.

## Teoria completa por abas

- Cada aula pode ter uma página de teoria completa (`/aula/<id>/teoria`), organizada em abas coloridas (visão geral, conceitos, na prática, erros e cuidados, resumo e revisão), com seções numeradas, destaques, tabelas, passos e código.
- Conteúdo em `content/teoria/<disciplina>/<aula>.ts`, carregado sob demanda (um arquivo por aula) e com orçamento próprio (4000 KB). Não entra no pré-cache offline: funciona offline depois de aberta uma vez.
- Disciplinas **Fundamentos** (20), **Lógica de Programação** (10), **Matemática** (5), **Python** (20), **JavaScript** (15), **SQL** (10), **Sistemas de Informação** (5), **Web: HTML, CSS** (20), **Vue.js** (5), **UX/UI** (5), **Estruturas de Dados** (5) **Bancos de Dados** (10) **SQL Server** (5) **POO** (5) **Sistemas Operacionais** (5) **Redes de Computadores** (10) **Engenharia de Software** (10) **GitHub** (8) **Java** (20) **C#** (20) **ASP.NET legado** (5) **Node.js** (5) **Flutter** (5) **Service Desk** (20), **Projetos** (5), **Governança** (5), **Análise de Dados** (5), **Python para Dados** (5), **FastAPI** (5), **C++** (20), **Infraestrutura** (5), **Claude** (20), **Servidores e Segurança Corporativa** (20), **Redes Corporativas e Cabeamento** (20), **Fundamentos de Cibersegurança** (5), **Inteligência Artificial** (20), **Machine Learning com Python** (5), **LLMs e RAG na prática** (5), **Engenharia de Dados** (5), **Testes de Software e CTFL** (5), **Desenvolvimento de APIs e Microsserviços** (5), **Engenharia de Requisitos** (5), **Engenharia de Prompt** (20), **Empreendedorismo, Ética e Carreira em TI** (5), **Projeto Integrador** (5) e **Preparatório CTFL 4.0** (8) já têm teoria. Link "Teoria completa" no player da aula. Página **Teoria** no menu lista tudo por disciplina e módulo.
- Notificação do aparelho (com permissão): avisa versão nova mesmo com o app aberto e mostra "Atualizando… X%" até 100% durante a atualização.
- Configurações > **Barra do topo e navegação**: interruptores para o botão Menu, o cubo de navegação e os botões A−/A+/Auto (pelo menos o Menu ou o cubo fica ligado).
- Corrigido: no celular, o controle do cubo não cobre mais o botão Continuar (mais espaço no fim da página).
- O cartão "Nova versão pronta" agora mostra a porcentagem da atualização (etapas: salvar, sincronizar, baixar).
- Botão **Menu** no topo abre o menu lateral (com fundo escuro; fecha ao escolher uma página, clicar fora ou apertar Esc).
- Botões **A−**, **A+** e **Auto** (no topo; no celular, dentro do menu) mudam o tamanho da letra; o modo Auto ajusta a letra à largura da tela. Também em Configurações.

## Grupo de estudo do Claude

- Novo grupo "Claude: do primeiro uso ao visual único" em Grupos de estudo, com o curso de Claude (incluindo o módulo visual) e as disciplinas de base.

## Módulo visual ampliado (12 aulas)

- Módulo 3 de `claude` ampliado: tipografia expressiva, cor e atmosfera (contraste WCAG), estilos e layouts (bento, neo-brutalismo, retrô, editorial), interação e rolagem, 3D e shaders, e biblioteca de pedidos visuais com método de iteração.
- Nova novidade sobre movimento nativo do CSS; +6 termos no glossário.

## Módulo visual no curso de Claude

- Novo módulo 3 em `claude` (6 aulas): direção visual e tokens, animações em CSS, efeitos de identidade, movimento com JavaScript e Canvas, transições entre telas e microinterações, qualidade e tendências, sempre com o modo de pedir ao Claude.
- Novidade "Tendências visuais de 2026" na aba Atualizações; +6 termos no glossário.

## Curso de Claude e aba Atualizações

- Nova disciplina `claude` (8 aulas, 2 módulos): modelos, prompts, raciocínio e contexto, aplicativos, API, ferramentas e MCP, agentes e Claude Code, avaliação e segurança.
- Aba **Atualizações** na trilha (novidades por tema, com fonte oficial, data da conferência e passos de uso), alimentada por `src/content/novidades.ts`.
- Comando de manutenção "atualizar matéria Claude" documentado em `docs/ATUALIZAR-CLAUDE.md` e `CLAUDE.md`.

## Flutter e Dart

- Nova disciplina `flutter` (5 aulas): Dart e null safety, widgets, layout, estado e dados de API. Glossário (+5 termos), cena radial e lugar na jornada. O grupo "Stack de desenvolvimento da empresa" não tem mais itens em construção.

## Node.js

- Nova disciplina `nodejs` (5 aulas): npm e package.json, event loop e assíncrono, Express, API REST e produção. Glossário (+5 termos), cena radial e lugar na jornada. Sai de "Em construção" no grupo da stack da empresa.

## Botão de avisos dentro do cartão de atualização

- O cartão "Nova versão pronta" ganhou "Avisar quando sair versão nova" (pede a permissão de notificações sem ir às configurações).
- Botão **Menu** no topo abre o menu lateral (com fundo escuro; fecha ao escolher uma página, clicar fora ou apertar Esc).
- Botões **A−**, **A+** e **Auto** (no topo; no celular, dentro do menu) mudam o tamanho da letra; o modo Auto ajusta a letra à largura da tela. Também em Configurações.

## Abas em carrossel em Escolas, Trilhas e Onde parei

- Escolas: abas Jornada · visão geral, Iniciante, Intermediário, Avançado, Grupos de estudo e Por escola (endereço `?aba=`), sem rolagem longa.
- Trilha: um módulo por aba (abre no primeiro não concluído; `?modulo=`).
- Onde parei: abas Em andamento, Disciplinas em curso e Concluídas.
- Teclado (setas, Home, End) e deslizar no celular; teste em aparelho real não executado.

## ASP.NET legado

- Nova disciplina `aspnet-legado` (5 aulas): Web Forms, MVC clássico, estado e configuração, ADO.NET e migração. Glossário (+5 termos), cena radial e lugar na jornada. Sai de "Em construção" no grupo da stack da empresa.

## Atualização do app no estilo do Órbita Kanban

- O app confere sozinho se há versão nova (ao abrir, a cada 5 minutos, ao voltar para ele e ao reconectar) comparando o `versao.json` publicado com a versão instalada.
- Aviso em cartão animado "Nova versão pronta": **Atualizar agora** (com etapas e barra de progresso) ou **Lembrar em 1 h, 4 h ou amanhã**. O botão ↻ do topo ganha uma bolinha enquanto houver versão nova, e parar o mouse 2 s sobre ele mostra a versão instalada.
- Avisos do navegador (opcional, em Configurações → Aplicativo): com a permissão dada, o app notifica uma vez por versão quando está em segundo plano.
- Celular: **puxar para atualizar** (deslize para baixo com a tela no topo). Substitui a faixa simples anterior.

## SQL Server e T-SQL

- Nova disciplina `sql-server` (5 aulas): tipos, consultas T-SQL, transações e isolamento, views e procedures, índices. Glossário (+5 termos), cena radial e lugar na jornada. Sai de "Em construção" no grupo da stack da empresa.

## Grupo de estudo da stack da empresa e Vue.js

- Novo recurso: **grupos de estudo** (`/grupo/<id>`), conjuntos de disciplinas de escolas diferentes. O primeiro é "Stack de desenvolvimento da empresa" (C#, Vue.js, SQL Server, ASP.NET legado, Node.js, Flutter e a base necessária). Disciplinas ainda não escritas aparecem como "Em construção".
- Nova disciplina Vue.js (5 aulas, desafios em JavaScript), glossário (+6 termos), cena radial e lugar na jornada.

## Laboratório de carga de dados

- Novo `/lab/pipeline`: rode a carga de um lote fictício várias vezes, com ou sem upsert por id, e veja o destino duplicar ou não. Ligado à disciplina Engenharia de Dados. Contador de desafios: 42.

## Setas do teclado no cubo

- Com o mouse parado sobre a bússola do cubo, as teclas direcionais giram o cubo (esquerda, direita, cima, baixo). Não atuam quando o foco está em um campo de texto, nem com Ctrl, Alt, Shift ou Cmd. A ajuda da bússola menciona o teclado.

## Atualizar app na barra de cima

- O botão de atualizar o app (só o ícone) agora fica na barra de cima, ao lado da busca, em todas as telas; saiu da tela inicial.

## Perguntas de resposta curta

- Perguntas que só pedem uma resposta curta (ex.: tipo de chamado no Service Desk) não pedem mais para "ler o código": mostram "Situação", "Sua resposta" e uma orientação sem código. Pseudocódigo de verdade continua igual.

## Engenharia de Dados

- Nova disciplina com 5 aulas (ETL, qualidade, particionamento, carga incremental, orquestração), desafios de Python, glossário (+5 termos), cena radial e lugar na jornada.

## Laboratório de chunking

- Novo `/lab/chunking`: tamanho e sobreposição dos pedaços, com desafio de manter o fato inteiro ou cortá-lo. Contador de desafios: 41.

## Laboratório de RAG

- Novo `/lab/rag`: pergunta sobre uma base fictícia, escolha do k, notas por trecho, prompt montado e desafio das duas situações (trecho certo recuperado / de fora com k pequeno).
- Ligado à disciplina LLMs e RAG e ao contador de desafios (40).

## Matéria LLMs e RAG na prática

- Nova disciplina `llm-rag` (escola K, 5 aulas × 14 etapas): tokens e janela de contexto, embeddings e cosseno, chunking, recuperação top-k e prompt com fontes.
- Cinco desafios de Python corrigidos por execução (`truncar_contexto`, `mais_parecido`, `dividir`, `recuperar`, `montar_prompt`).
- 4 termos novos no glossário e vários estendidos, cena radial própria, bloco de carregamento separado e vaga na jornada (depois de Machine Learning com Python).
- Limite: nenhum LLM real roda no navegador; os desafios reimplementam a lógica em Python puro.

## Bússola do cubo: roda do mouse e dois dedos

- As quatro setas viraram uma bússola translúcida em volta de um mini-cubo que gira no eixo da seta sob o mouse.
- Desktop: parado sobre uma seta, a roda do mouse gira o cubo (esquerda/direita ou cima/baixo conforme a seta).
- Celular: dois dedos deslizando para a esquerda, direita, cima ou baixo giram o cubo (o gesto de dois dedos para abrir a busca saiu; a busca fica no campo do topo e no Ctrl+K).
- Passar o mouse (ou tocar) na bússola mostra um cartão translúcido com as instruções: o que cada seta faz, para qual tela leva e como girar com a roda do mouse ou com dois dedos.
- Troca de telas com fundo estrelado e brilho nas bordas das faces.

## Setas do cubo no lugar da faixa 3D

- A faixa 3D do topo saiu. Entram quatro setas translúcidas (esquerda, direita, cima, baixo): passar o mouse ou deslizar o dedo mostra o emblema 3D animado do destino e soltar gira o cubo até lá. Cima = Configurações, baixo = Onde parei (novo emblema de bandeira). Configurações e Onde parei ficam só no menu escondido da esquerda e nas faces do cubo. O menu escondido agora vale também no celular (alça na borda).

## Troca de abas em cubo 3D

- Ao trocar de aba (menu lateral ou carrossel 3D) a tela gira como o desktop cube do Compiz/GNOME, para a esquerda ao avançar e para a direita ao voltar. Usa a View Transitions API; sem suporte ou com movimento reduzido, a troca é direta.

## Menu lateral escondido e aba "Onde parei"

- No computador o menu lateral fica recolhido na borda esquerda e aparece ao passar o mouse (ou ao navegar por teclado). No celular nada muda.
- Nova aba `/onde-parei`: aulas em andamento (etapa atual e botão Continuar) e disciplinas começadas (progresso e próxima aula).

## Laboratório de conflito de merge

- Novo `/lab/conflito`: merge de três vias sobre um arquivo fictício, com marcadores `<<<<<<<`, resolução (manter a nossa, aceitar a deles ou manter as duas) e desafio de guardar as duas resoluções válidas. Vinculado à matéria de GitHub.

## Matéria de GitHub

- Nova disciplina `github` (escola F, 8 aulas × 14 etapas, 2 módulos): Git por dentro, remotos e forks, pull requests e revisão, issues e conflitos, Actions e CI, segurança, releases (SemVer), Pages e portfólio.
- Oito desafios de Python corrigidos por execução (`ancestrais`, `comparar_remoto`, `pode_mesclar`, `detectar_conflitos`, `ordem_dos_jobs`, `achar_segredos`, `proxima_versao`, `checar_readme`).
- 8 termos novos no glossário e 7 estendidos, cena radial própria, bloco de carregamento separado e vaga na jornada (depois de Engenharia de Software).
- Limite: o GitHub real não roda no navegador; os comandos e workflows são de leitura e o exercício reimplementa a lógica em Python puro.

## APIs com FastAPI (fase 2)

- Nova disciplina `fastapi-api` (escola C, 5 aulas × 14 etapas): rotas e métodos, parâmetros, validação (Pydantic), códigos de status e testes.
- Cinco desafios de Python corrigidos por execução (`rotear`, `extrair_parametros`, `validar`, `criar_item`, `diferencas`).
- 5 termos novos no glossário e 5 estendidos, cena radial própria, bloco de carregamento separado e vaga na jornada.
- Limite: o FastAPI não roda no navegador; os exemplos do framework são só de leitura e o exercício reimplementa a lógica em Python puro.

## Laboratório "Treinar uma reta" (ML)

- Novo `/lab/regressao`: gradiente descendente passo a passo sobre pontos fictícios, comparação com a reta exata e desafio de fazer o treino convergir e explodir com a taxa de aprendizagem.
- `ml-python` passa a ter laboratório próprio (além de `/lab/outliers`).

## Machine Learning com Python (fase 2)

- Nova disciplina `ml-python` (escola K, 5 aulas × 14 etapas): regressão linear, gradiente descendente, treino e teste, precisão e revocação, k-means.
- Cinco desafios de Python corrigidos por execução (`ajustar_reta`, `descer`, `dividir`, `metricas`, `atualizar_centros`).
- 5 termos novos no glossário e 3 estendidos, cena radial própria, bloco de carregamento separado e vaga na jornada (depois de IA).
- Limite: sem scikit-learn no navegador; os modelos são escritos à mão em Python puro.

## Python para Dados (fase 2)

- Nova disciplina `python-dados` (escola F, 5 aulas × 14 etapas): tabelas em Python puro, NumPy e vetorização, pandas (Series, DataFrame, filtros), groupby e merge, limpeza e ausentes.
- Cinco desafios de Python corrigidos por execução (`media_coluna`, `normalizar`, `filtrar_minimo`, `juntar`, `preencher_media`).
- 5 termos novos no glossário e 5 estendidos, cena radial própria, bloco de carregamento separado e vaga na jornada.
- Limite: NumPy e pandas não rodam no navegador; os exemplos ensinam a biblioteca e o exercício usa Python puro.

## Desafios de Python corrigidos por execução

- Novo interpretador de um subconjunto de Python (`src/engines/python`), que roda no Web Worker isolado, sem `eval`: def, lambda, if/elif/else, for/while, compreensões, f-strings, fatias, listas, dicionários, conjuntos e as funções embutidas mais comuns.
- Fora do subconjunto (mensagem clara ao aluno): classes, try/except, import, geradores (`yield`), `*args`/`**kwargs` na definição. Números são decimais do JavaScript: `5.0` aparece como `5`.
- `programa-js` ganhou `linguagem: 'python'`; 10 aulas de Python trocaram o desafio por programação com testes. Python passa a cumprir os 5 critérios do Padrão 2.0.

## 2026-12-13 · Fundamentos ganha desafios corrigidos por execução

- 10 aulas de Fundamentos (bits, texto e hex, portas, CPU e memória, terminal, permissões, redes/IP, senhas, unidades, compressão) trocam o desafio de múltipla escolha ou associação por um programa em JavaScript corrigido por casos de teste: `paraBinario`, `corHex`, `meioSomador`, `executar`, `caminhoAbsoluto`, `modoOctal`, `hostsUteis`, `combinacoes`, `converterParaBytes`, `comprimir`.
- Fundamentos passa a atender o critério "desafio corrigido por execução" do Padrão 2.0 (10 de 20 aulas).
- Pendente: Python (0 de 20 aulas), pois não há como executar Python no navegador sem um interpretador próprio.

## 2026-12-13 · Laboratório de divisão e resto (C#)

- Novo laboratório `/lab/divisao` ligado a C#: escolha dois inteiros e veja `/`, `%` e a divisão real, com truncamento em direção a zero, resto com o sinal do dividendo e divisão por zero; desafio de 3 situações.
- Teste de modelo e E2E; contagem de desafios de laboratório sobe para 37. Com ele, todas as disciplinas do catálogo têm laboratório.

## 2026-12-13 · Laboratório de ERP integrado contra planilhas

- Novo laboratório `/lab/integracao` ligado a Sistemas de Informação: registre uma venda com sistema integrado ou com planilhas separadas e veja estoque, contas a receber, alerta de reposição, recusa e divergência; desafio de 3 situações.
- Teste de modelo e E2E; contagem de desafios de laboratório sobe para 36.

## 2026-12-13 · Laboratório de ponto de equilíbrio

- Novo laboratório `/lab/equilibrio` ligado a Empreendedorismo e Carreira: edite preço, custo variável e custo fixo e veja margem, ponto de equilíbrio e lucro; desafio de 3 situações (equilíbrio de 50 unidades, lucro de 500, negócio inviável).
- Teste de modelo e E2E; contagem de desafios de laboratório sobe para 35.

## 2026-12-13 · Laboratório de caminho crítico

- Novo laboratório `/lab/caminho` ligado a Gestão de Projetos: edite a duração de 6 tarefas dependentes e veja prazo total, folgas e caminho crítico; desafio de 3 situações (prazo até 9 dias, B crítica, prazo de 14 dias ou mais).
- Teste de modelo e E2E; contagem de desafios de laboratório sobe para 34.

## 2026-12-13 · Laboratório de progresso ponderado

- Novo laboratório `/lab/marcos` ligado ao Projeto Integrador: marque marcos com pesos e compare o progresso ponderado com a contagem simples; desafio de 3 situações (50%, 60% com no máximo 2 marcos, 100%).
- Teste de modelo e E2E; contagem de desafios de laboratório sobe para 33.

## 2026-12-13 · Laboratório de fatiamento de listas

- Novo laboratório `/lab/fatias` ligado a Python: início, fim e passo (inclusive negativos) mostram quais posições entram na fatia, com a regra do Python; desafio de 3 fatias (inversa, posições pares, três últimos).
- Teste de modelo (5) e E2E; contagem de desafios de laboratório sobe para 32.

## 2026-12-13 · Laboratório de outliers

- Novo laboratório `/lab/outliers` ligado a Análise de Dados: edite a lista e veja média, mediana, quartis, limites do IQR e atípicos em barras; desafio de 3 listas (sem atípicos, um atípico, média que engana).
- Teste de modelo (3) e E2E (desktop e celular simulado).

## 2026-12-13 · Matéria Análise de Dados

- Nova disciplina `analise-dados` (5 aulas, 14 etapas cada): ciclo da análise, limpeza de dados, média/mediana e outliers por IQR, agrupar e agregar, visualização e correlação.
- Desafios em JavaScript corrigidos por testes: `tipoDaColuna`, `limpar`, `outliers`, `mediaPorGrupo`, `correlacao`.
- 11 termos novos no glossário e 5 existentes ligados às aulas; cena no seletor radial; posição no nível Intermediário da jornada.
- Limitação: aulas ainda não revisadas por um aluno; sem NumPy/pandas executáveis no navegador.

## Faixa do carrossel que cresce ao tocar

- Compacta em repouso; ao passar o mouse ou tocar, cresce sobre o conteúdo com cartões e emblemas maiores, e recolhe depois. Facilita acertar a aba, principalmente no celular.

## Pré-requisitos revisados

- 13 primeiras aulas de matérias que ainda não tinham base declarada (Java, C#, C++, Suporte, Redes corporativas, Servidores, Estruturas, Matemática, Governança, Projetos, Carreira, IA com assistentes, Prompt) agora apontam as aulas anteriores que dão a base; os links "Não lembro…" dos exercícios ficam mais precisos. Só as aulas de entrada (Lógica, Fundamentos, SI) seguem sem pré-requisito.

## Gestos no celular

- Dois dedos deslizando de baixo para cima abrem a busca rápida.
- Ao deslizar o carrossel das abas, zoom na aba central e vinheta nas bordas.

## Projeto integrador, holofote no carrossel e busca rápida

- Nova matéria **Projeto Integrador** (5 aulas: escopo, histórias de usuário, construção, qualidade e LGPD, README e portfólio), com cena, glossário e jornada.
- Carrossel 3D com efeito holofote: a aba sob o mouse dá zoom e acende; as outras escurecem.
- Atalho **Ctrl+K / ⌘K** abre a busca rápida da plataforma.

## Sem menu duplicado no celular

- Com o carrossel 3D ativo, o menu horizontal do celular fica só para teclado e leitor de tela (visual único).

## Abertura fecha com o logo, repete ao clicar na marca; carrossel no celular

- A abertura termina formando o logo completo.
- Clicar na marca do cabeçalho toca a abertura de novo.
- O carrossel 3D das abas agora também aparece no celular (arrastar para os lados).

## Emblemas 3D animados por aba

- Cada aba do carrossel 3D ganhou um emblema WebGL próprio e animado (painel, camadas, ciclo de revisão, degraus de progresso, frasco de laboratório, livro, engrenagens). Capturas em `docs/evidencias/webgl/aba-*.png`.

## Abertura 3D e carrossel das abas

- Abertura em WebGL (rede de dados, logo Camadas em 3D, anéis de servidores e glifos de tecnologia), uma vez por sessão, com botão para pular.
- Faixa WebGL com as abas do menu em carrossel 3D (arrastar, roda do mouse, toque); o menu acessível continua igual.
- Desligados com reduzir movimento, sem WebGL ou em automação. Detalhes em `docs/WEBGL.md`.

## 2026-12-13 — Percentual concluído e dominado

- Cada matéria mostra o percentual **concluído** e o **dominado** (barra em duas camadas), na Trilha, nos cartões da jornada, por etapa (iniciante, intermediário, avançado) e na jornada completa.
- "Concluído" inclui as aulas já dominadas. Cálculo em `src/features/trilha/resumo.ts`, com testes.

## 2026-12-13 — Jornada de estudo e referências de revisão

- Página Trilhas ganhou a "Sua jornada de estudo": 3 etapas (iniciante, intermediário, avançado), todas as matérias em ordem, progresso e "próxima parada". O seletor radial segue a mesma ordem.
- Todo exercício tem "Não lembro ou ainda não aprendi isto", com links para a própria aula, as aulas de base e os termos do glossário.
- Glossário passou para um pedaço próprio (conteúdo); orçamento do app voltou para ~206 KB.

## 2026-12-12 — Empreendedorismo, Ética e Carreira em TI

- Nova disciplina `carreira` (escola F) com 5 aulas: proposta de valor e Canvas, custos e ponto de equilíbrio, MVP e validação, ética, licenças e dados, carreira e precificação, com desafios em JavaScript.
- 13 termos novos no glossário, chunk próprio e cena no seletor radial.

## 2026-12-12 — Gestão de Projetos de TI

- Nova disciplina `projetos` (escola F) com 5 aulas: escopo e EAP, cronograma e caminho crítico, estimativas PERT, valor agregado (IDP e IDC) e métodos ágeis (Scrum e Kanban), com desafios em JavaScript.
- 11 termos novos no glossário, chunk próprio e cena de Gantt no seletor radial.

## 2026-12-12 — Sistemas de Informação nas Organizações

- Nova disciplina `sio` (escola J) com 5 aulas: tipos de SI e níveis da empresa, ERP, CRM e funil de vendas, BI e ETL, processos e gargalos. Cada aula tem exercícios em JavaScript corrigidos por testes.
- 14 termos novos no glossário, chunk próprio e cena ilustrada no seletor radial.

## 2026-12-12 — Gestos no seletor radial

- Deslizar (touch) troca a matéria assim que o gesto passa do limite, sem precisar soltar o dedo.
- Roda do mouse/trackpad sobre o seletor troca a matéria (uma troca por gesto; a página não rola junto).

## 2026-12-12 — Cenas únicas por matéria no seletor radial

- 25 ilustrações SVG originais (uma por disciplina) com paleta própria e animação ambiente (fluxo, pulso, flutuação, giro).
- Animações pausam fora da tela e respeitam redução de movimento.
- Teste garante cena para toda disciplina do catálogo; documentação em `docs/RADIAL.md`.

## Seletor radial cinematográfico de matérias

- Tela inicial ganha uma roda de imagens que gira e revela cada matéria, com fundo, texto e botão sincronizados.
- Alimentado direto pelo catálogo: matéria nova entra sozinha; rotação infinita nos dois sentidos.
- Botões, setas do teclado, swipe no celular, reduzir movimento e anúncio para leitor de tela.
- Documentação em `docs/RADIAL.md`; capturas em `docs/evidencias/radial/`.

## Governança de TI, Riscos e LGPD

- Disciplina nova com 5 aulas: ITIL, COBIT e ISO 27001, LGPD, gestão de riscos e SLA com indicadores.
- Desafios por execução (prioridade, controles faltantes, mascarar CPF, nível de risco, percentual de SLA) e 18 termos novos no glossário.
- Laboratório novo: matriz de riscos 5×5 com tratamento sugerido.

## Laboratório de vetores e cosseno

- Laboratório novo: duas setas com ângulo e comprimento ajustáveis, produto escalar e cosseno em tempo real, com desafio de três configurações.
- Matemática e Estatística passa a ter laboratório próprio no quadro do Padrão 2.0.

## Matemática e Estatística para Computação e IA

- Disciplina nova com 5 aulas: estatística descritiva, probabilidade e Bayes, vetores e cosseno, matrizes, derivada e gradiente descendente.
- Cada aula tem desafio por execução (mediana, Bayes, cosseno, multiplicação de matrizes, gradiente descendente), aprofundamento e 12 termos novos no glossário.
- Ligada ao laboratório de temperatura e top-k no quadro do Padrão 2.0.

## Glossário ampliado e 2 laboratórios novos

- Glossário: 56 termos novos (web, JavaScript, Python, Java, C#, C++, suporte, redes e servidores corporativos, infra, IA, prompt) ligados às aulas.
- Laboratório novo "Como o modelo escolhe a próxima palavra" (temperatura e top-k, sorteio reproduzível, desafio de duas configurações).
- Laboratório novo "Contraste de cores (WCAG)" (razão de contraste, AA/AAA, desafio sem preto puro).
- Quadro do Padrão 2.0: laboratórios ligados a SO, infra, SQL, IA, prompt e UX.

## Quadro do Padrão TechMaster 2.0

- Nova página `#/padrao` com a evidência, calculada do conteúdo real, de quais disciplinas atendem a cinco critérios (aulas completas, desafio por execução, aprofundamento, glossário e laboratório). Selo "Padrão 2.0 ✓" nas disciplinas completas em Escolas e link para o quadro.
- Aprofundamento ("Ainda não entendi") nas 10 aulas novas de Sistemas Operacionais e Estruturas de Dados, e 2 termos novos no glossário.

## Sistemas Operacionais

- Nova disciplina **Sistemas Operacionais** (escola A, 5 aulas completas): processos e threads, escalonamento de CPU (FCFS, SJF, Round Robin), memória virtual e paginação, concorrência e deadlock e sistemas de arquivos. Desafios com solução testada (máquina de estados de processo, Round Robin, tradução de endereços, detecção de ciclo de espera, espaço em blocos) e 4 termos novos no glossário.

## Banco de Dados ampliado

- Novo módulo `bancos.m02` com 5 aulas completas: ER avançado (entidade fraca, participação, atributos), modelo relacional e chaves (superchave, candidata, primária), mapeamento do ER para tabelas, álgebra relacional (σ, π, ⋈, ∪, ∩, −) e bancos NoSQL (quatro modelos, CAP). Desafios corrigidos automaticamente (SQL com LEFT JOIN, superchave, conversão ER, seleção e projeção, documentos embutidos) e 6 termos novos no glossário.

## Engenharia de Software: análise, projeto e gestão

- Novo módulo `engsoft.m02` com 5 aulas completas: casos de uso e atores, diagrama de classes (UML), arquitetura de software (camadas, MVC, monolito x microsserviços), Scrum a fundo e estimativas e riscos (PERT e exposição). Desafios corrigidos por casos de teste (verificar dependências entre camadas, burndown, prioridade de riscos, total do pedido) e 6 termos novos no glossário.

## Piloto B: busca linear passo a passo

- Novo laboratório **Busca linear** (`#/lab/busca-linear`), em cima do motor de algoritmos existente: vetor (até 10 números) e alvo editáveis, células com ✓/✗/▶, pseudocódigo com a linha atual, contador de comparações, previsão de quantas comparações, exemplos (achar, melhor e pior caso, alvo ausente, vetor vazio, erro de texto) e desafio do pior caso.

## Incidente de DNS mais claro no celular

- O incidente agora mostra as 4 etapas (evidência, causa, correção, validação) com ✓ conforme você avança, e o resultado de "Testar o site" e "Verificar desafio" aparece logo abaixo dos botões, e não depois das dicas (no celular ele ficava fora da tela).

## Piloto C: da tela ao banco (SQL passo a passo)

- Novo laboratório **Da tela ao banco** (`#/lab/app-banco`): tela → API → consulta parametrizada → banco → resposta. As tabelas `clientes` e `pedidos` (fictícias) têm as linhas em jogo marcadas (✓) e o resultado intermediário muda a cada etapa: LEFT JOIN (cliente sem pedido aparece com NULL), WHERE e GROUP BY (COUNT e SUM com NULL). O trecho do SQL em execução fica sublinhado. O desafio conclui ao acertar todas as previsões.
- O motor de simulações ganhou tabelas, consulta com trecho destacado, linhas em jogo e resultado intermediário, tudo validado pelo schema.

## Motor de simulações por cenas e piloto DNS/TCP/HTTPS

- Novo motor por dados em `src/features/simulations/`: schema Zod (entidades, conexões, cenas, eventos, previsões), estado determinístico por cena, player com topologia SVG, pacotes animados, inspector, previsão e descrição textual das mensagens. Reaproveita o painel de passos (trilha, reprodução, atalhos).
- Piloto **DNS, TCP e HTTPS** (`#/lab/dns-https`): endereço → DNS → TCP (SYN/SYN-ACK/ACK) → TLS → HTTP, com IPs e domínio fictícios, mais o cenário "Quando o DNS falha" e um incidente com terminal simulado (`nslookup`), diagnóstico, correção e validação.
- Documentação: benchmark de referências, ADR 0003, guia de autoria e matriz de aceite (com o que não foi executado).

## Atalhos de teclado nos passos dos laboratórios

- Em todos os laboratórios com painel de passos: **← →** avançam e voltam, **P** reproduz/pausa e **R** reinicia (ignorados enquanto você digita em um campo). A dica aparece sob o painel.

## Testes E2E mais estáveis

- O tempo máximo de espera dos testes de ponta a ponta subiu de 5 s para 10 s. Em máquinas de 2 núcleos, blocos carregados sob demanda às vezes demoravam mais que 5 s e geravam falhas aleatórias em testes diferentes a cada rodada.

## Laboratório de Active Directory (OUs e políticas)

- Novo laboratório **Active Directory: OUs e políticas** (`#/lab/active-directory`): árvore de OUs fictícia com políticas (GPOs) herdadas de cima para baixo, comandos `mover`, `unidade mover`, `gpo` e `listar`, e o processo real de liberar uma máquina bloqueada (Bloqueio → Realocação → OU da unidade), cada passo por um papel diferente. 5 exemplos (dois de erro) e desafio.

## Orçamento de tamanho separado por laboratórios

- O teste de tamanho agora tem uma linha própria para os laboratórios (cada um só é baixado quando aberto). O "total do app" passou a medir só o que pesa de verdade na abertura (221 KB, limite 240), e os laboratórios têm limite 520 (hoje 150). Os tetos da primeira tela (190 KB) e por arquivo (60 KB) não mudaram. Assim, novos laboratórios não obrigam mais a subir o teto.

## Laboratório de sub-redes (CIDR)

- Novo laboratório **Sub-redes (CIDR)** (`#/lab/sub-redes`): divida uma rede emprestando bits, veja os 32 bits coloridos (rede, emprestados, equipamentos), a tabela de sub-redes com faixa de equipamentos e broadcast, 5 exemplos (incluindo um erro) e um desafio de 4 sub-redes com 50 equipamentos cada.

## XP e nível em "Meu progresso"

- Novo bloco **Nível · XP** com barra até o próximo nível e o detalhe de onde vêm os pontos: questão acertada (10), desafio de laboratório (100), aula concluída (40) ou dominada (80) e revisão feita (5). É calculado a partir do progresso que já existe, então nada novo é gravado e continua no backup e na sincronização.

## Linha atual destacada no editor

- Nos laboratórios de código (Java, event loop, estruturas, Git e C++), a linha do passo atual agora é destacada **dentro do próprio editor**, que rola junto com o texto. A lista lateral com ◀ continua existindo.

## Laboratório de RAII e unique_ptr

- Novo laboratório **RAII e unique_ptr** (`#/lab/raii`), no mesmo motor: blocos `{ }` com destruição ao sair do escopo, `std::unique_ptr` / `make_unique` / `std::move` / `reset()`, ponteiro comum que vaza ao sair do bloco, cópia de unique_ptr recusada e ponteiro pendurado para variável da pilha. Cobre as aulas b03 e c04 de C++.

## Laboratório de memória dinâmica em C++

- Novo laboratório **Memória dinâmica: new e delete** (`#/lab/heap-cpp`), no mesmo motor dos ponteiros: pilha e heap lado a lado, `new int(...)`, `delete`, vazamento no fim do programa, ponteiro pendurado (uso após liberação), liberação dupla, painel de passos, exemplos, previsão e desafio. Cobre a aula b03 (RAII e memória dinâmica).

## Laboratório de ponteiros em C++

- Novo laboratório **Ponteiros em C++** (`#/lab/ponteiros`): variáveis com endereços fictícios, ponteiros guardando endereços, `*p` para ler e escrever, aliasing, troca de alvo, `nullptr` e ponteiro não inicializado (falha explicada), painel de passos, exemplos, previsão e desafio. Cobre a aula b01 de C++. Simulação didática, não é um compilador. Orçamento do JavaScript do app: 380 KB.

## Laboratório de phishing

- Novo laboratório **Phishing: caça aos sinais** (`#/lab/phishing`): três e-mails fictícios (golpe do banco, aviso legítimo e golpe de RH com anexo), trechos marcáveis, barra de status que mostra o destino real do link, previsão (golpe ou legítimo), revelação com explicação de cada trecho e desafio. Nada é acessado de verdade.

## Laboratório de senhas, hash e sal

- Novo laboratório **Senhas, hash e sal** (`#/lab/hash-senhas`): SHA-256 com efeito avalanche, banco vazado, ataque de dicionário com e sem sal (o sal não salva senha fraca), exemplos, previsão e desafio. Dados fictícios; avisa que na prática se usam Argon2/bcrypt.

## Laboratório de injeção de SQL (defesa)

- Novo laboratório **Injeção de SQL: ataque e defesa** (`#/lab/injecao-sql`): consulta concatenada contra parametrizada, com dados fictícios, mini-interpretador de WHERE, painel de passos, exemplos, previsão e desafio (entra como admin só na versão vulnerável; a parametrizada barra a mesma entrada). Cobre a aula de cibersegurança.

## Laboratórios no "Meu progresso"

- Nova seção com os 15 desafios de laboratório (✓ nos concluídos) e atalho para a lista. Orçamento do JavaScript do app subiu para 360 KB.

## Desafios dos laboratórios ficam salvos

- Ao vencer o desafio de um laboratório, a conclusão é gravada no progresso (entra no backup e na sincronização) e volta a aparecer ao reabrir. A lista de laboratórios mostra "✓ desafio" nos concluídos.

## Laboratório de Git

- Novo laboratório **Git: commits e ramos** (`#/lab/git`): pasta → staging → commit, ramos, switch, merge (fast-forward e commit de merge), status e log, com grafo SVG do histórico, painel de passos, exemplos e desafio. Simulação didática, sem conflitos.

## Chips e saída animada

- Chips de resumo (nº de exemplos, passos da execução, "simulação didática") acima dos exemplos.
- Pilhas e filas: o item que sai aparece e desvanece (desligado com "reduzir movimento").

## Exemplos e animações nos laboratórios

- Faixa de **exemplos selecionáveis** (2 a 4 por laboratório, com marca de "já visto") em todos os laboratórios de Java, event loop, HTTP e pilhas/filas; todos os exemplos são testados automaticamente.
- Animações: pacote que viaja Cliente → Rede → Servidor e volta com a resposta (HTTP); itens que entram em pilhas, filas e nas filas do event loop. Desligadas com "reduzir movimento".

## Painel de passos nos laboratórios

- Novo painel compartilhado, no estilo das lições animadas de referência (Well-Kept Secrets, Electronics 101): trilha numerada e clicável, cartão do passo (etiqueta, título, narração e "o que mudou" em relação ao passo anterior), botões Voltar e Próximo com o nome do próximo passo, reproduzir/pausar com três velocidades, executar tudo e reiniciar.
- Aplicado a todos os laboratórios de Java (variáveis a GC), event loop, HTTP e pilhas e filas.
- Cena dos laboratórios de Java com botão de tela cheia.
- "O que mudou" é calculado a partir dos estados (variáveis, referências, objetos, filas, console, relógio), não de texto escrito à mão.

## Laboratório: pilhas e filas

- Novo simulador didático (`/lab/pilhas-filas`) de `Stack<Integer>` e `Queue<Integer>`: `push`, `pop`, `add`, `poll`, `peek`, `size`, `isEmpty` e `System.out.println` com essas chamadas.
- A pilha é desenhada na vertical (topo em cima) e a fila na horizontal (frente à esquerda), realçando o que entrou, saiu ou foi espiado.
- Erros explicados: `EmptyStackException` ao desempilhar vazia, `poll` e `peek` de fila vazia devolvendo `null`, e confusão entre os métodos de pilha e de fila.
- Desafio validado pelo comportamento: inverter 1, 2, 3 usando uma pilha (a pilha precisa chegar a ter os três e a saída ser 3, 2, 1).

## Laboratório 3D: heap e elegibilidade para o GC

- Objetos que nenhuma variável alcança aparecem em cinza como "sem referência (elegível para o GC)", em todos os laboratórios de objetos (3D e 2D).
- `System.gc();` é tratado como um pedido: o laboratório mostra quais objetos estão elegíveis, mas não simula uma coleta determinística (a JVM decide se e quando libera), como pede o Prompt Master.
- Desafio validado pelo estado: três objetos criados, um alcançável e dois elegíveis. A aula de JVM e memória usa o laboratório.

## Laboratório: HTTP

- Novo simulador didático (`/lab/http`): escreva uma requisição (método, caminho, cabeçalhos e corpo), acompanhe cliente → rede → servidor → resposta e veja a resposta completa.
- API fictícia de produtos em memória: GET lista e por id, POST com validação (415, 400, 422), DELETE com token (401, 404, 204), 405 com `Allow` e 400 sem `Host`. O estado do servidor persiste entre envios; há botão para reiniciar.
- Exemplos prontos, previsão do código de status e erros de escrita explicados.
- Desafio validado pelo estado do servidor: um POST válido que devolve 201 e cria o produto. A aula de DNS e HTTP usa o laboratório.

## Laboratório: event loop do JavaScript

- Novo simulador didático (`/lab/event-loop`): pilha de chamadas, Web APIs (timers), fila de microtarefas e fila de tarefas, com relógio virtual e console.
- Entende `console.log`, `setTimeout(() => ..., ms)`, `queueMicrotask`, `Promise.resolve().then(...)` encadeado e callbacks com chaves ou expressão, inclusive aninhados.
- Previsão antes de executar, passo a passo com realce da linha e da fila que mudou, e erros explicados (sem variáveis, async/await ou fetch ainda).
- Desafio validado pelo comportamento: o timer registrado antes da promessa, mesmo assim a promessa aparece primeiro. A aula de assíncrono usa o laboratório.

## Laboratório 3D: interfaces

- O modelo de objetos ganhou `interface` (métodos sem corpo), `implements` (inclusive várias) e reatribuição `variavel = new Classe();`.
- Erros explicados: classe que não implementa todos os métodos do contrato, `new` de uma interface, `extends` de interface, `implements` de classe e interface declarada depois.
- A cena mostra o contrato na cadeia do objeto (`Pato ▸ Falante`) e a variável do tipo da interface escolhendo o método da classe real.
- Desafio: criar `Pato implements Falante` e usá-lo por uma variável `Falante`. A aula de interfaces usa o laboratório.

## Laboratório 3D: herança e polimorfismo

- O modelo de objetos ganhou `extends`, herança de campos e métodos, `@Override`, `super.metodo()`, chamadas `obj.metodo()` e `instanceof`.
- A cena mostra o tipo da variável (o que o compilador enxerga) contra o objeto real e qual método de fato executa (despacho dinâmico), com a cadeia de herança em cada objeto.
- Erros didáticos: método ou campo que só existe na subclasse não compila pelo tipo da variável; `extends` de classe ainda não declarada; atribuição sem cast para o tipo filho.
- Desafio: criar `Gato extends Animal` que sobrescreve `falar` e usá-lo por uma variável `Animal`. A aula de herança usa o laboratório.

## Laboratório 3D: exceções

- O modelo Java didático ganhou `try / catch / finally`, `throw new ...("mensagem")`, `e.getMessage()` e hierarquia de exceções (ArithmeticException, ArrayIndexOutOfBoundsException, IllegalArgumentException, RuntimeException, Exception…).
- A exceção é lançada, sobe pela pilha (cada quadro é descartado sem `return`) e é capturada pelo catch que combina; o finally sempre executa. Sem catch, vira erro explicado.
- Cena 3D com a pilha e a exceção em destaque (lançada, subindo, capturada) e equivalente 2D.
- Desafio: tratar a divisão por zero imprimindo -1, sem quebrar o caminho normal. A aula de exceções usa o laboratório.

## Laboratórios 3D: métodos e recursão

- O modelo Java didático ganhou métodos `static int/void` com parâmetros, `return`, chamadas dentro de expressões e pilha de chamadas (limite de 20 quadros, com StackOverflowError explicado).
- Cena 3D da pilha (quadro ativo em destaque, valor devolvido) e equivalente 2D.
- Labs "Métodos" (desafio `quadrado`) e "Recursão" (fatorial e desafio da soma recursiva), testados com vários valores.
- A aula de métodos de Java usa o laboratório de recursão.
- Orçamento do app 300 → 320 KB (motor Java).

## Laboratório 3D: arrays

- O modelo Java didático ganhou arrays de int: `int[] v = {1, 2, 3};`, `new int[n]`, `v[i]`, `v[i] = x`, `v[i]++`, `+=` e `v.length` (até 12 posições).
- Erro explicado: `ArrayIndexOutOfBoundsException` com as posições válidas, preservando os passos anteriores.
- Cena 3D com barras proporcionais ao valor (leitura em âmbar, escrita em verde) e equivalente 2D.
- Desafio "maior valor" testado com 7 arrays diferentes; a aula de laços e arrays usa o laboratório.

## Laboratórios de CSS: box model, Flexbox e Grid

- Três laboratórios com controles, CSS gerado e prévia real na iframe isolada (a mesma do Editor Web, sem acesso à rede nem à página principal).
- Box model: diagrama das camadas, previsão da largura total, `content-box` x `border-box`.
- Desafios validados pelo estado dos controles; 3 dicas progressivas.
- A aula "Caixa e unidades" de Web usa o laboratório de box model.

## Laboratório 3D: classes e objetos

- Novo laboratório "Classes e objetos" (`/lab/objetos`): classe com campos, `new`, cópia de referência (`b = a`), `==` entre referências e `null` com aviso de NullPointerException.
- Cena 3D com pilha (referências) e heap (objetos) ligados por setas, mais equivalente 2D.
- Desafio validado pelo estado: `a` e `b` devem apontar para objetos diferentes e o console deve mostrar 20.

## Laboratórios 3D: condicionais e repetições

- O modelo Java didático agora entende `if / else if / else`, `for`, `while`, operadores lógicos e de comparação, `+=`, `++` e escopo de blocos, com limite de 200 passos (laço infinito vira erro explicado).
- Dois novos laboratórios com cena 3D (portão de decisão e esteira com robô) e equivalente 2D: Condicionais e Repetições.
- Desafios validados por comportamento (rodam o programa do aluno com vários valores, incluindo fronteiras), não por texto.
- A aula de condicionais de Java usa o novo laboratório.

## Laboratórios 3D: motor e primeiro laboratório

- Novo motor de laboratórios (interpretador didático de Java, passo a passo, histórico, desafios validados por estado) e o laboratório "Variáveis e memória" com cena 3D (Three.js, carregado só quando abre) e alternativa 2D.
- Antes de executar, o aluno prevê o resultado; depois vê a comparação. Dicas em 3 níveis. Aviso fixo: simulação didática, não é uma JVM.
- Aula de Java "Variáveis e contas" agora usa o laboratório; também em Laboratórios.

## Botão "Ainda não entendi" nas aulas

- Cada etapa de explicação e de exemplo ganhou um botão que abre uma explicação extra: contexto (por que importa e onde aparece), como funciona por dentro, passo a passo, e casos práticos resolvidos.
- Disponível em todas as aulas de todos os cursos (mais de 300 aulas): Fundamentos, Lógica, SQL, Python, Java, JavaScript, Web, C#, C++, IA, Prompt, Redes, Bancos, Cibersegurança, Engenharia de Software, Infraestrutura, POO, UX e os 3 cursos de infraestrutura.

## Explicações nas perguntas e exercícios

- Cada questão agora diz "O que fazer" e traz um passo a passo recolhível ("Não sei por onde começar") por tipo de exercício.
- Exercícios, diagnóstico e recuperação abrem com um cartão: o que você vai fazer, o que está sendo treinado, por que ajuda e como se sair bem.

## Curso de Servidores e Segurança Corporativa

- Nova disciplina `Servidores e Segurança Corporativa` (escola Infraestrutura e Servidores), 20 aulas: Windows Server, AD avançado, GPO, arquivos, PowerShell, virtualização, VDI, storage, backup, Linux, PKI, SSO/MFA, hardening, SIEM/EDR, PAM, monitoramento, RCA, mudanças/CMDB, resposta a incidentes e plano de continuidade.

## Curso de Redes Corporativas e Cabeamento

- Nova disciplina `Redes Corporativas e Cabeamento` (escola Arquitetura de Redes), 20 aulas: camada física, switching, IP/VLAN/roteamento/DHCP/DNS, Wi-Fi, 802.1X, firewall, VPN, segmentação, diagnóstico por camadas, monitoramento, redundância e runbook final.

## Curso de Service Desk Corporativo

- Nova disciplina `Service Desk Corporativo` (escola Infraestrutura e Servidores), 20 aulas em 4 módulos: triagem e diagnóstico, AD/contas/GPO/notebooks/certificados, Office 365, e-mail, Citrix/VDI e acesso remoto, e impressão, desempenho, conectividade, segurança e casebook.
- Linguagens `shell` e `powershell` nos blocos de código; orçamento de conteúdo subiu para 900 KB.

## Visual com vida (2026-11-30)

- Identidade do logo levada ao app inteiro: fundo em aurora, cabeçalho de vidro com fio de luz animado, navegação com ícones e indicador luminoso, títulos e números com o gradiente da marca.
- Cartões com elevação e borda que acende ao passar o mouse, cartão de destaque com borda giratória, botões com gradiente e brilho, barras de progresso animadas, pulso no dia de hoje e entrada suave das telas.
- Tudo respeita "reduzir movimento" (sistema e Configurações) e mantém o contraste dos textos.

## Curso de C++ completo (2026-11-30)

- Nova disciplina C++ na Escola C, com 20 aulas em 4 módulos: Primeiros passos, C++ e memória (ponteiros, classes, RAII, herança, operadores), C++ moderno (templates, STL, lambdas, ponteiros inteligentes, movimento) e C++ profissional (exceções, concorrência, CMake, testes e sanitizers, projeto final).
- 11 termos novos no glossário e dois chunks (`aulas-cpp`, `aulas-cpp-b`). Com esta entrega, a Escola C conta com Java, C# e C++ completos.

## Curso de C# completo (2026-11-30)

- Nova disciplina C# na Escola C, com 20 aulas em 4 módulos: Primeiros passos, Orientação a objetos, C# intermediário (exceções, LINQ, generics, async e await, delegates e eventos) e C# profissional (NuGet e xUnit, ASP.NET Core, Entity Framework, injeção de dependências, projeto final de API).
- 9 termos novos no glossário e dois chunks (`aulas-csharp`, `aulas-csharp-b`).

## Curso de Java completo (2026-11-30)

- Nova disciplina Java na Escola C, com 20 aulas em 4 módulos: Primeiros passos, Orientação a objetos, Java intermediário (exceções, coleções, generics, streams) e Java profissional (Maven e JUnit, concorrência, JVM e memória, Spring Boot, projeto final de API).
- Linguagens Java, C# e C++ aceitas nos blocos de código; 13 termos novos no glossário e dois chunks (`aulas-java`, `aulas-java-b`).

## Curso de CSS completo (2026-11-30)

- HTML, CSS e a Web expandida de 5 para 20 aulas: CSS essencial (seletores e cascata, caixa e unidades, cores e tipografia, posicionamento, pseudo-classes), Layout moderno (Flexbox, Grid, responsivo, variáveis e temas, animações) e CSS profissional (arquitetura e BEM, acessibilidade, CSS moderno, desempenho, projeto final).
- Demonstrações com o editor de HTML e CSS, desafios de código e 8 termos novos no glossário.

## Curso de Python completo (2026-11-30)

- Python expandido de 10 para 20 aulas: Python intermediário (funções avançadas, compreensões e geradores, classes, herança e dataclasses, biblioteca padrão) e Python profissional (decoradores, pytest e tipagem, concorrência, pandas e FastAPI, projeto final de automação).
- 9 termos novos no glossário e um chunk extra (`aulas-python-b`).

## Curso de IA com Claude e ChatGPT (2026-11-30)

- Disciplina Inteligência Artificial expandida de 5 para 20 aulas, em 4 módulos: IA na prática, Assistentes de IA na prática, IA no trabalho e nos estudos e IA responsável e avançada.
- Cada aula tem desafio de código, exercícios, cartões e conexões; Claude e ChatGPT tratados em pé de igualdade, com aviso para conferir os recursos atuais.
- 12 termos novos no glossário e um novo chunk (`aulas-ia-b`) para manter o orçamento.

## 2026-11-21

### Alterado

- **Novo ícone animado (Camadas):** três camadas empilhadas que flutuam em
  ritmos diferentes, com um ponto de dados descendo por elas. O ícone SVG e o
  favicon são animados; os PNGs de instalação (192, 512, maskable e iPhone)
  usam a versão estática. Gerado por `node scripts/gerar-icones.mjs`.

- **Ordem da trilha:** HTML, CSS e a Web agora vem antes de JavaScript, para
  que as aulas de DOM usem uma página que o aluno já sabe montar.

### Corrigido

- **Ícone do app instalado não atualizava:** os arquivos de ícone ganharam novo
  nome (`-v2`) e o manifesto ganhou um `id` fixo, para o Android e o iPhone
  perceberem a troca.

- **Respostas curtas demais:** em 26 questões a alternativa certa era só uma
  palavra enquanto as erradas vinham explicadas, o que entregava a resposta pelo
  tamanho. As certas ganharam uma explicação curta equivalente.

- **Passada de leitura 3 — experiência de estudo:** as "Conexões" de
  Fundamentos agora apontam para a aula aprofundada em outra escola (com o
  título da aula) e as autorreferências citam a aula. No celular (360 px),
  medidas as 924 etapas: 7 estouravam a largura por URLs, código e nomes
  longos; o texto agora quebra e nenhuma estoura.

- **Passada de leitura 1 — Escola A (Fundamentos):** 49 questões de múltipla
  escolha tinham a resposta certa claramente mais longa e distratores pouco
  plausíveis; os distratores foram reescritos (resposta mais longa que todas as
  erradas caiu de 66% para 34% das questões). Dockerfile de exemplo atualizado
  de Node 20 (fora de suporte) para Node 22.
- **Passada de leitura 1 — todas as escolas:** o mesmo reequilíbrio de
  distratores foi aplicado a lógica, JavaScript, Python, SQL, redes,
  cibersegurança, web, bancos, POO, engenharia de software, infraestrutura, IA e
  UX/UI. Antes, a resposta certa era a mais longa em 55% a 100% das questões
  (UX 100%, POO 93%); agora as alternativas têm tamanho e plausibilidade
  parecidos, sobrando apenas casos de resposta curta (ex.: `const`, `===`).
- **Passada de leitura 1 — JavaScript, Python e SQL (revisão factual):** as 30
  aulas foram lidas (explicações, exemplos, respostas e contas dos bancos de
  exemplo). Um único erro: uma alternativa de SQL citava `IndexError` (erro de
  Python), agora trocada por uma alternativa coerente.
- **Passada de leitura 1 — Lógica, Redes, Cibersegurança e Web (revisão
  factual):** 25 aulas lidas, com conferência de contas (sub-redes e faixas de
  hosts, 26^8, 62^8, XOR, busca binária, passadas da bolha) e de portas e
  protocolos. Um ajuste: a questão de Redes sobre "o menor prefixo que comporta
  50 equipamentos" era ambígua (o menor número de prefixo seria /25); agora
  pergunta o prefixo com menor desperdício de endereços.
- **Passada de leitura 1 — Bancos, POO, Engenharia de Software, Infraestrutura,
  IA e UX (revisão factual):** 30 aulas lidas, com conferência de todas as
  contas e saídas de código. Dois ajustes: em POO (aula 5), uma questão escrita
  como "prever a saída" tinha a resposta aceita invertida ("o Carro fica
  proibido de usar o motor") e virou múltipla escolha; em UX (aula 3), a
  estatística de deficiência passou de "1 em cada 4" (dado dos EUA) para "1 em
  cada 6 no mundo" (OMS). Com isso, a passada 1 cobre as 14 disciplinas.
- **Passada de leitura 2 — consistência (início):** Fundamentos (aula de
  criptografia) dizia que o SHA-256 serve para guardar senhas, contradizendo a
  aula de Cibersegurança (hash lento com sal: bcrypt, Argon2). Texto e cartão de
  revisão alinhados.
- **Passada de leitura 2 — nomes nas "Conexões":** as caixas de conexão
  citavam as escolas com nomes diferentes ("Segurança", "Web", "Banco de
  Dados", "Redes"...). Agora usam os nomes reais das escolas (Cibersegurança,
  HTML, CSS e a Web, SQL ou Modelagem e Projeto de Bancos de Dados, Redes de
  Computadores, Fundamentos da Computação, Infraestrutura e Servidores...). Áreas
  que ainda não são escolas (Engenharia de Dados, DevOps, Matemática,
  Estatística, React...) foram mantidas como sugestão de caminho. 98 arquivos,
  só texto.

### Adicionado

- **Curso Engenharia de Prompt (escola de IA), 20 aulas em 4 módulos:**
  Fundamentos do prompt, Técnicas essenciais, Prompts avançados e Nível
  especialista (avaliação, segurança, alucinações e vieses, produção e projeto
  final). Vale para Claude, ChatGPT e outros assistentes; cada aula tem
  exercícios de código corrigidos por testes, 19 termos novos no glossário e o
  conteúdo em pacotes próprios para respeitar o orçamento de tamanho.

- **Botão "Atualizar app" no Painel:** procura uma versão nova na hora e a
  aplica (ou avisa que já está na mais recente / sem conexão), sem precisar
  limpar o navegador.
- **Logo animado:** o ícone Camadas também aparece animado no cabeçalho e na
  tela de carregamento (respeita "reduzir movimento").

- **Escola E — UX/UI Design**, módulo 1 "Design centrado no usuário" (5 aulas):
  UX e pesquisa, usabilidade, cor e acessibilidade, layout e design systems,
  prototipação e teste de usabilidade; termos novos no glossário e 5 desafios de
  programação. Com esta, as 12 escolas (A a L) têm conteúdo publicado.
- **Escola K — Inteligência Artificial**, módulo 1 "IA na prática" (5 aulas):
  aprendizado de máquina, k-NN, avaliação de modelos, redes neurais e IA
  generativa com uso responsável; termos novos no glossário e 5 desafios de
  programação.
- **Escola J — Infraestrutura e Servidores**, módulo 1 "Servidores no mundo real"
  (5 aulas): disponibilidade e SLA, Linux e logs, contêineres, nuvem e escalabilidade,
  monitoramento e recuperação de desastres; 3 termos novos e 5 desafios de programação.
- **Escola F — Engenharia de Software**, módulo 1 "Do requisito à entrega" (5 aulas):
  métodos ágeis, Git, testes automatizados, requisitos e histórias de usuário, e
  qualidade com CI/CD; 4 termos novos e 5 desafios de programação.
- **Escola G — Programação Orientada a Objetos**, disciplina com módulo 1
  "Pensando em objetos" (5 aulas): classes e objetos, encapsulamento, herança,
  polimorfismo e interfaces, composição e SOLID; 5 termos novos e 5 desafios
  de programação, todos com JavaScript executável.
- **Escola H — Banco de Dados**, disciplina "Modelagem e Projeto de Bancos de Dados",
  módulo 1 "Projetando bancos confiáveis" (5 aulas): modelagem, normalização,
  chaves e integridade, índices e desempenho, transações e ACID; 5 termos novos
  e 2 desafios de programação. O limite de tamanho do app subiu de 260 para 280 KB.
- **Escola D — Desenvolvimento Web**, disciplina "HTML, CSS e a Web", módulo 1
  (5 aulas): HTML semântico, CSS e a cascata, Flexbox e design responsivo,
  formulários e acessibilidade, e o projeto de um portfólio publicado no GitHub
  Pages; 7 termos novos no glossário.
- Nova simulação **`editor`**: editor de HTML, CSS e JS com prévia ao vivo dentro
  da aula, na mesma iframe isolada do Editor Web. Blocos de código agora aceitam
  as linguagens `html` e `css`.
- **Escola L — Cibersegurança**, disciplina "Fundamentos de Cibersegurança",
  módulo 1 "Defesa em profundidade" (5 aulas): tríade CIA, senhas com hash e MFA,
  phishing, injeção de SQL (com demo no banco de treino) e higiene de segurança
  com backup 3-2-1; 7 termos novos e 4 desafios de programação.
- O motor de SQL aceita um valor literal no lado esquerdo de uma condição
  (por exemplo `1 = 1`).
- **Redes, módulo 2 "Operando e protegendo a rede"** (5 aulas): diagnóstico com
  ping, traceroute e nslookup; Wi-Fi seguro; HTTPS e TLS; VPN e túneis; e o
  projeto da rede de um escritório. Três desafios de programação novos
  (`diagnosticar`, `usaVpn`, `prefixoPara`).
- **Escola I — Arquitetura de Redes**, disciplina "Redes de Computadores",
  módulo 1 (5 aulas): modelo em camadas e encapsulamento, sub-redes (VLSM),
  roteamento, TCP, UDP e portas, e DHCP, NAT e firewall; 9 termos novos no
  glossário e dois desafios de programação. Tem pedaço próprio (`aulas-redes`),
  então não pesa no app.
- **Escola C — Python, módulo 2 "Python no dia a dia"** (5 aulas): textos e métodos,
  tuplas e conjuntos, arquivos com open/with, erros com try/except e módulos com
  pip e ambientes virtuais; 5 termos novos no glossário.
- **Escola C — SQL, módulo 2 "Refinando e alterando dados"** (5 aulas): DISTINCT,
  IN, NULL e apelidos; HAVING; LEFT JOIN; INSERT e UPDATE; DELETE e cuidados.
  5 termos novos no glossário.
- Motor de SQL ampliado (HAVING, LEFT JOIN, DISTINCT, IN, IS NULL, apelidos,
  INSERT, UPDATE e DELETE, com proteção da chave primária). O simulador guarda as
  alterações do banco, e exercícios que alteram dados são corrigidos comparando o
  estado final das tabelas.
- Novo tipo de questão **consulta SQL**: você escreve a consulta e o app compara
  as colunas e as linhas do resultado com o esperado (a ordem só conta quando o
  exercício pede ORDER BY), com feedback específico. Os desafios das 5 aulas de SQL
  agora usam esse tipo, e o CI confere que cada solução de referência passa.
- **Escola C — SQL, módulo 1 "Consultando dados"** (5 aulas): SELECT, WHERE,
  ORDER BY e LIMIT, agregações com GROUP BY e JOIN; 5 termos novos no glossário.
- Banco de dados de treino dentro do app (simulação `sql`): motor de SQL próprio
  com SELECT, WHERE (AND, OR, LIKE), JOIN, GROUP BY, ORDER BY e LIMIT, testado, e
  teste que confere cada resposta numérica das aulas contra o motor.
- **JavaScript, módulo 3 "Projeto: app de tarefas"** (5 aulas): estado e funções
  puras, tela com DOM, salvar no navegador, consumir uma API e testar.

### Alterado

- Orçamento de tamanho: o limite agora separa o app (260 KB) das aulas (700 KB,
  carregadas só ao abrir a disciplina); Fundamentos foi dividido em dois pedaços.

- **JavaScript, módulo 2 "JavaScript na web"** (5 aulas): JSON, desestruturação e
  spread, DOM e eventos, erros com try/catch, assíncrono com Promises e async/await.
- **Fundamentos, módulo 4 "Infraestrutura moderna"** (5 aulas): Virtualização,
  Contêineres e Docker, Computação em nuvem, Git, Bancos de dados e SQL.
- **Escola C — Python, módulo 1** (5 aulas): variáveis e f-strings, condicionais,
  listas e laços, funções, dicionários e compreensões, sempre comparadas com
  JavaScript no console.
- A tela de Escolas lista várias disciplinas por escola; 10 termos novos no glossário.
- **Escola C — JavaScript, módulo 1 "Primeiros passos em JavaScript"** (5 aulas
  completas): Variáveis e tipos, Condicionais, Laços e arrays, Funções e arrow
  functions, Objetos com map/filter/reduce; 7 termos novos no glossário.
- Console de JavaScript nas demonstrações (simulação `js`) e exercícios de
  programação corrigidos automaticamente por casos de teste, executados num
  Web Worker isolado, sem rede e com limite de 2 s.
- **Fundamentos, módulo 3 — "Dados: guardar, acelerar, comprimir e proteger"**
  (5 aulas completas): Unidades de dados, Hierarquia de memória e cache,
  Armazenamento (SSD, HD, RAID e backup), Compressão e Criptografia; 8 termos
  novos no glossário.
- Laboratório **Dados** com 5 simuladores: unidades (base 1000 × 1024), cache
  (LRU e FIFO), RAID 0/1/5 com falha de disco, compressão RLE e cifra de César
  com força bruta.
- **Fundamentos, módulo 2 — "Sistemas, redes e segurança"** (5 aulas completas):
  Sistema operacional e processos, Permissões de arquivo, IP e sub-redes, DNS e
  HTTP, Senhas e segurança; 10 termos novos no glossário.
- Laboratório **Sistemas, redes e segurança** com 5 simuladores: escalonador de
  processos (FIFO e Round Robin), permissões (rwx e octal), calculadora de IP e
  sub-rede, passo a passo de abrir um site (DNS e HTTP) e força de senha.
- O conteúdo das aulas agora vai em pedaços de JavaScript próprios (um por
  disciplina), mantendo o código do app dentro do orçamento de tamanho.
- **Escola A — "Fundamentos da Computação"** (5 aulas completas): Bits e binário,
  Texto e hexadecimal, Portas lógicas, CPU e memória, Arquivos e terminal;
  15 termos novos no glossário.
- Laboratórios novos: **Binário** (bits, soma com vai-um, texto em bytes),
  **Portas lógicas** (AND/OR/XOR..., meio-somador e somador completo),
  **CPU e memória** (assembly didático com ciclo buscar–decodificar–executar) e
  **Terminal** simulado (sistema de arquivos de mentira, com missões).
- Montador de aulas (`content/fundamentos/montar.ts`) para as aulas da escola A.
- **Módulo 2 de Lógica — "Organizando dados e código"**: Vetores, Funções e
  procedimentos, Busca linear e binária, Ordenação e Recursividade (5 aulas
  completas, 13 termos novos no glossário).
- **Sincronização entre aparelhos** via Gist privado do aluno (token com escopo
  `gist`), com junção sem perda de progresso e indicador no topo.
- **Nova identidade visual**: ícone hexagonal neon com "T" de circuito; ícones
  PNG e maskable para instalar no Android e no iPhone.
- Laboratório de busca e ordenação (bolha, seleção, inserção, linear, binária).
- Portugol com vetores, funções, procedimentos, recursão e pilha de chamadas.
- Tutor de pistas, diagnóstico adaptativo, recomendações, "Meu progresso" e
  conquistas.
- Testes de ponta a ponta (Playwright, desktop e celular) e orçamento de
  tamanho do JavaScript no CI.
- Documentação: arquitetura, guia de autoria de aulas e ADR 0002.

### Corrigido

- O app não quebra mais quando o navegador bloqueia o service worker.

## Antes

- Fundação (Fase 2): React + TypeScript, temas, testes, CI e deploy no GitHub
  Pages; módulo 1 de Lógica, revisão espaçada, glossário, busca, laboratórios,
  modo offline e Editor Web isolado.
