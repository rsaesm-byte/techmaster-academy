import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'vue.m01.a03',
  resumo:
    'Reatividade no Vue: ref e reactive, computed (valores derivados com cache), watch e watchEffect, quando usar cada um, ciclo de vida (onMounted), e armadilhas de perda de reatividade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Estado, derivados e efeitos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A reatividade do Vue gira em torno de **três ideias** que formam o seu "modelo mental": o **estado** (dados que mudam, guardados com `ref` ou `reactive`), os **valores derivados** (calculados a partir do estado, com `computed`) e os **efeitos** (ações disparadas por mudanças, como salvar ou chamar uma API, com `watch`). Quem separa bem essas três coisas escreve componentes simples e sem bugs de sincronização.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Pergunta que responde', 'Exemplo'],
              linhas: [
                ['`ref` / `reactive`', '"qual é o dado?"', 'lista de tarefas, texto do campo'],
                [
                  '`computed`',
                  '"o que se calcula a partir dele?"',
                  'total, lista filtrada, nome completo',
                ],
                [
                  '`watch` / `watchEffect`',
                  '"o que **acontece** quando ele muda?"',
                  'salvar no navegador, buscar na API',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**Não guarde em estado o que pode ser calculado.** Se `total` é a soma dos itens, deixe-o como `computed`. Dois dados que precisam ser mantidos em sincronia são uma fonte garantida de bugs.',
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
          titulo: 'ref e reactive',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'import { ref, reactive } from "vue";\n\nconst contador = ref(0);          // qualquer tipo; use .value no script\ncontador.value++;\n\nconst usuario = reactive({ nome: "Ana", idade: 30 });  // só objetos; sem .value\nusuario.idade++;',
              legenda: '`ref` serve para tudo; `reactive` é só para objetos e arrays.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['', '`ref`', '`reactive`'],
              linhas: [
                ['tipos', 'qualquer valor', 'apenas objetos e arrays'],
                ['acesso no script', '`.value`', 'direto'],
                ['reatribuir tudo', 'sim (`x.value = novo`)', 'não: perde a reatividade'],
                ['recomendação', 'padrão para a maioria dos casos', 'útil para um objeto coeso'],
              ],
              legenda: 'Muitas equipes adotam **apenas `ref`** por consistência.',
            },
          ],
        },
        {
          titulo: 'computed: valores derivados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'import { ref, computed } from "vue";\nconst itens = ref([{ preco: 10, qtd: 2 }, { preco: 5, qtd: 3 }]);\nconst total = computed(() => itens.value.reduce((s, i) => s + i.preco * i.qtd, 0));\n// total.value === 35 e só é recalculado quando `itens` mudar',
              legenda: 'O resultado é **guardado em cache** até uma dependência mudar.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Uma `computed` deve ser **pura**: só calcula e devolve. Nada de alterar estado, chamar API ou mexer no DOM dentro dela.',
            },
          ],
        },
        {
          titulo: 'watch e watchEffect',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'import { ref, watch, watchEffect } from "vue";\nconst busca = ref("");\nconst resultados = ref([]);\n\n// reage a uma fonte específica; recebe novo e antigo valor\nwatch(busca, async (novo) => {\n  if (novo.length < 3) { resultados.value = []; return; }\n  const r = await fetch(`/api/produtos?q=${encodeURIComponent(novo)}`);\n  resultados.value = await r.json();\n});\n\n// roda agora e sempre que qualquer dependência usada nele mudar\nwatchEffect(() => { document.title = `Busca: ${busca.value}`; });',
              legenda: '`watch` é explícito; `watchEffect` descobre as dependências sozinho.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Opção do `watch`', 'Efeito'],
              linhas: [
                ['`{ immediate: true }`', 'roda já na criação'],
                ['`{ deep: true }`', 'observa mudanças aninhadas em objetos'],
                ['`{ flush: "post" }`', 'roda depois da atualização do DOM'],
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
          titulo: 'Busca com atraso (debounce) e persistência',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'import { ref, watch, onMounted } from "vue";\n\nconst tarefas = ref([]);\n\nonMounted(() => {\n  try { tarefas.value = JSON.parse(localStorage.getItem("tarefas") ?? "[]"); }\n  catch { tarefas.value = []; }\n});\n\nwatch(tarefas, (lista) => {\n  try { localStorage.setItem("tarefas", JSON.stringify(lista)); } catch {}\n}, { deep: true });\n\n// debounce simples: espera 300ms sem digitar para buscar\nlet t;\nwatch(busca, (novo) => { clearTimeout(t); t = setTimeout(() => buscar(novo), 300); });',
              legenda:
                'Carregar ao montar, salvar quando mudar e adiar a busca enquanto a pessoa digita.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '`localStorage` pode falhar (modo privado, cota cheia): use `try/catch`, como no exemplo.',
            },
          ],
        },
        {
          titulo: 'Ciclo de vida mais usado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Gancho', 'Quando roda', 'Uso típico'],
              linhas: [
                [
                  '`onMounted`',
                  'componente já está na tela',
                  'buscar dados, focar um campo, iniciar bibliotecas',
                ],
                ['`onUpdated`', 'após atualização do DOM', 'raro; prefira `watch`'],
                ['`onBeforeUnmount`', 'antes de remover', 'cancelar timers, remover listeners'],
                ['`onUnmounted`', 'depois de removido', 'limpezas finais'],
              ],
            },
          ],
        },
        {
          titulo: 'Extraindo lógica: composables',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// useContador.js\nimport { ref, computed } from "vue";\nexport function useContador(inicial = 0) {\n  const n = ref(inicial);\n  const dobro = computed(() => n.value * 2);\n  const incrementar = () => n.value++;\n  return { n, dobro, incrementar };\n}\n\n// no componente\nconst { n, dobro, incrementar } = useContador(5);',
              legenda:
                'Um *composable* é uma função que reaproveita estado e lógica reativa entre componentes.',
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
                '**Desestruturar um `reactive`** (`const { idade } = usuario`) perde a reatividade: `idade` vira um número comum. Use `toRefs(usuario)` ou mantenha `usuario.idade`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Substituir um `reactive` inteiro** (`usuario = {...}`). Os componentes continuam observando o objeto antigo. Com `ref`, atribua `x.value = novo`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Efeitos colaterais em `computed`.** O Vue não garante quando ela roda; alterar estado ali causa comportamentos confusos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Watchers que alteram o que observam** sem condição: loop infinito de atualizações.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Esquecer a limpeza.** `setInterval`, `addEventListener` e conexões abertas em `onMounted` devem ser encerrados em `onBeforeUnmount`, ou vazam memória e continuam rodando depois que a tela some.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Bugs de reatividade estão entre os mais comuns em projetos Vue, quase sempre por perda de reatividade em desestruturações ou por estado duplicado. Em revisões de código, a pergunta "isso é estado ou é derivado?" resolve muita coisa. Equipes também costumam extrair regras de negócio para *composables* ou funções puras testáveis, deixando o componente só com a apresentação e a ligação entre as partes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que `computed` é eficiente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma `computed` mantém uma **lista de dependências** (os `ref` que ela leu na última execução) e um marcador de "sujo" ou "limpo". Enquanto nenhuma dependência mudar, ler `total.value` devolve o valor guardado, **sem refazer a conta**. Quando uma dependência muda, ela só se marca como suja; o recálculo ocorre **na próxima leitura** (avaliação preguiçosa). Isso a torna ideal para cálculos caros, e é por isso que usar um método no template, que roda a cada renderização, costuma ser pior para operações pesadas.',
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
                ['`ref`', 'estado de qualquer tipo; `.value` no script'],
                ['`reactive`', 'objetos; não desestruturar'],
                ['`computed`', 'derivado, com cache e puro'],
                ['`watch`', 'efeito colateral ao mudar uma fonte'],
                ['`onMounted`', 'buscar dados ao entrar na tela'],
                ['Composable', 'função que reaproveita lógica reativa'],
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
                  'Quando usar `computed` e não `watch`?',
                  'para calcular um valor a partir de outros',
                ],
                [
                  'Por que desestruturar um `reactive` é perigoso?',
                  'os valores copiados deixam de ser reativos',
                ],
                ['Quando usar `watch`?', 'para executar efeitos (API, salvar) quando algo muda'],
                ['Onde limpar um `setInterval`?', 'em `onBeforeUnmount`'],
                ['O que é um composable?', 'função reutilizável com estado e lógica reativa'],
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
                'Próxima aula: **Componentes: props, eventos e slots**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
