import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'so.m01.a03',
  resumo:
    'Memória virtual e paginação: espaço de endereçamento, páginas e quadros, tabela de páginas, TLB, falta de página, swap, algoritmos de substituição, thrashing e diagnóstico de lentidão por falta de memória.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Cada programa acredita ter a memória toda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **memória virtual** dá a cada processo a ilusão de ter um espaço de endereços grande, contínuo e só seu, mesmo que a RAM real seja pequena e dividida entre muitos programas. O SO e o hardware (a **MMU**) traduzem os endereços virtuais, usados pelos programas, em endereços **físicos**, na RAM. Isso traz **isolamento** (um programa não lê a memória do outro) e permite rodar mais programas do que a RAM comportaria, usando o disco como apoio.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine uma **biblioteca com estantes numeradas** (RAM) e vários leitores que anotam livros pelo "número da prateleira do meu caderno" (virtual). Um **bibliotecário** (SO) mantém uma tabela que diz onde, na biblioteca real, está cada prateleira do caderno de cada leitor. Livros pouco usados vão para o depósito (disco).',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Página',
                  texto: 'Bloco de tamanho fixo (em geral 4 KB) do espaço virtual.',
                },
                { termo: 'Quadro (frame)', texto: 'Bloco do mesmo tamanho na RAM física.' },
                { termo: 'Tabela de páginas', texto: 'Mapa: página virtual → quadro físico.' },
                { termo: 'Falta de página', texto: 'Acesso a uma página que não está na RAM.' },
                {
                  termo: 'Swap / arquivo de paginação',
                  texto: 'Área do disco usada como extensão da RAM.',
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
          titulo: 'Como o endereço é traduzido',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Endereço virtual = [ nº da página | deslocamento ]\n\n1. A MMU olha o nº da página na tabela de páginas do processo.\n2. Se a página está na RAM: endereço físico = [ nº do quadro | deslocamento ].\n3. Se não está: FALTA DE PÁGINA -> o SO traz a página do disco para um quadro livre.',
              legenda: 'O deslocamento não muda: só o número da página é traduzido.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'A tradução acontece a **cada acesso à memória**. Para não ficar lento, a MMU guarda as traduções recentes em uma pequena memória muito rápida, a **TLB**.',
            },
          ],
        },
        {
          titulo: 'Falta de página e substituição',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Algoritmo', 'Regra', 'Observação'],
              linhas: [
                ['FIFO', 'tira a página mais antiga', 'simples; pode tirar uma página muito usada'],
                [
                  'LRU (menos recentemente usada)',
                  'tira a que está há mais tempo sem uso',
                  'boa na prática, cara de implementar exatamente',
                ],
                [
                  'Relógio (clock)',
                  'aproxima o LRU com um bit de referência',
                  'usado em sistemas reais',
                ],
                [
                  'Ótimo (Belady)',
                  'tira a que será usada mais tarde no futuro',
                  'impossível na prática; serve de comparação',
                ],
              ],
              legenda:
                'Quando a RAM está cheia, o SO escolhe uma página "vítima"; se ela foi alterada, precisa ser gravada no disco antes.',
            },
          ],
        },
        {
          titulo: 'Vantagens da paginação',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Isolamento:** cada processo enxerga só o seu espaço.',
                '**Sem fragmentação externa:** páginas de tamanho fixo cabem em qualquer quadro livre.',
                '**Compartilhamento:** bibliotecas comuns podem ocupar um só lugar na RAM, mapeadas em vários processos.',
                '**Carga sob demanda:** só as páginas realmente usadas vão para a RAM.',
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
          titulo: 'Simulando FIFO e LRU',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def faltas_fifo(sequencia, quadros):\n    mem, faltas = [], 0\n    for p in sequencia:\n        if p not in mem:\n            faltas += 1\n            if len(mem) == quadros:\n                mem.pop(0)\n            mem.append(p)\n    return faltas\n\ndef faltas_lru(sequencia, quadros):\n    mem, faltas = [], 0\n    for p in sequencia:\n        if p in mem:\n            mem.remove(p)           # atualiza: passa a ser o mais recente\n        else:\n            faltas += 1\n            if len(mem) == quadros:\n                mem.pop(0)          # sai o menos recente\n        mem.append(p)\n    return faltas\n\nseq = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]\nprint("FIFO:", faltas_fifo(seq, 3), "faltas")\nprint("LRU: ", faltas_lru(seq, 3), "faltas")',
              legenda: 'Compare quantas faltas cada política gera e mude o número de quadros.',
            },
          ],
        },
        {
          titulo: 'Diagnosticando falta de memória no computador',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Veja a memória em uso',
                  texto: 'Gerenciador de Tarefas > Desempenho > Memória; no Linux, `free -h`.',
                },
                {
                  titulo: 'Procure o consumidor',
                  texto: 'Ordene os processos por memória e identifique o culpado.',
                },
                {
                  titulo: 'Observe o arquivo de paginação',
                  texto:
                    'Uso alto e disco 100% ocupado indicam que o sistema está trocando páginas.',
                },
                {
                  titulo: 'Aja',
                  texto: 'Feche aplicativos, reinicie um serviço com vazamento, aumente a RAM.',
                },
                {
                  titulo: 'Documente',
                  texto: 'Anote o processo e o horário para o chamado ou para o time responsável.',
                },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Provável causa'],
              linhas: [
                ['disco a 100% e tudo lento, pouca RAM livre', 'thrashing: excesso de paginação'],
                [
                  'uso de memória crescendo sem parar em um processo',
                  'vazamento de memória (*memory leak*)',
                ],
                [
                  'erro "out of memory" em um programa',
                  'limite do processo ou da máquina atingido',
                ],
                [
                  'sistema lento só ao abrir arquivos grandes',
                  'pouca RAM para o tamanho do arquivo',
                ],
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
                'Boa parte dos chamados de "computador lento" em máquinas com 4 GB de RAM é paginação em excesso: o navegador, o Teams e o antivírus juntos passam da memória, e o sistema passa o tempo trocando páginas com o disco. Trocar um HDD por SSD ameniza, mas **aumentar a RAM** resolve de verdade. Em servidores, monitorar a memória disponível e a taxa de paginação permite agir antes do problema chegar ao usuário.',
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
                '**Achar que memória virtual é "RAM extra de graça":** o disco é milhares de vezes mais lento; depender dele deixa tudo arrastado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Desativar o arquivo de paginação** para "ganhar desempenho": programas e o sistema podem falhar quando a RAM acabar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ler "memória em uso" como problema:** o SO usa a RAM livre como cache de disco de propósito. Preocupe-se com a **memória disponível** e com a paginação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir memória (RAM) com armazenamento (disco).**',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Thrashing:** quando o sistema passa mais tempo trazendo e levando páginas do que executando programas. É o ponto em que a máquina "trava", e a solução é reduzir a carga.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um usuário reclama que o notebook fica inutilizável depois de algumas horas. O Gerenciador de Tarefas mostra um aplicativo corporativo usando 5,8 GB e crescendo, em uma máquina de 8 GB, com o disco em 100%. É um vazamento: o programa não devolve memória que já não usa. A solução imediata é reiniciar o aplicativo; a definitiva é abrir um chamado ao fornecedor com a evidência (gráfico de uso ao longo do tempo).',
            },
          ],
        },
        {
          titulo: 'Por dentro: a TLB e as tabelas multinível',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tabela de páginas linear para 64 bits seria gigantesca, por isso se usam **tabelas em vários níveis**, que só existem para as regiões de memória realmente usadas. Em contrapartida, a tradução exige vários acessos à memória; a **TLB** guarda as traduções recentes e acerta na imensa maioria dos casos, tornando o custo quase invisível. Trocar de processo exige limpar ou marcar a TLB, e por isso a troca de contexto custa mais do que parece. Além disso, "páginas grandes" (2 MB ou mais) reduzem a pressão sobre a TLB em bancos de dados e servidores.',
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
                ['Memória virtual', 'ilusão de espaço próprio e contínuo'],
                ['Página e quadro', 'blocos de mesmo tamanho (virtual e físico)'],
                ['Tabela de páginas', 'traduz virtual em físico'],
                ['Falta de página', 'traz a página do disco'],
                ['Substituição', 'FIFO, LRU, relógio'],
                ['Thrashing', 'paginação excessiva, tudo lento'],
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
                ['O que a MMU faz?', 'traduz endereços virtuais em físicos'],
                ['O que é uma falta de página?', 'acesso a uma página que não está na RAM'],
                ['Por que a TLB existe?', 'acelerar a tradução, guardando as recentes'],
                ['O que é thrashing?', 'o sistema gasta mais tempo paginando do que executando'],
                [
                  'Qual a cura mais eficaz para paginação excessiva?',
                  'mais RAM ou menos programas abertos',
                ],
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
                'Próxima aula: **Concorrência e deadlock**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
