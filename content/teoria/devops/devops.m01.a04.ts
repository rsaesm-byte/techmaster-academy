import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'devops.m01.a04',
  resumo:
    'Contêineres e infraestrutura como código: imagem, contêiner, registro, camadas, orquestrador, estado desejado, declarativo, imperativo, idempotência, drift, segredos, reprodutibilidade',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O "na minha máquina funciona"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um problema clássico: o sistema funciona no computador de quem programou e falha no servidor, porque a versão de uma biblioteca, uma configuração ou o sistema operacional são diferentes. **Contêineres** resolvem isso empacotando a aplicação **com tudo de que ela precisa**. O mesmo pacote roda igual no notebook, na homologação e na produção.',
            },
            {
              tipo: 'texto',
              texto:
                'Um contêiner executa uma aplicação de forma **isolada**. Ele nasce de uma **imagem**: um pacote **imutável** com o sistema, as bibliotecas e a configuração básica. A imagem é a "receita fechada"; o contêiner é a "refeição servida". A partir de uma imagem, criam-se quantos contêineres forem necessários.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A **marmita lacrada**: traz comida e talheres, pode ser aberta em qualquer mesa e o resultado é o mesmo. O contêiner leva o ambiente junto com o sistema.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'O que é', 'Analogia'],
              linhas: [
                ['Imagem', 'pacote imutável da aplicação e suas dependências', 'a marmita lacrada'],
                ['Contêiner', 'instância em execução de uma imagem', 'a refeição servida'],
                [
                  'Registro (registry)',
                  'repositório onde as imagens ficam guardadas',
                  'a despensa de marmitas',
                ],
                [
                  'Orquestrador',
                  'agenda, reinicia e distribui contêineres em vários servidores',
                  'o gerente da cozinha',
                ],
              ],
              legenda:
                'Imagem não muda: para atualizar, gera-se uma **nova imagem** com outra versão.',
            },
          ],
        },
        {
          titulo: 'Contêiner não é máquina virtual',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **máquina virtual** simula um computador inteiro, com sistema operacional próprio, e por isso é pesada. Um contêiner **compartilha o núcleo** do sistema do servidor e isola apenas o processo, ficando **muito mais leve** e rápido de iniciar.',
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
          titulo: 'Infraestrutura como código (IaC)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Configurar servidores e redes com cliques manuais é lento e gera diferenças difíceis de rastrear. Na **infraestrutura como código**, a infraestrutura é descrita em **arquivos versionados**. Você declara o **estado desejado** ("quero 3 servidores e 1 balanceador") e uma ferramenta compara com o estado atual e executa o necessário.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Modelo', 'Como descreve', 'Exemplo conceitual'],
              linhas: [
                ['Declarativo', 'o resultado desejado', '"devem existir 3 réplicas"'],
                ['Imperativo', 'a sequência de passos', '"crie servidor, depois crie outro..."'],
              ],
              legenda:
                'O modelo declarativo costuma ser mais seguro porque a ferramenta decide os passos.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Uma operação **idempotente** pode ser repetida sem mudar o resultado. Aplicar o mesmo estado desejado duas vezes **não deve criar servidores duplicados**.',
            },
          ],
        },
        {
          titulo: 'Planejar antes de aplicar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const atual = ["web-1", "web-2"];\nconst desejado = ["web-2", "web-3"];\nconst criar = desejado.filter((s) => !atual.includes(s));\nconst remover = atual.filter((s) => !desejado.includes(s));\nconsole.log("Criar: " + criar.join(", "));\nconsole.log("Remover: " + remover.join(", "));\nconsole.log(criar.length + remover.length === 0 ? "Nada a fazer (idempotente)" : "Mudancas a aplicar");',
              legenda:
                'Comparar atual e desejado gera o **plano**: o que criar e o que remover. Se não há diferença, nada acontece.',
            },
          ],
        },
        {
          titulo: 'Camadas e versões',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Imagens são montadas em **camadas** reaproveitáveis: uma base, as dependências e, por cima, a aplicação. Camadas iguais são compartilhadas, economizando espaço e tempo de download. Toda imagem deve ter uma **etiqueta de versão** clara; usar sempre "a mais recente" torna impossível saber exatamente o que está rodando.',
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
          titulo: 'Pensando em estado desejado',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Descreva', texto: 'Escreva como a infraestrutura deve ficar.' },
                { titulo: 'Versione', texto: 'Guarde a descrição no repositório, como o código.' },
                { titulo: 'Gere o plano', texto: 'Compare o estado atual com o desejado.' },
                {
                  titulo: 'Revise',
                  texto: 'Trate o plano como um pull request: outra pessoa confere.',
                },
                {
                  titulo: 'Aplique e confirme',
                  texto: 'Depois de aplicar, nada mais deve divergir.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Imagem: portal-web, versão 2.4 (FICTÍCIO)\n  base: sistema-minimo\n  copiar: aplicação compilada\n  expor: porta 8080\n  iniciar: servidor da aplicação\n\nInfraestrutura desejada:\n  3 réplicas de portal-web versão 2.4\n  1 balanceador apontando para as réplicas',
              legenda:
                'A sintaxe real varia entre ferramentas, mas a ideia é a mesma: **base pequena**, **só o necessário** e **versão identificada**.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Explique a diferença entre **imagem** e **contêiner** com uma analogia sua.',
                'Escreva o **estado desejado** de um site com duas réplicas e um balanceador.',
                'Diga o que acontece se você aplicar **duas vezes** o mesmo estado desejado em uma ferramenta idempotente.',
                'Liste **três riscos** de usar a etiqueta "mais recente" em uma imagem.',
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
                '**Guardar senhas e chaves dentro da imagem**: quem acessar a imagem acessa os segredos. Use um cofre ou a configuração do ambiente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ajustar o servidor à mão em produção**: cria *drift*, ou seja, diferença entre o ambiente real e o código.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Imagens enormes e cheias de ferramentas desnecessárias**: mais lentas e com mais superfície de ataque.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar em imagens de origem desconhecida**: podem trazer programas maliciosos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Contêineres são **descartáveis**: dados importantes não devem ficar dentro deles, e sim em armazenamento externo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o isolamento dos contêineres',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O isolamento vem de recursos do sistema operacional que separam o que cada processo enxerga (processos, rede, arquivos) e limitam o quanto ele pode consumir (processador e memória). Como o núcleo é compartilhado, uma falha de segurança no núcleo pode afetar todos os contêineres do servidor. Por isso se recomenda usar **imagens confiáveis**, **atualizadas** e executar os processos **sem privilégios desnecessários**.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Imagem x contêiner?** A imagem é o pacote imutável; o contêiner é uma instância em execução.',
                '**O que é IaC?** Descrever a infraestrutura em arquivos versionados.',
                '**O que é idempotência?** Repetir a operação sem mudar o resultado depois da primeira vez.',
                '**O que é drift?** Quando o ambiente real diverge do que está descrito no código.',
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
                'Mesmo quem trabalha com suporte e infraestrutura tradicional encontra contêineres em aplicações corporativas modernas. Entender que o **ambiente é descartável e recriável** muda a forma de resolver problemas: em vez de consertar um servidor específico, muitas vezes se **recria** o contêiner a partir da imagem correta. A IaC também traz **auditoria**: cada mudança de infraestrutura fica registrada, com autor e motivo, o que ajuda em revisões de segurança e conformidade.',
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
                ['Imagem', 'pacote imutável da aplicação'],
                ['Contêiner', 'instância em execução de uma imagem'],
                ['IaC', 'infraestrutura descrita em arquivos versionados'],
                ['Idempotência', 'repetir sem mudar o resultado'],
                ['Drift', 'ambiente diferente do código'],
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
                ['Contêiner é máquina virtual?', 'não, compartilha o núcleo e é mais leve'],
                ['Onde ficam os segredos?', 'em cofre ou configuração, nunca na imagem'],
                ['Declarativo x imperativo?', 'resultado desejado x passos'],
                ['Por que versionar a IaC?', 'revisão, histórico e reprodutibilidade'],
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
                'Próxima aula: **Monitoramento, observabilidade e DevSecOps**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
