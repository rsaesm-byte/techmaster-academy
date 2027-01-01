import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'devops.m01.a02',
  resumo:
    'Integração contínua: pipeline, build, testes automatizados, gatilho, artefato, falhar cedo, build verde, trunk-based development, cache, portões de qualidade, pipeline como código',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Juntar cedo e verificar sempre',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Integração contínua (CI)** é a prática de **juntar o código de todas as pessoas várias vezes ao dia** em um ramo comum e verificar, de forma **automática**, se tudo continua funcionando. Sem CI, cada pessoa trabalha isolada por dias e, quando todos tentam juntar o código, surgem **conflitos enormes** e defeitos difíceis de localizar. Com CI, os problemas aparecem **minutos depois** da mudança, quando ainda é fácil corrigir.',
            },
            {
              tipo: 'texto',
              texto:
                'A verificação é feita por um **pipeline**: uma sequência de etapas que roda a cada envio de código. Cada etapa só começa se a anterior passou. Se alguma **falha**, o pipeline **para** e avisa quem enviou a mudança.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **linha de montagem com inspeção**: se a peça sai errada no primeiro posto, a esteira para ali, em vez de o defeito aparecer só no produto final.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'O que faz', 'Se falhar'],
              linhas: [
                ['Obter o código', 'baixa a versão enviada', 'avisar e parar'],
                ['Construir (build)', 'compila ou empacota o sistema', 'avisar e parar'],
                ['Testes unitários', 'verificam as menores partes', 'avisar e parar'],
                [
                  'Análise de qualidade',
                  'procura problemas no código e nas dependências',
                  'avisar ou bloquear',
                ],
                [
                  'Gerar artefato',
                  'cria o pacote que poderá ser implantado',
                  'só ocorre se tudo passou',
                ],
              ],
              legenda: 'A ordem importa: o que é **rápido e barato** vem primeiro.',
            },
          ],
        },
        {
          titulo: 'Quem se beneficia',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Quem programa:** descobre erros em minutos, não em semanas.',
                '**Quem revisa:** recebe mudanças que já passaram pelos testes.',
                '**Quem opera:** recebe pacotes confiáveis e reproduzíveis.',
                '**O negócio:** entrega valor com menos surpresas.',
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
          titulo: 'Vocabulário de pipelines',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado', 'Exemplo'],
              linhas: [
                [
                  'Gatilho',
                  'evento que inicia o pipeline',
                  'envio de código, abertura de pull request',
                ],
                ['Agente (executor)', 'máquina que roda as etapas', 'servidor de build temporário'],
                ['Artefato', 'resultado versionado do build', 'pacote da aplicação'],
                ['Cache', 'reaproveitamento de dependências', 'evitar baixar tudo de novo'],
                ['Paralelismo', 'etapas independentes ao mesmo tempo', 'testes em grupos'],
                ['Portão de qualidade', 'regra mínima para avançar', 'cobertura mínima de testes'],
                ['Build verde', 'todas as etapas passaram', 'pode seguir para a entrega'],
              ],
              legenda: 'Conhecer o vocabulário facilita ler a documentação de qualquer ferramenta.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Um **build quebrado** é prioridade da equipe: nada novo deve ser integrado até que ele volte a ficar verde.',
            },
          ],
        },
        {
          titulo: 'Pipeline como código',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O pipeline é descrito em um **arquivo no próprio repositório**. Assim ele é **versionado**, **revisado** por pull request e **reproduzível**: qualquer pessoa vê o que acontece e por quê. Mudar o processo passa a ser tão rastreável quanto mudar o código.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const etapas = [\n  { nome: "obter codigo", ok: true },\n  { nome: "construir", ok: true },\n  { nome: "testes unitarios", ok: false },\n  { nome: "gerar pacote", ok: true },\n];\nlet falhou = null;\nfor (const e of etapas) {\n  if (!e.ok) { falhou = e.nome; break; }\n  console.log("OK: " + e.nome);\n}\nconsole.log(falhou ? "PAROU em: " + falhou : "Pipeline verde");',
              legenda:
                'O laço **para na primeira falha**, como um pipeline real: as etapas seguintes nem começam.',
            },
          ],
        },
        {
          titulo: 'Ramificação e integração frequente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na estratégia **trunk-based development**, todos integram no ramo principal (o "tronco") em mudanças pequenas, vivendo poucas horas ou dias em ramos curtos. Em contraste, ramos de longa duração acumulam diferenças e tornam a integração dolorosa. CI funciona melhor quando as mudanças são **pequenas e frequentes**.',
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
          titulo: 'Montando o primeiro pipeline',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o gatilho',
                  texto: 'Por exemplo, a cada envio de código ao repositório.',
                },
                {
                  titulo: 'Adicione o build',
                  texto: 'Confirme que o sistema é construído do zero.',
                },
                {
                  titulo: 'Adicione testes rápidos',
                  texto: 'Unitários primeiro, pois dão resposta em segundos.',
                },
                {
                  titulo: 'Adicione análise',
                  texto: 'Qualidade do código e verificação de dependências.',
                },
                {
                  titulo: 'Gere o artefato',
                  texto: 'Somente se todas as etapas anteriores passaram.',
                },
                {
                  titulo: 'Configure o aviso',
                  texto: 'Quem enviou a mudança precisa saber rápido se falhou.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Pipeline: loja-virtual (FICTÍCIO)\nGatilho: a cada envio de código\n1. obter-codigo\n2. construir\n3. testes-unitarios  (se falhar: parar e avisar)\n4. analise-de-qualidade\n5. gerar-pacote  (somente se 1 a 4 passaram)',
              legenda:
                'Cada item é uma etapa; a falha em qualquer uma interrompe o que vem depois.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Descreva um pipeline para um site simples com **quatro etapas** e diga o que acontece se os testes falharem.',
                'Liste **três vantagens** de rodar testes automaticamente a cada envio.',
                'Explique por que o pipeline deve ser **versionado** junto do código.',
                'Reorganize as etapas de um pipeline para que o **feedback mais rápido** venha primeiro.',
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
                '**Ignorar o build quebrado** e continuar enviando código: a quebra se acumula e ninguém sabe a causa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Pipeline lento demais**: se demora uma hora, as pessoas deixam de esperar o resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testes instáveis** (às vezes passam, às vezes não): levam a ignorar falhas reais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Segredos no arquivo do pipeline**: senhas e chaves devem ficar em um cofre, nunca no repositório.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Um pipeline verde **não garante** ausência de defeitos; garante que as verificações existentes passaram. Invista na qualidade dos testes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que falhar cedo compensa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O custo de corrigir um defeito cresce com o tempo: uma falha descoberta **minutos depois** do envio envolve uma ou duas alterações e uma pessoa que ainda lembra do que fez. A mesma falha descoberta **semanas depois** está misturada com muitas mudanças, e a investigação consome horas. Por isso o pipeline ordena as etapas da mais rápida e barata à mais lenta e cara, e interrompe tudo na primeira falha, entregando um aviso claro sobre **qual etapa falhou**.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é CI?** Integrar código com frequência e verificá-lo automaticamente com build e testes.',
                '**O que é um pipeline?** Sequência automática de etapas disparada por eventos do repositório.',
                '**O que é um artefato?** O pacote versionado gerado pelo build.',
                '**Por que pipeline como código?** Para versionar, revisar e reproduzir o processo.',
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
                'Ferramentas como **Azure DevOps Pipelines**, **GitHub Actions** e **Jenkins** implementam a mesma ideia com sintaxes diferentes. Quem aprende o conceito troca de ferramenta com facilidade. Em vagas de teste e qualidade, é comum ser esperado que o profissional saiba **onde os testes automatizados se encaixam** no pipeline, como ler o resultado de uma execução e como investigar uma falha usando os logs da etapa. Saber dizer "o build falhou na etapa de testes unitários, no teste tal" já economiza muito tempo da equipe.',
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
                ['CI', 'integrar código várias vezes ao dia e verificar automaticamente'],
                ['Pipeline', 'sequência de etapas que para na primeira falha'],
                ['Artefato', 'pacote versionado produzido pelo build'],
                ['Build verde', 'todas as etapas passaram'],
                ['Pipeline como código', 'processo versionado junto do sistema'],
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
                ['Por que testes rápidos primeiro?', 'feedback mais cedo e mais barato'],
                ['O que fazer com build quebrado?', 'corrigir antes de integrar algo novo'],
                ['Onde guardar senhas do pipeline?', 'em um cofre de segredos'],
                ['Trunk-based development?', 'integrar em mudanças curtas no ramo principal'],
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
                'Próxima aula: **Entrega contínua e estratégias de implantação**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
