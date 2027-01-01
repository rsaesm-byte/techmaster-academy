import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m02.a05',
  resumo:
    'Memória, projetos e instruções personalizadas: instruções globais, projetos com contexto por assunto, memória de fatos, tokens, contexto, instruções contraditórias, privacidade, controles de memória, modelo de instruções, revisão periódica, contas corporativas, retenção.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Contexto que acompanha você',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Repetir quem você é e como gosta das respostas **em toda conversa** cansa. Os assistentes oferecem três formas de **contexto persistente**: **instruções personalizadas** (regras que valem para tudo), **projetos** (pastas com instruções e arquivos para um assunto) e **memória** (fatos guardados entre conversas). Bem configurados, **economizam tempo e melhoram a qualidade**; mal configurados, **confundem o modelo** e **expõem dados**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em **um novo colega de equipe**. As **instruções** são o **manual de boas-vindas** (como trabalhamos), o **projeto** é a **pasta do cliente** (tudo daquele assunto) e a **memória** é o **caderninho** em que ele anota **o que aprendeu sobre você**. O caderninho, claro, você **precisa revisar**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Vale para', 'Exemplo'],
              linhas: [
                ['Instruções personalizadas', 'todas as conversas', 'idioma, tom, formato padrão'],
                [
                  'Projeto',
                  'um assunto ou cliente',
                  'regras do projeto + documentos de referência',
                ],
                [
                  'Memória',
                  'fatos e preferências duradouras',
                  '"trabalho com suporte de TI; prefiro respostas diretas"',
                ],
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
          titulo: 'Como funcionam por baixo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Instruções e conteúdo de projeto **entram no contexto** de cada conversa e **consomem tokens**. **Instruções longas ou contraditórias** reduzem a obediência. A **memória** pode ser **resumida automaticamente** e **influenciar respostas** sem que você perceba. Em contas corporativas, existem **controles administrativos** sobre **retenção** e **uso para treinamento**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Modelo de instruções personalizadas (FICTÍCIO; adapte):\n1. Quem sou eu: analista de suporte de TI júnior, estudante de Sistemas de Informação.\n2. Idioma e tom: português do Brasil, direto e cordial.\n3. Formato padrão: passos numerados; no máximo 8 linhas, salvo pedido em contrário.\n4. O que evitar: jargão sem explicação; exemplos com dados reais da empresa.\n5. Quando não souber: dizer que não sabe e sugerir como verificar.',
              legenda: '**Curtas, claras e sem contradições** funcionam melhor que textos enormes.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Boa prática', 'Por quê'],
              linhas: [
                ['Seja breve e específico', 'menos tokens, mais obediência'],
                ['Evite regras conflitantes', 'o modelo "escolhe" sem você saber'],
                ['Separe por projetos', 'contexto limpo por assunto'],
                ['Revise a memória', 'corrige fatos errados ou velhos'],
                ['Teste com perguntas-padrão', 'garante que as regras funcionam'],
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
          titulo: 'Roteiro: montar seu contexto persistente',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste suas preferências estáveis',
                  texto: 'Idioma, tom, formato, nível de detalhe.',
                },
                { titulo: 'Escreva instruções curtas', texto: 'Cinco a dez linhas, sem segredos.' },
                { titulo: 'Crie projetos por assunto', texto: 'Um por cliente, curso ou sistema.' },
                { titulo: 'Anexe só o necessário', texto: 'Documentos de referência, não tudo.' },
                {
                  titulo: 'Revise a memória',
                  texto: 'Apague o que estiver errado, velho ou sensível.',
                },
                { titulo: 'Teste', texto: 'Faça 3 perguntas-padrão e veja a resposta.' },
                { titulo: 'Ajuste', texto: 'Corte o que não ajudou.' },
                { titulo: 'Reavalie a cada trimestre', texto: 'Suas necessidades mudam.' },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de projeto',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Conteúdo (fictício)'],
              linhas: [
                ['Nome', 'Estudo: Redes Corporativas'],
                [
                  'Instruções',
                  '"Explique como tutor: uma pergunta por vez, corrija minhas respostas, use exemplos com dados fictícios."',
                ],
                ['Arquivos', 'resumo da matéria, lista de comandos (sem dados reais)'],
                ['Memória', 'nível: iniciante/intermediário; objetivo: prova em março'],
                ['Revisão', 'mensal'],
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
                'Times usam **projetos compartilhados** e **instruções padrão** para garantir **consistência** (tom, formato, regras de privacidade). Isso exige **governança**: quem edita, **o que pode conter** e **como é revisado**.',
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
                '**Guardar segredos** (senhas, dados de clientes) em instruções, projetos ou memória.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Instruções gigantes e contraditórias.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer a memória ativa** e estranhar respostas "personalizadas demais".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar assuntos** no mesmo projeto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar na memória** como fonte de verdade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Compartilhar projeto** com arquivos sensíveis.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Memória é contexto, não verdade.** Ela pode estar **desatualizada ou errada**. Quando algo importa, **forneça o dado na conversa** e **confirme** em fonte confiável. Use **conversa temporária/sem memória**, quando existir, para **temas sensíveis**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um profissional estranhou que o assistente **sempre sugeria soluções para Windows**. Ao **revisar a memória**, viu um registro antigo: "usa Windows". Como agora trabalhava com **Linux**, **atualizou** o registro e criou **dois projetos**: um para cada ambiente. As respostas voltaram a **fazer sentido**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: prompts de sistema, contexto e compressão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A aplicação monta o **prompt final** com: **instruções do sistema** (do produto), **suas instruções**, **memórias relevantes**, **arquivos do projeto** (inteiros ou **recuperados por RAG**) e **histórico**. Cada item **compete** pelo espaço da **janela de contexto**; quando excede, a aplicação **resume** ou **corta** partes antigas. **Memórias** podem ser **geradas** por um modelo que **resume conversas** e **decide o que guardar**, o que explica **erros e exageros**. A **hierarquia de instruções** geralmente prioriza: **sistema > projeto/usuário > conversa**, mas **conflitos** geram comportamento imprevisível. Em empresas, **administradores** podem **desativar memória**, definir **retenção**, **auditar** e **restringir compartilhamento**. **Privacidade**: saiba **onde os dados ficam**, **por quanto tempo** e **se treinam modelos**; lembre que você pode **ver, editar, pausar e apagar** memórias, conforme o serviço. **Ataques de injeção de prompt** podem tentar **gravar instruções maliciosas** na memória por meio de conteúdo externo: **revise periodicamente**. Conte **tokens**: arquivos grandes em projetos **reduzem o espaço** para a conversa.',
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
                ['Instruções', 'valem para todas as conversas; curtas e claras'],
                ['Projetos', 'contexto por assunto, com arquivos de referência'],
                ['Memória', 'fatos entre conversas; revisar e apagar'],
                ['Limite', 'tudo consome contexto e tokens'],
                ['Privacidade', 'sem segredos; conhecer a política'],
                ['Revisão', 'periódica'],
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
                  'Qual a diferença entre instruções e projetos?',
                  'instruções valem para tudo; projetos agrupam contexto de um assunto',
                ],
                [
                  'Por que evitar instruções longas e contraditórias?',
                  'porque reduzem a obediência e geram comportamento imprevisível',
                ],
                [
                  'A memória é uma fonte confiável de fatos?',
                  'não, pode estar errada ou desatualizada e deve ser revisada',
                ],
                [
                  'O que nunca guardar em instruções ou memória?',
                  'senhas, segredos e dados sensíveis de clientes',
                ],
                [
                  'Como testar suas instruções?',
                  'com perguntas-padrão, observando se as respostas seguem as regras',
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
                'Próxima aula: **Escrita e comunicação com IA**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
