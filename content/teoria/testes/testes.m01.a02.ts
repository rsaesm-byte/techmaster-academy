import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'testes.m01.a02',
  resumo:
    'Níveis e tipos de teste: componente, integração, sistema, aceite, homologação, funcional, não funcional, regressão, confirmação, fumaça, sanidade, caixa-preta, caixa-branca, desktop ERP web mobile, relatório de execução',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Onde e o que testar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dois eixos organizam o teste: **nível** (onde ele acontece no sistema) e **tipo** (o que se verifica). Separar os dois evita confusão: um teste de **integração** pode ser **funcional** (o dado foi gravado?) ou **não funcional** (a gravação é rápida o bastante?).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine um prédio: o nível é o **andar** (peça isolada, ligação entre peças, prédio inteiro, entrega ao morador) e o tipo é a **inspeção** feita (elétrica, ruído, segurança, aparência).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Escopo', 'Quem costuma testar', 'Exemplo'],
              linhas: [
                [
                  'Componente',
                  'uma função ou classe isolada',
                  'desenvolvedor',
                  'cálculo de imposto',
                ],
                [
                  'Integração',
                  'módulos comunicando',
                  'desenvolvedor e testador',
                  'tela grava no banco',
                ],
                [
                  'Sistema',
                  'produto completo, ponta a ponta',
                  'time de testes',
                  'pedido do login à nota',
                ],
                [
                  'Aceite',
                  'o cliente ou usuário valida',
                  'cliente e analistas',
                  'homologação do relatório',
                ],
              ],
              legenda:
                'Quanto **mais baixo** o nível, mais **rápido e barato** encontrar e corrigir o defeito.',
            },
          ],
        },
        {
          titulo: 'Plataformas da vaga: desktop, web e mobile',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **ERP desktop**, o **site** e o **aplicativo** passam pelos mesmos níveis e tipos. Muda o que se observa: no desktop, janelas, impressão e integração com banco; na web, navegadores e resolução; no mobile, tamanhos de tela, sistemas operacionais, rede instável e permissões.',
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
          titulo: 'Tipos de teste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Pergunta que responde', 'Exemplo'],
              linhas: [
                ['Funcional', 'faz o que deve?', 'o total soma os itens'],
                ['Não funcional', 'faz isso bem?', '200 usuários simultâneos'],
                [
                  'Regressão',
                  'o que já funcionava ainda funciona?',
                  'rodar o pacote após cada entrega',
                ],
                [
                  'Confirmação (reteste)',
                  'o defeito corrigido sumiu?',
                  'repetir o caso que falhou',
                ],
                ['Fumaça', 'o básico está de pé?', 'abrir, entrar, abrir um pedido'],
                ['Sanidade', 'a correção específica está ok?', 'conferir só a tela ajustada'],
              ],
              legenda: '**Reteste** confirma a correção; **regressão** procura efeitos colaterais.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto: 'Mnemônico: **reteste olha o defeito; regressão olha o entorno.**',
            },
          ],
        },
        {
          titulo: 'Caixa-preta e caixa-branca',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Abordagem', 'Olha para...', 'Exemplos de técnica'],
              linhas: [
                [
                  'Caixa-preta',
                  'entradas e saídas, sem ver o código',
                  'partição, valor limite, tabela de decisão',
                ],
                ['Caixa-branca', 'a estrutura interna', 'cobertura de comandos e decisões'],
                [
                  'Experiência',
                  'o conhecimento da equipe',
                  'teste exploratório, adivinhação de erros',
                ],
              ],
              legenda:
                'Equipes de teste de sistema e aceite usam bastante **caixa-preta**; a **caixa-branca** é comum nos testes de componente.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const execucao = [\n  { caso: "login valido", resultado: "passou" },\n  { caso: "pedido grava no banco", resultado: "falhou" },\n  { caso: "cliente aprova fatura", resultado: "passou" },\n];\nconst p = execucao.filter((e) => e.resultado === "passou").length;\nconsole.log(p + " de " + execucao.length + " passaram (" + Math.round(p * 100 / execucao.length) + "%)");',
              legenda:
                'Um **relatório de execução** resume quantos casos passaram: base para decidir se a versão pode seguir.',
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
          titulo: 'Montando um plano simples por nível',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Sistema: ERP de pedidos (FICTÍCIO)\nComponente:  calcular_imposto(valor) com 5 valores\nIntegração:  pedido gravado e estoque baixado\nSistema:     emitir pedido do login até a nota\nAceite:      o financeiro aprova o relatório mensal\nNão funcional: 200 usuários emitindo pedidos ao mesmo tempo',
              legenda:
                'O plano lista **um exemplo de cada nível**, mais um teste **não funcional**.',
            },
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Liste os riscos', texto: 'O que mais prejudica o negócio se falhar?' },
                { titulo: 'Escolha os níveis', texto: 'Onde cada risco é melhor detectado?' },
                {
                  titulo: 'Defina os tipos',
                  texto: 'Funcional, desempenho, segurança, compatibilidade.',
                },
                {
                  titulo: 'Planeje a regressão',
                  texto: 'Quais casos sempre rodam a cada entrega?',
                },
                {
                  titulo: 'Registre os resultados',
                  texto: 'Use um relatório de execução simples e honesto.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Homologação com o cliente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **homologação** (teste de aceite) é a etapa em que o cliente confere se o sistema atende ao combinado. Prepare **roteiros claros**, um **ambiente estável**, **dados fictícios** e uma forma simples de registrar **ajustes e defeitos**. Evite surpresas: o cliente deve saber o que vai testar e quanto tempo tem.',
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
                '**Testar só pela interface** e esquecer os níveis baixos, onde o defeito sairia mais barato.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar testes não funcionais** até a produção revelar lentidão ou falha de segurança.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir reteste com regressão** e corrigir um defeito quebrando outro sem perceber.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Homologar sem roteiro**: o cliente testa o que lembra e os defeitos aparecem depois.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto: 'Em **ambientes de teste** use sempre dados fictícios ou anonimizados.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o modelo em V',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No **modelo em V**, cada etapa de construção tem um nível de teste correspondente: requisitos ↔ aceite, projeto geral ↔ sistema, projeto detalhado ↔ integração, código ↔ componente. A ideia é **planejar o teste junto com a construção**. Na prática, métodos ágeis repetem esse desenho em ciclos curtos, com testes automatizados rodando a cada mudança.',
            },
          ],
        },
        {
          titulo: 'Perguntas que aparecem em entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Qual a diferença entre teste de **integração** e de **sistema**? A integração olha a comunicação entre partes; o sistema olha o produto completo, de ponta a ponta.',
                'O que você faria para testar um **ERP desktop** novo? Começaria pelos fluxos críticos do negócio, definiria dados fictícios, testaria integração com o banco e planejaria a regressão.',
                'Como priorizar quando há **pouco tempo**? Pelo risco: o que mais prejudica o cliente e o que mais mudou nesta versão.',
                'Como você **comunica** um resultado ruim? Com fatos, evidências e opções, sem culpar ninguém.',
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
                ['Níveis', 'componente, integração, sistema, aceite'],
                ['Tipos', 'funcional, não funcional, regressão, reteste'],
                ['Fumaça x sanidade', 'básico geral x correção específica'],
                ['Caixa-preta', 'olha entradas e saídas'],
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
                ['Qual nível checa a comunicação entre módulos?', 'integração'],
                [
                  'O que é teste não funcional?',
                  'avalia como o sistema se comporta: desempenho, segurança...',
                ],
                ['Reteste ou regressão para confirmar a correção?', 'reteste'],
                ['Quem faz o aceite?', 'o cliente ou usuário'],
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
                'Próxima aula: **Casos de teste e técnicas de caixa-preta**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
