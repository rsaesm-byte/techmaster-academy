import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sociedade.m01.a05',
  resumo:
    'Acessibilidade e futuro do trabalho: WCAG, perceptível, operável, compreensível, robusto, texto alternativo, contraste, teclado, leitor de tela, eMAG, diversidade, automação, reskilling, upskilling, trabalho remoto',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tecnologia que serve a todos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Acessibilidade digital** é projetar sistemas que **todas as pessoas** consigam perceber, entender e usar, inclusive as que têm deficiência visual, auditiva, motora ou cognitiva, além de pessoas idosas ou em situações temporárias (um braço engessado, um ambiente barulhento, a tela sob o sol). Acessibilidade não é um recurso extra: é **qualidade do produto** e, em muitos casos, **obrigação legal**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A **rampa** ajuda cadeirantes, mas também pais com carrinho de bebê e pessoas com malas. Legendas ajudam quem tem deficiência auditiva e quem está em um ambiente barulhento. O que ajuda alguns costuma ajudar todos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Princípio (WCAG)', 'Significa', 'Exemplo'],
              linhas: [
                [
                  'Perceptível',
                  'a informação pode ser percebida por mais de um sentido',
                  'texto alternativo em imagens, legendas em vídeos',
                ],
                ['Operável', 'dá para usar por diferentes meios', 'navegação completa por teclado'],
                [
                  'Compreensível',
                  'texto e comportamento claros',
                  'mensagens de erro que explicam como corrigir',
                ],
                [
                  'Robusto',
                  'funciona com tecnologias assistivas',
                  'código semântico compatível com leitores de tela',
                ],
              ],
              legenda:
                'As diretrizes **WCAG** são referência internacional; no governo brasileiro há também o modelo **eMAG**.',
            },
          ],
        },
        {
          titulo: 'Diversidade nas equipes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Equipes **diversas** (gênero, raça, idade, origem, deficiência, formação) trazem experiências diferentes e percebem barreiras que um grupo homogêneo não veria. Isso melhora a **qualidade dos produtos**, reduz **vieses** e amplia o mercado atendido. Ambientes inclusivos também ajudam a **reter talentos** e a tomar decisões melhores.',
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
          titulo: 'Boas práticas de acessibilidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê', 'Como'],
              linhas: [
                [
                  'Texto alternativo',
                  'leitores de tela descrevem a imagem',
                  'descrever a função ou o conteúdo da imagem',
                ],
                [
                  'Contraste',
                  'pessoas com baixa visão leem melhor',
                  'texto escuro em fundo claro, com contraste suficiente',
                ],
                ['Teclado', 'quem não usa mouse precisa navegar', 'ordem lógica e foco visível'],
                [
                  'Rótulos em campos',
                  'leitores de tela informam o que preencher',
                  'associar cada campo a um rótulo',
                ],
                [
                  'Legendas e transcrição',
                  'acesso ao áudio e ao vídeo',
                  'legendar e oferecer texto',
                ],
              ],
              legenda:
                'HTML **semântico** (títulos, listas, botões verdadeiros) resolve grande parte dos problemas.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const itens = [\n  { nome: "Texto alternativo em imagens", ok: true },\n  { nome: "Uso com teclado", ok: true },\n  { nome: "Contraste suficiente", ok: false },\n  { nome: "Legendas em videos", ok: false },\n];\nconst atendidos = itens.filter((i) => i.ok).length;\nconsole.log(atendidos + " de " + itens.length + " itens atendidos");\nconst faltam = itens.filter((i) => !i.ok).map((i) => i.nome);\nconsole.log("Faltam: " + faltam.join(", "));',
              legenda: 'Um checklist simples já permite **priorizar** as correções.',
            },
          ],
        },
        {
          titulo: 'O futuro do trabalho',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **automação** e a **inteligência artificial** mudam o trabalho: tarefas repetitivas tendem a ser automatizadas, enquanto cresce a demanda por **análise**, **comunicação**, **criatividade**, **ética** e **colaboração**. Em vez de pensar em "perder o emprego", é mais útil pensar em **como as tarefas mudam** e quais habilidades desenvolver. Dois termos importantes: **reskilling** (aprender habilidades novas para mudar de função) e **upskilling** (aprimorar habilidades atuais).',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Aprender **a aprender** é a habilidade mais duradoura: tecnologias mudam, mas quem sabe estudar, praticar e pedir feedback se adapta.',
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
          titulo: 'Testes simples de acessibilidade',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Use só o teclado',
                  texto: 'Consegue chegar em tudo e ver onde está o foco?',
                },
                {
                  titulo: 'Aumente o zoom',
                  texto: 'A página continua legível com 200% de ampliação?',
                },
                { titulo: 'Verifique o contraste', texto: 'O texto é legível sobre o fundo?' },
                {
                  titulo: 'Experimente um leitor de tela',
                  texto: 'Os campos e botões são descritos corretamente?',
                },
                {
                  titulo: 'Peça a pessoas reais',
                  texto: 'Quem usa tecnologias assistivas encontra problemas que você não vê.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Página: formulário de inscrição (FICTÍCIO)\nTeclado: ok\nTexto alternativo: falta em 2 imagens\nContraste: botão cinza claro abaixo do mínimo\nLeitor de tela: campos sem rótulo\nPrioridade: rótulos dos campos, depois contraste, depois imagens',
              legenda:
                'A prioridade vem do **impacto**: sem rótulo, a pessoa nem consegue preencher o formulário.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Avalie uma página que você usa com o **checklist** acima e diga o nível de acessibilidade.',
                'Escreva **textos alternativos** para três imagens de um site de viagens.',
                'Liste **três habilidades** que devem crescer em importância com a automação.',
                'Monte um **plano de estudos** de seis meses para o seu próprio upskilling.',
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
                '**Deixar a acessibilidade para o final**: corrigir depois custa mais caro do que projetar certo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar apenas a cor** para transmitir informação (como erro em vermelho sem texto).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Botões que são imagens sem descrição**: leitores de tela não sabem o que fazem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tratar diversidade como cota simbólica**, sem inclusão real nas decisões.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Ferramentas automáticas de verificação encontram só **parte** dos problemas. Testes manuais e com pessoas reais continuam essenciais.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a lei e a responsabilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No Brasil, a **Lei Brasileira de Inclusão da Pessoa com Deficiência** (Lei 13.146/2015) garante direitos e prevê a acessibilidade também em **sites e aplicativos** de empresas e órgãos públicos. Isso significa que a acessibilidade pode ser **exigida** em contratos e até cobrada judicialmente. Do ponto de vista técnico, o caminho mais eficiente é incluir **requisitos de acessibilidade** desde o início, revisá-los no **pipeline** de entrega e treinar as equipes para reconhecer barreiras.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é acessibilidade digital?** Permitir que pessoas com diferentes capacidades usem os sistemas.',
                '**Cite os princípios do WCAG.** Perceptível, operável, compreensível e robusto.',
                '**Reskilling x upskilling?** Aprender habilidades novas x aprimorar as atuais.',
                '**Por que diversidade importa?** Traz perspectivas, reduz vieses e melhora os produtos.',
              ],
            },
          ],
        },
        {
          titulo: 'Na prática profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em qualquer função de TI, a acessibilidade aparece no dia a dia: em uma intranet que precisa ser usada por todos os colaboradores, em um formulário interno, em um treinamento em vídeo. Profissionais de suporte ajudam pessoas com necessidades específicas a configurar **recursos do sistema operacional**, como ampliação, leitor de tela e contraste alto. Quem domina esse assunto se destaca, porque une técnica e **sensibilidade social**, duas qualidades cada vez mais valorizadas.',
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
                ['Acessibilidade', 'sistemas que todas as pessoas conseguem usar'],
                ['WCAG', 'perceptível, operável, compreensível e robusto'],
                ['Texto alternativo', 'descrição de imagem para leitor de tela'],
                ['Reskilling', 'aprender habilidades novas'],
                ['Upskilling', 'aprimorar habilidades atuais'],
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
                ['O que pode ser feito só com o teclado?', 'testar se tudo é operável'],
                ['Cor sozinha basta para indicar erro?', 'não, inclua texto'],
                ['Ferramentas automáticas bastam?', 'não, faça testes manuais'],
                ['Por que equipes diversas?', 'enxergam mais barreiras e reduzem vieses'],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a disciplina **Sociedade e Sustentabilidade** e fechou o **3º semestre** da graduação.',
                'Pratique avaliando a **acessibilidade** de um site e propondo melhorias, e fazendo o **inventário de dados** de um aplicativo.',
                'Relembre os conceitos com as **cartas de revisão** e refaça os desafios de código.',
                'Próximo passo: o **4º semestre**, quando você enviar as matérias.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
