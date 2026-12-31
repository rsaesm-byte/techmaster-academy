import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m03.a01',
  resumo:
    'Projeto do app de tarefas, parte 1: modelar o estado como dados simples, escrever funções puras que o transformam (adicionar, concluir, remover, filtrar), validar entradas e preparar o código para ser testado.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Comece pelos dados, não pela tela',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Neste módulo você constrói um **app de tarefas completo**. A decisão mais importante vem antes de qualquer botão: **como representar os dados**. Quando o **estado** (o conjunto de dados que descreve o app em um instante) é simples e bem definido, a tela vira consequência, o salvamento fica trivial e os testes são fáceis. Quando o estado é bagunçado, tudo o mais sofre.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Fórmula de todo app: **tela = função(estado)**. Dado o mesmo estado, a tela sempre sai igual. Quem muda o estado são **ações** (adicionar, concluir...), e quem as executa são **funções puras** que recebem o estado antigo e devolvem o novo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Estado', texto: 'Todos os dados de que a tela precisa em um instante.' },
                { termo: 'Ação', texto: 'Algo que muda o estado: adicionar, concluir, remover.' },
                {
                  termo: 'Função pura',
                  texto: 'Mesma entrada, mesma saída, sem efeitos colaterais.',
                },
                {
                  termo: 'Fonte única da verdade',
                  texto: 'Cada informação existe em um só lugar.',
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
          titulo: 'Modelando o estado',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// O estado inteiro do app em um objeto simples e serializável\nconst estadoInicial = {\n  tarefas: [\n    { id: 1, titulo: "Estudar JavaScript", feita: false, criadaEm: "2026-12-30T10:00:00.000Z" },\n  ],\n  filtro: "todas",      // "todas" | "pendentes" | "feitas"\n  proximoId: 2,\n};',
              legenda:
                'Só dados simples (texto, número, booleano, listas, objetos): assim o estado pode virar JSON e voltar sem perdas.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Não guarde o que dá para calcular.** O contador de pendentes não é um campo: derive-o da lista (`tarefas.filter(t => !t.feita).length`). Campos duplicados saem de sincronia e geram bugs.',
            },
          ],
        },
        {
          titulo: 'As ações como funções puras',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'export function adicionar(estado, titulo) {\n  const texto = titulo.trim();\n  if (!texto) return estado;                  // nada a fazer\n  const tarefa = { id: estado.proximoId, titulo: texto, feita: false, criadaEm: new Date().toISOString() };\n  return { ...estado, tarefas: [...estado.tarefas, tarefa], proximoId: estado.proximoId + 1 };\n}\n\nexport const alternar = (estado, id) => ({\n  ...estado,\n  tarefas: estado.tarefas.map((t) => (t.id === id ? { ...t, feita: !t.feita } : t)),\n});\n\nexport const remover = (estado, id) => ({\n  ...estado,\n  tarefas: estado.tarefas.filter((t) => t.id !== id),\n});\n\nexport const mudarFiltro = (estado, filtro) => ({ ...estado, filtro });',
              legenda: 'Nenhuma altera o `estado` recebido. Todas devolvem um objeto novo.',
            },
          ],
        },
        {
          titulo: 'Dados derivados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'export function tarefasVisiveis({ tarefas, filtro }) {\n  if (filtro === "pendentes") return tarefas.filter((t) => !t.feita);\n  if (filtro === "feitas") return tarefas.filter((t) => t.feita);\n  return tarefas;\n}\n\nexport const resumo = ({ tarefas }) => ({\n  total: tarefas.length,\n  feitas: tarefas.filter((t) => t.feita).length,\n  pendentes: tarefas.filter((t) => !t.feita).length,\n});',
              legenda:
                'Funções de leitura também são puras: recebem o estado e calculam o que a tela precisa mostrar.',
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
          titulo: 'Organizando os arquivos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'tarefas/\n├── index.html\n├── estado.js        # funções puras: adicionar, alternar, remover... (sem DOM!)\n├── tela.js          # desenha o estado no DOM e liga os eventos\n├── armazenamento.js # salvar/carregar (aula 3)\n└── api.js           # buscar dados externos (aula 4)',
              legenda:
                'O arquivo `estado.js` **não menciona** `document` nem `localStorage`. Isso o deixa testável com `node` e reutilizável em outro projeto.',
            },
          ],
        },
        {
          titulo: 'Testando as funções sem abrir o navegador',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'import { adicionar, alternar, remover, resumo } from "./estado.js";\n\nlet e = { tarefas: [], filtro: "todas", proximoId: 1 };\ne = adicionar(e, "  Estudar  ");\ne = adicionar(e, "Treinar");\ne = alternar(e, 1);\n\nconsole.assert(e.tarefas[0].titulo === "Estudar", "deve aparar espaços");\nconsole.assert(resumo(e).feitas === 1, "uma tarefa feita");\nconsole.assert(adicionar(e, "   ") === e, "título vazio é ignorado");\nconsole.log("ok");',
              legenda:
                'Como as funções são puras, o teste é só entrada e saída. Na aula 5 isso vira testes automatizados de verdade.',
            },
          ],
        },
        {
          titulo: 'Pensando em edge cases desde o início',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Caso', 'Decisão'],
              linhas: [
                ['Título vazio ou só espaços', 'ignorar a ação (devolver o mesmo estado)'],
                ['Título enorme', 'limitar o tamanho (ex.: 200 caracteres)'],
                ['ID inexistente em alternar/remover', 'não faz nada, sem erro'],
                ['Duas tarefas com o mesmo título', 'permitido; o `id` as distingue'],
                ['Lista vazia', 'tela mostra mensagem amigável (estado vazio)'],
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
                '**Misturar dados e tela.** Guardar o estado "dentro" de elementos do DOM (por exemplo, ler `li.classList.contains("feita")` para saber se está feita) amarra tudo e torna impossível testar e salvar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar o índice como ID.** Ao remover um item, os índices mudam e a ação atinge a tarefa errada. Use IDs estáveis.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar o estado recebido** (`estado.tarefas.push(...)`). A tela pode não atualizar e os testes ficam enganosos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`Date.now()` como único ID.** Dois cliques no mesmo milissegundo geram IDs iguais. Use um contador (`proximoId`) ou `crypto.randomUUID()`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Funções que "fazem tudo"** (ler o campo, validar, alterar a lista, redesenhar, salvar) não se testam nem se reutilizam. Separe: **validar → transformar estado → desenhar → salvar**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: de onde vem essa arquitetura',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A ideia de "estado + ações puras + tela derivada" é a base de ferramentas muito usadas: **Redux**, o `useReducer` do React, o **Pinia** do Vue e a arquitetura **Elm**. Elas diferem na sintaxe, mas compartilham o princípio: **fluxo de dados em uma direção**. Ação → novo estado → nova tela. Ao construir isso à mão agora, você entende o que cada framework automatiza, e fica mais fácil escolher e depurar quando chegar a hora de usar um.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Estado pequeno, serializável e com uma única fonte da verdade.',
                'Ações como funções puras, nomeadas pelo que fazem.',
                'Derive o que puder (contadores, listas filtradas) em vez de guardar.',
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
                ['Tela', 'função do estado'],
                ['Estado', 'dados simples e serializáveis'],
                ['Ação', 'função pura: (estado, entrada) => novo estado'],
                ['Derivar', 'não guarde o que se calcula'],
                ['ID', 'estável, nunca o índice'],
                ['Separar', 'estado.js sem DOM'],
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
                ['Por que o estado deve ser serializável?', 'para salvar como JSON e restaurar'],
                ['Por que não usar o índice como ID?', 'os índices mudam ao remover itens'],
                ['Onde calcular o número de pendentes?', 'derivado da lista, sem guardar'],
                ['O que torna a ação testável?', 'ser função pura'],
                ['O que evitar no arquivo estado.js?', 'qualquer acesso a DOM ou armazenamento'],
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
                'Próxima aula: **lista de tarefas na tela**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
