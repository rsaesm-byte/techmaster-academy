import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ux.m01.a03',
  resumo:
    'Cor e acessibilidade: teoria básica da cor, papéis das cores na interface, contraste (WCAG), daltonismo, não depender só da cor, acessibilidade (POUR, WCAG, LBI), tecnologias assistivas e testes.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A cor comunica, mas não pode ser a única mensageira',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A cor transmite **hierarquia** (o que é mais importante), **estado** (sucesso, erro, aviso), **marca** (identidade) e **emoção**. Mas também é uma das principais fontes de problemas de acessibilidade: cerca de **1 em cada 12 homens** e **1 em cada 200 mulheres** têm alguma forma de daltonismo; além disso, pessoas com baixa visão, idosos e qualquer um sob a luz do sol enfrentam dificuldade com baixo contraste. **Acessibilidade** é projetar para a **maior diversidade de pessoas possível**, e isso vale para quem tem deficiência permanente, temporária (um braço engessado) ou situacional (celular na rua, com sol forte).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O **design universal** parte de um princípio simples: o que ajuda quem tem uma limitação costuma **ajudar todo mundo**. Legendas servem a quem é surdo e a quem está em um ônibus sem fone; contraste alto serve a quem tem baixa visão e a quem usa o celular ao sol.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Contraste', texto: 'Diferença de luminosidade entre texto e fundo.' },
                { termo: 'WCAG', texto: 'Diretrizes internacionais de acessibilidade para a web.' },
                { termo: 'LBI', texto: 'Lei Brasileira de Inclusão (Lei 13.146/2015).' },
                {
                  termo: 'Tecnologia assistiva',
                  texto: 'Leitor de tela, ampliador, controle por voz, teclado alternativo.',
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
          titulo: 'Cor na interface',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Papel', 'Exemplo', 'Dica'],
              linhas: [
                ['Cor de marca', 'logotipo, elementos de destaque', 'use com moderação'],
                [
                  'Cor de ação',
                  'botões e links principais',
                  'uma cor consistente para o que é clicável',
                ],
                [
                  'Cores de estado',
                  'verde (sucesso), vermelho (erro), amarelo (aviso), azul (informação)',
                  'sempre acompanhadas de ícone e texto',
                ],
                ['Neutras', 'texto, fundos, bordas', 'compõem 80 a 90% da interface'],
                [
                  'Superfícies e elevação',
                  'camadas de fundo',
                  'em tema escuro, tons mais claros indicam elevação',
                ],
              ],
              legenda:
                'A regra **60-30-10** ajuda: 60% neutra dominante, 30% secundária, 10% de destaque.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Cada cor de uma paleta funcional precisa de **vários tons** (claro para fundo, médio para ícone, escuro para texto). Gerar uma escala de 50 a 900 por cor evita improvisos.',
            },
          ],
        },
        {
          titulo: 'Contraste: os números do WCAG',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'AA (meta comum)', 'AAA'],
              linhas: [
                ['texto normal', '4,5:1', '7:1'],
                ['texto grande (24px, ou 19px negrito)', '3:1', '4,5:1'],
                ['ícones, bordas de campos, foco', '3:1', '—'],
                ['texto desabilitado ou puramente decorativo', 'sem exigência', '—'],
              ],
              legenda:
                'Calcule com o verificador do navegador, de plugins de design ou de ferramentas online. A razão varia de 1:1 (igual) a 21:1 (preto no branco).',
            },
          ],
        },
        {
          titulo: 'Daltonismo e percepção',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Dificuldade principal'],
              linhas: [
                ['protanopia / deuteranopia', 'confundem vermelhos e verdes'],
                ['tritanopia', 'confundem azuis e amarelos (raro)'],
                ['acromatopsia', 'vê em tons de cinza (muito rara)'],
                ['baixa visão', 'precisa de contraste, ampliação e espaço'],
              ],
              legenda:
                'Solução prática: **nunca use só a cor**. Combine com ícones, rótulos, formas, padrões ou sublinhado.',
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
          titulo: 'Exemplos de correção',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Problema', 'Correção'],
              linhas: [
                [
                  'campo de erro só com borda vermelha',
                  'borda + ícone de alerta + texto explicando',
                ],
                [
                  'gráfico com linhas só diferenciadas por cor',
                  'rótulos diretos, formas ou traços diferentes',
                ],
                ['link só colorido, sem sublinhado', 'sublinhado ou outro indicador além da cor'],
                [
                  'cinza claro (#aaa) sobre branco, razão 2,3:1',
                  'texto #595959 ou mais escuro (razão 7:1)',
                ],
                [
                  'botão desabilitado confundido com ativo',
                  'mudar também estilo e usar `aria-disabled` com explicação',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Em um painel de chamados com colunas "no prazo" (verde) e "atrasado" (vermelho), pessoas daltônicas não distinguem. A correção: acrescentar ícones (✔ e ⚠) e o texto "Atrasado há 2 dias" ao lado da cor.',
            },
          ],
        },
        {
          titulo: 'Os quatro princípios do WCAG (POUR)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Princípio', 'Significa', 'Exemplo prático'],
              linhas: [
                [
                  'Perceptível',
                  'todos conseguem perceber a informação',
                  'alternativa em texto para imagens, legendas, contraste',
                ],
                [
                  'Operável',
                  'todos conseguem usar',
                  'tudo acessível pelo teclado, foco visível, sem armadilhas de tempo',
                ],
                [
                  'Compreensível',
                  'textos e comportamento claros',
                  'linguagem simples, erros explicados, rótulos',
                ],
                [
                  'Robusto',
                  'funciona com tecnologias assistivas',
                  'HTML semântico e uso correto de ARIA',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Checklist de teste rápido',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escala de cinza',
                  texto: 'Coloque a tela em tons de cinza: a informação continua clara?',
                },
                {
                  titulo: 'Simule daltonismo',
                  texto: 'Use o simulador do navegador ou de plugin de design.',
                },
                {
                  titulo: 'Verifique o contraste',
                  texto: 'Em texto, ícones, bordas e estados de foco.',
                },
                {
                  titulo: 'Navegue pelo teclado',
                  texto: 'Tab, Enter, Espaço e Esc em todas as ações.',
                },
                { titulo: 'Amplie para 200%', texto: 'O texto cresce? O conteúdo não se perde?' },
                {
                  titulo: 'Use um leitor de tela',
                  texto: 'NVDA, VoiceOver ou TalkBack em uma tarefa completa.',
                },
                {
                  titulo: 'Teste com pessoas com deficiência',
                  texto: 'É a validação mais valiosa; ela encontra o que nenhuma ferramenta acha.',
                },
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
                '**Acessibilidade "no final".** Corrigir depois é caro e incompleto. Inclua desde a primeira tela e no critério de pronto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar só em ferramentas automáticas.** Elas encontram cerca de um terço dos problemas; não avaliam se o texto alternativo é útil nem se a ordem do foco é lógica.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Texto em imagem** (banners, botões): não amplia, não é lido, não se traduz.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Placeholder como rótulo** e **cores sem significado** (muitas cores decorativas).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Aviso legal e ético:** no Brasil, a LBI exige acessibilidade em sites de empresas e órgãos públicos, e a falta pode gerar processos e exclusão real de clientes. Não é detalhe opcional.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Empresas maduras mantêm uma **declaração de acessibilidade**, métricas de conformidade (WCAG AA) e processos para receber relatos de barreiras. Designers incluem verificações de contraste e estados de foco nos componentes do design system; desenvolvedores rodam testes automáticos (como o axe) no pipeline e fazem testes manuais por amostragem. Profissionais que dominam esses temas são muito procurados, pois a legislação e a consciência do mercado crescem a cada ano.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o contraste é calculado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A razão de contraste do WCAG compara a **luminância relativa** de duas cores, um valor de 0 a 1 que leva em conta que o olho humano é mais sensível ao verde que ao vermelho e ao azul. A fórmula é `(L1 + 0,05) / (L2 + 0,05)`, em que L1 é a luminância da cor mais clara. Por isso duas cores "parecem" diferentes (um amarelo e um azul médio) e ainda assim têm razão baixa: a **tonalidade** não conta, só o **brilho percebido**. Metodologias mais novas, como o APCA, buscam refinar isso considerando o tamanho e o peso da fonte, e podem entrar em versões futuras da norma.',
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
                ['Cor', 'nunca como única forma de informar'],
                ['Contraste AA', '4,5:1 texto normal; 3:1 texto grande e ícones'],
                ['POUR', 'perceptível, operável, compreensível, robusto'],
                ['Daltonismo', 'cerca de 1 em 12 homens'],
                ['LBI', 'exige acessibilidade em sites no Brasil'],
                ['Testes', 'automáticos + teclado + leitor de tela + pessoas'],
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
                  'O que significa o princípio "Perceptível"?',
                  'todos conseguem perceber a informação',
                ],
                [
                  'Como tornar acessível um erro indicado por vermelho?',
                  'acrescentar ícone e texto',
                ],
                ['Qual o contraste mínimo AA para texto normal?', '4,5 para 1'],
                [
                  'Por que a ferramenta automática não basta?',
                  'não avalia o sentido do texto alternativo nem a ordem do foco',
                ],
                [
                  'O que é design universal?',
                  'projetar para a maior diversidade possível, beneficiando todos',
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
                'Próxima aula: **Tipografia, layout e design systems**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
