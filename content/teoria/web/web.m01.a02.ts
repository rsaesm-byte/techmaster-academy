import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m01.a02',
  resumo:
    'CSS básico: como ligar estilos ao HTML, seletores simples, cores, tipografia, o modelo de caixa (margin, border, padding) e a cascata com herança e especificidade em linhas gerais.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Separando conteúdo e aparência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **CSS** (*Cascading Style Sheets*) descreve **como** o HTML deve ser apresentado: cores, fontes, espaçamentos, tamanhos, posição. Separar as duas coisas traz uma vantagem enorme: você muda **um arquivo** e o visual do site inteiro muda, sem tocar no conteúdo. Uma regra CSS tem sempre a mesma forma: um **seletor** (quem recebe o estilo) e um **bloco de declarações** (propriedade e valor).',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte: 'h1 {\n  color: #1d4ed8;\n  font-size: 2rem;\n}',
              legenda:
                'Seletor `h1`; propriedades `color` e `font-size`; valores depois dos dois-pontos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A palavra **cascata** é a chave: várias regras podem mirar o mesmo elemento, e o CSS tem critérios claros para decidir qual vence. Entender isso evita 90% dos "por que meu estilo não pega?".',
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
          titulo: 'Três formas de aplicar CSS',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Forma', 'Como', 'Quando usar'],
              linhas: [
                [
                  'Arquivo externo',
                  '`<link rel="stylesheet" href="estilo.css">`',
                  'quase sempre: reaproveita e usa cache',
                ],
                ['Bloco `<style>`', 'dentro do `<head>`', 'páginas únicas, testes rápidos'],
                [
                  'Atributo `style`',
                  '`<p style="color:red">`',
                  'evitar: mistura conteúdo e estilo e é difícil de sobrescrever',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Seletores essenciais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Seletor', 'Exemplo', 'Alvo'],
              linhas: [
                ['Tipo', '`p`', 'todos os parágrafos'],
                ['Classe', '`.destaque`', 'elementos com `class="destaque"`'],
                ['Id', '`#topo`', 'o único elemento com esse id'],
                ['Descendente', '`nav a`', 'links dentro de `nav`'],
                ['Grupo', '`h1, h2`', 'os dois tipos'],
                ['Universal', '`*`', 'tudo'],
              ],
              legenda: 'Classes são a ferramenta do dia a dia: reutilizáveis e com força média.',
            },
          ],
        },
        {
          titulo: 'O modelo de caixa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Todo elemento é uma **caixa retangular** com quatro camadas, de dentro para fora: **conteúdo**, **padding** (espaço interno), **border** (borda) e **margin** (espaço externo). O padding fica **dentro** do fundo colorido; a margin fica **fora**, afastando vizinhos.',
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.cartao {\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n  margin: 1rem 0;\n  border-radius: 0.5rem;\n  background: #fff;\n}',
              legenda: 'Padding 16px por dentro, borda fina, 16px de margem acima e abaixo.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Adicione `* { box-sizing: border-box; }` no início de todo projeto. Assim `width` passa a incluir padding e borda, e as contas de layout ficam previsíveis.',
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
          titulo: 'Cor, texto e unidades',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Exemplo', 'Observação'],
              linhas: [
                ['`color`', '`#0f172a`, `rgb(15 23 42)`, `hsl(222 47% 11%)`', 'cor do texto'],
                ['`background`', '`#f1f5f9`', 'fundo'],
                ['`font-family`', '`system-ui, sans-serif`', 'lista de fontes, com alternativa'],
                ['`font-size`', '`1rem`', 'prefira `rem` a `px` para respeitar o usuário'],
                ['`line-height`', '`1.6`', 'espaçamento entre linhas: legibilidade'],
                ['`text-align`', '`center`', 'alinhamento'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '`rem` é relativo ao tamanho de letra raiz. Quem aumenta a fonte do navegador (ou usa os botões A+ e A− de um app) vê o site crescer junto. Em `px` nada muda.',
            },
          ],
        },
        {
          titulo: 'Herança e cascata',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Resumo'],
              linhas: [
                ['Herança', 'certas propriedades (cor, fonte) passam do pai para os filhos'],
                [
                  'Cascata',
                  'vence a regra de maior **origem/importância**, depois **especificidade**, depois a **última** escrita',
                ],
                [
                  'Especificidade',
                  'id > classe > tipo; `!important` pesa mais, e é a última opção',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                'p { color: gray; }\n.aviso { color: orange; }\n#principal .aviso { color: red; }',
              legenda:
                'Para um `<p class="aviso">` dentro de `#principal`, a cor final é vermelha: o seletor mais específico vence.',
            },
          ],
        },
        {
          titulo: 'Fluxo de trabalho com as ferramentas do navegador',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Abra o F12', texto: 'Botão direito no elemento, "Inspecionar".' },
                {
                  titulo: 'Veja as regras aplicadas',
                  texto: 'O painel Estilos mostra quais regras venceram e quais foram riscadas.',
                },
                { titulo: 'Teste ao vivo', texto: 'Edite valores e veja o resultado na hora.' },
                { titulo: 'Copie para o arquivo', texto: 'Leve a versão final para o seu CSS.' },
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
                '**Esquecer o ponto e vírgula** entre declarações: a seguinte é ignorada em silêncio.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `!important` para resolver tudo.** Cria uma guerra de pesos que ninguém ganha. Corrija a especificidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Medidas em `px` para tudo**, inclusive fontes: quebra a acessibilidade e o responsivo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Margens que "colapsam".** Margens verticais de elementos vizinhos se fundem (a maior vence), o que surpreende quem soma os valores.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Contraste baixo.** Cinza claro sobre branco fica bonito no monitor do designer e ilegível ao sol no celular. Meça o contraste (mínimo 4,5:1 para texto comum).',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Times de front-end raramente escrevem CSS do zero a cada tela: eles mantêm um **sistema de estilos** com cores, espaçamentos e componentes reutilizáveis. Saber o básico da cascata e do modelo de caixa é o que permite ler esse sistema, depurar um estilo que "não pega" em poucos minutos e propor mudanças sem quebrar o resto do site. Uma boa prática de equipe é revisar o CSS como se revisa código: nomes claros, nada de repetição desnecessária e comentários só onde a intenção não é óbvia. Quem domina essa base aprende frameworks como Tailwind ou Bootstrap muito mais rápido, porque reconhece o que eles estão automatizando por baixo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o navegador decide',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para cada elemento, o navegador reúne **todas** as declarações que se aplicam, ordena por importância, especificidade e ordem, e escolhe **uma** por propriedade. O resultado é o **valor calculado**. Propriedades herdáveis, sem regra própria, pegam o valor do pai; as demais usam o valor inicial. Esse mecanismo explica por que mudar a fonte do `body` muda quase tudo, mas mudar o `border` do `body` não muda a borda dos filhos.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira classes a ids e a seletores muito longos.',
                'Organize o CSS do geral (reset, tipografia) para o específico (componentes).',
                'Use `rem` para fontes e `box-sizing: border-box` desde o começo.',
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
                ['Regra CSS', 'seletor + declarações'],
                ['Onde pôr', 'arquivo externo com `link`'],
                ['Caixa', 'content, padding, border, margin'],
                ['`border-box`', 'width inclui padding e borda'],
                ['Cascata', 'importância, especificidade, ordem'],
                ['Unidade de fonte', '`rem`'],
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
                ['Qual a diferença entre padding e margin?', 'padding é interno; margin é externo'],
                ['Quem vence: `.a` ou `#b`?', 'o id, por ser mais específico'],
                ['Por que evitar `!important`?', 'cria conflitos de peso difíceis de resolver'],
                ['Que unidade respeita a fonte escolhida pelo usuário?', '`rem`'],
                ['Qual ferramenta mostra quais regras venceram?', 'o inspetor do navegador (F12)'],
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
                'Próxima aula: **Layout com Flexbox e design responsivo**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
