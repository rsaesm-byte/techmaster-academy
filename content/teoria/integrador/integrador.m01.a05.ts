import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'integrador.m01.a05',
  resumo:
    'README, apresentação e portfólio: título, captura de tela, como rodar, decisões e aprendizados, próximos passos, licença, roteiro de apresentação, problema solução demonstração, ensaio, portfólio, links',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um bom projeto precisa ser entendido',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um projeto excelente que ninguém entende passa despercebido. O **README** é a porta de entrada: explica rapidamente **o que é**, **como rodar** e **o que você aprendeu**. A **apresentação** conta essa história em poucos minutos. Juntos, formam o núcleo do seu **portfólio**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte do README', 'Conteúdo'],
              linhas: [
                ['Título e frase', 'o que é e para quem'],
                ['Captura de tela ou GIF', 'mostra o projeto em segundos'],
                ['Como rodar', 'passos curtos e testados'],
                ['Decisões e aprendizados', 'o que escolheu e por quê'],
                ['Próximos passos e licença', 'o que falta e como pode ser usado'],
              ],
              legenda: 'Escreva pensando em alguém que **nunca viu** o projeto.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O README é a **vitrine** da loja; a apresentação é a **conversa** com o cliente que entrou. A vitrine chama atenção, e a conversa convence.',
            },
          ],
        },
        {
          titulo: 'A apresentação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Siga uma ordem simples: **problema → solução → demonstração → o que aprendeu → próximos passos**. Em 3 a 5 minutos, mostre quem tem o problema, como o projeto ajuda, o sistema funcionando e as decisões principais.',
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
          titulo: 'Modelo de README',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '# Controle de Estoque Simples\n\nAplicativo web para donos de pequenas lojas acompanharem o estoque\ne receberem aviso quando um produto estiver acabando.\n\n![Captura de tela](docs/tela.png)\n\n## Como rodar\n1. Clone o repositório.\n2. Instale as dependências.\n3. Inicie o projeto e abra o endereço indicado.\n\n## Decisões e aprendizados\n- Escolhi armazenar os dados no navegador para não exigir servidor.\n- Aprendi a escrever critérios de aceite e a transformá-los em testes.\n\n## Próximos passos\n- Exportar relatório em planilha.\n\n## Licença\nMIT. Todos os dados de exemplo são fictícios.',
              legenda:
                'Este modelo é **curto**, mas responde às perguntas que quem chega ao repositório faz.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Boa prática', 'Motivo'],
              linhas: [
                ['Testar os passos em pasta nova', 'garante que outra pessoa consegue rodar'],
                ['Mostrar imagem ou GIF', 'impacto imediato'],
                ['Explicar decisões', 'revela seu raciocínio'],
                ['Ser honesto sobre limites', 'gera confiança'],
                ['Indicar licença e créditos', 'uso claro e respeito aos autores'],
              ],
              legenda: 'Evite textos longos e **promessas** que o projeto não cumpre.',
            },
          ],
        },
        {
          titulo: 'O portfólio',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O portfólio reúne **poucos projetos bem explicados**, com links para o código e para a versão publicada. Para cada um, informe o **problema**, a **solução**, as **tecnologias**, o **resultado** e o que você **aprendeu**. Mantenha uma página de apresentação com seu objetivo profissional e formas de contato.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Escolha **três projetos** que mostrem habilidades diferentes. Qualidade e clareza valem mais do que quantidade.',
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
          titulo: 'Documentando e apresentando',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escreva a frase de apresentação',
                  texto: 'O que é e para quem, em uma linha.',
                },
                { titulo: 'Adicione uma captura de tela', texto: 'Ou um GIF curto de uso.' },
                { titulo: 'Liste os passos para rodar', texto: 'Testando em uma pasta nova.' },
                { titulo: 'Descreva duas decisões técnicas', texto: 'O que escolheu e por quê.' },
                { titulo: 'Ensaie em voz alta', texto: 'Cronometre e ajuste para 3 a 5 minutos.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Roteiro de 4 minutos (exemplo)\n0:00  Problema: donos de lojas perdem vendas por falta de produto.\n0:45  Solução: aplicativo simples com aviso de estoque baixo.\n1:15  Demonstração: cadastrar, dar baixa, ver o aviso.\n3:00  Decisões e aprendizados: escopo pequeno, testes dos critérios.\n3:40  Próximos passos e perguntas.',
              legenda:
                'Um roteiro com **tempos** evita estourar o prazo e esquecer pontos importantes.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva o **README** do seu projeto seguindo o modelo.',
                'Monte um **roteiro** de 4 minutos com tempos.',
                'Peça a alguém que **rode o projeto** seguindo apenas o README e anote as dúvidas.',
                'Escreva o **parágrafo do portfólio** sobre o projeto em cinco linhas.',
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
              texto: '**README vazio** ou só com o nome do projeto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Passos que não funcionam**: teste antes de publicar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Demonstração ao vivo sem ensaio**: prepare um plano B com capturas ou vídeo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Exagerar** funcionalidades que não existem.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Não inclua no README ou na apresentação **dados reais, nomes de empresas ou sistemas internos** de empregadores ou clientes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: contar uma boa história técnica',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Recrutadores e colegas avaliam **como você pensa**, além de o que você fez. Por isso as **decisões** e os **aprendizados** são a parte mais valiosa: quais alternativas considerou, por que escolheu uma, o que deu errado e como corrigiu. Essa narrativa mostra autonomia e maturidade. Também vale registrar **limites conhecidos** e **como o projeto evoluiria** com mais tempo. Ser honesto sobre o que falta é melhor do que esconder, e mostra que você entende o que é um produto de qualidade.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que tem no seu README?** O que é, como rodar, decisões, aprendizados e próximos passos.',
                '**Como apresenta um projeto?** Problema, solução, demonstração e aprendizados.',
                '**O que aprendeu?** Priorizar, testar critérios e documentar.',
                '**O que faria com mais tempo?** Os itens do backlog.',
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
                'Documentar e comunicar bem é uma competência central em qualquer função de TI. Em equipes, READMEs e manuais reduzem dependência de uma só pessoa; em reuniões, apresentações claras ajudam a obter apoio para ideias. Mantenha seu portfólio atualizado, revise os links periodicamente e inclua no currículo o endereço do seu perfil. Ao concluir este projeto, você terá uma evidência concreta de que sabe **planejar, construir, revisar e apresentar** uma solução.',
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
                ['README', 'o que é, como rodar, decisões, próximos passos'],
                ['Apresentação', 'problema, solução, demonstração, aprendizados'],
                ['Portfólio', 'poucos projetos bem explicados'],
                ['Ensaio', 'cronometrar e ter plano B'],
                ['Honestidade', 'mostrar limites e próximos passos'],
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
                ['Quanto dura a apresentação?', '3 a 5 minutos'],
                ['O que validar no README?', 'passos testados em pasta nova'],
                ['Posso citar sistemas do trabalho?', 'não'],
                ['O que mais interessa a quem avalia?', 'decisões e aprendizados'],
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
                'Você concluiu o **Projeto Integrador**: do problema escolhido ao README e à apresentação de portfólio.',
                'Publique o seu projeto, confira a lista de verificação e compartilhe o link no seu currículo.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
