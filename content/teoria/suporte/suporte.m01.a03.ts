import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m01.a03',
  resumo:
    'Método de diagnóstico em suporte técnico: reproduzir, delimitar, hipóteses, testar uma variável por vez, divisão de problemas, análise de logs, mudanças recentes, comparar com um funcionamento bom, documentar e evitar suposições.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do sintoma à causa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Diagnosticar é **descobrir a causa** de um problema com método, em vez de tentar soluções ao acaso. Quem "chuta" pode até acertar, mas não sabe **por que** funcionou, não evita o retorno do problema e muitas vezes cria outros. O método transforma um sintoma vago ("não funciona") em hipóteses testáveis e, por eliminação, em uma causa confirmada.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **trabalho de um médico ou de um mecânico**: ouve a queixa, observa, faz exames, testa uma hipótese de cada vez e só então trata. Medicar sem diagnóstico pode esconder o problema ou piorá-lo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'Pergunta', 'Ação'],
              linhas: [
                [
                  '1. Entender',
                  'O que **deveria** acontecer e o que **acontece**?',
                  'ouvir, pedir captura de tela, reproduzir',
                ],
                [
                  '2. Delimitar',
                  'Onde ocorre e onde **não** ocorre?',
                  'um usuário ou vários; uma máquina ou todas; uma rede ou todas',
                ],
                [
                  '3. Levantar mudanças',
                  'O que mudou antes de começar?',
                  'atualização, troca de senha, novo software, mudança de rede',
                ],
                [
                  '4. Hipóteses',
                  'Quais causas explicam o quadro?',
                  'listar da mais provável e barata de testar à menos provável',
                ],
                ['5. Testar', 'Como confirmo ou descarto cada uma?', '**uma variável por vez**'],
                [
                  '6. Corrigir e verificar',
                  'Resolveu? Voltou a funcionar do jeito esperado?',
                  'confirmar com o usuário',
                ],
                ['7. Registrar', 'Qual foi a causa e a solução?', 'chamado e base de conhecimento'],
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
          titulo: 'Delimitar o problema',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta de delimitação', 'Se a resposta for...', 'Suspeite de...'],
              linhas: [
                [
                  'Acontece com outros usuários?',
                  'sim, vários',
                  'serviço, servidor, rede, atualização',
                ],
                ['', 'não, só com este', 'conta, perfil, máquina, permissão'],
                [
                  'Acontece em outro computador?',
                  'não',
                  'a máquina original (software, driver, configuração)',
                ],
                ['', 'sim', 'a conta ou o serviço'],
                [
                  'Acontece em outra rede (cabo, Wi-Fi, VPN)?',
                  'só em uma',
                  'a rede ou o ponto de acesso',
                ],
                [
                  'Acontece a qualquer hora?',
                  'só em certos horários',
                  'carga, agendamentos, janelas de manutenção',
                ],
              ],
              legenda:
                'Cada pergunta **divide o universo** de causas ao meio: é a ideia da busca binária aplicada ao diagnóstico.',
            },
          ],
        },
        {
          titulo: 'Hipóteses e uma variável por vez',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Liste as hipóteses e ordene por **probabilidade** e **custo de teste**: comece pelas mais prováveis e mais baratas. E mude **uma coisa por vez**: se você reinicia, troca o cabo, atualiza o driver e limpa o cache de uma só vez, mesmo que resolva, não saberá qual ação foi a responsável, e a solução não ficará registrada de forma útil.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Sintoma: usuária não consegue abrir o sistema X no computador do escritório.\nDelimitação: outros colegas conseguem; ela consegue em outro computador → o problema é da MÁQUINA.\nMudanças: atualização do navegador na semana passada.\nHipóteses (da mais provável à menos):\n  1) cache/cookies corrompidos          → teste: janela anônima\n  2) certificado ou data/hora incorretos → teste: verificar data e cadeia de certificados\n  3) extensão/bloqueio do navegador      → teste: desativar extensões\n  4) proxy/configuração de rede local    → teste: comparar com máquina que funciona',
              legenda: 'Cada hipótese vem com um **teste** que a confirma ou elimina.',
            },
          ],
        },
        {
          titulo: 'Comparar com o que funciona',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma das técnicas mais poderosas é comparar o ambiente com problema com um **funcionando**: outro computador, outro usuário, uma versão anterior. As **diferenças** apontam para a causa. É também a base de práticas como a **linha de base** (*baseline*): conhecer o estado normal ajuda a perceber o anormal.',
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
          titulo: 'Fontes de informação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fonte', 'O que mostra'],
              linhas: [
                ['Mensagem de erro (texto e código)', 'pista mais direta; copie literalmente'],
                [
                  'Visualizador de Eventos do Windows',
                  'falhas de sistema e aplicações, com data e hora',
                ],
                ['Logs da aplicação', 'erros internos e requisições com falha'],
                ['Monitor de desempenho', 'CPU, memória, disco, rede'],
                ['Histórico do chamado', 'problema recorrente? mudanças anteriores?'],
                ['Base de conhecimento', 'soluções já validadas'],
                ['Colegas e documentação do sistema', 'conhecimento tácito e regras do negócio'],
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo completo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Sintoma', texto: '"Meu Outlook não envia e-mails com anexo grande."' },
                {
                  titulo: 'Reproduzir',
                  texto:
                    'Enviar um anexo de 20 MB e observar o erro (mensagem de limite excedido).',
                },
                {
                  titulo: 'Delimitar',
                  texto: 'Outros usuários também falham no mesmo tamanho: não é a máquina dela.',
                },
                {
                  titulo: 'Hipótese',
                  texto: 'Limite de tamanho de mensagem configurado no servidor ou na política.',
                },
                {
                  titulo: 'Testar',
                  texto: 'Enviar 5 MB (funciona) e 20 MB (falha): o limite está entre os dois.',
                },
                {
                  titulo: 'Corrigir',
                  texto:
                    'Orientar o uso de link compartilhado; abrir requisição de mudança se o limite precisar ser revisto.',
                },
                {
                  titulo: 'Registrar',
                  texto: 'Causa, solução e orientação na base de conhecimento.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Quando pedir ajuda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Escalar não é fracasso: é parte do método. Peça ajuda quando (1) o problema sai do seu nível de acesso, (2) o prazo está em risco, (3) você esgotou as hipóteses razoáveis ou (4) o risco de piorar é alto. Ao escalar, entregue **o resumo**: sintoma, delimitação, o que foi testado e o que ainda falta.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Resumo para escalonamento:\n- Sintoma: ...\n- Escopo: quem e onde ocorre / não ocorre\n- Mudanças recentes: ...\n- Já testado (com resultado): ...\n- Hipótese atual: ...\n- O que preciso do próximo nível: ...',
              legenda: 'O formato padronizado economiza tempo de todos.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O método de diagnóstico é transferível: serve para suporte, redes, desenvolvimento de software (depuração de código), segurança e até para falhas de processos. Quem o domina resolve mais rápido, escala melhor, documenta com clareza e é visto como referência pela equipe.',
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
              texto: '**Mudar várias coisas ao mesmo tempo:** perde-se a causa real.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Presumir:** "deve ser a rede" sem testar. Cada hipótese precisa de uma evidência.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar mudanças recentes:** a maioria dos problemas começa depois de uma alteração.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Insistir na mesma hipótese** por muito tempo: defina um tempo e passe para a próxima.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Reiniciar sempre como primeira ação:** apaga evidências voláteis (logs, estado, memória).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não registrar o que foi tentado:** o próximo analista repete tudo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Aplicar soluções da internet sem entender:** comandos e ajustes de fontes duvidosas podem piorar ou abrir brechas de segurança.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Alterações destrutivas** (apagar perfil, formatar, mudar registro) só com autorização, backup e registro. Em caso de dúvida, consulte.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um usuário relatava lentidão "toda tarde". O analista aplicou três ajustes de uma vez (limpeza de disco, desativação de inicialização de programas e atualização de driver). A lentidão diminuiu, mas voltou na semana seguinte. Só quando outro analista monitorou o computador por um dia, ficou claro que um **agendamento de antivírus** rodava às 14h. Sem delimitar **quando** acontecia, a causa real ficou escondida atrás de ajustes que "pareciam" ajudar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: viés e atalhos mentais',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quem faz suporte acumula experiência, o que cria **atalhos** úteis ("isso é sempre o cache"), mas também **vieses**: o de confirmação (buscar só evidências que sustentam a primeira ideia) e o de ancoragem (agarrar-se ao primeiro palpite). O método existe para compensar isso: obriga a listar alternativas, a testar para **refutar** e a registrar evidências. Em incidentes complexos, ajuda explicar o raciocínio em voz alta a um colega (a técnica do "patinho de borracha"), pois o simples ato de verbalizar costuma expor falhas na lógica.',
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
                ['Método', 'entender, delimitar, hipóteses, testar, corrigir, registrar'],
                ['Delimitar', 'onde ocorre e onde não ocorre'],
                ['Mudanças recentes', 'suspeitas número um'],
                ['Uma variável por vez', 'para saber o que resolveu'],
                ['Comparar', 'com ambiente que funciona'],
                ['Escalar', 'com resumo completo'],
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
                ['Qual o primeiro passo do diagnóstico?', 'entender e reproduzir o sintoma'],
                [
                  'Por que mudar uma variável por vez?',
                  'para identificar o que realmente resolveu',
                ],
                ['Para que serve delimitar?', 'reduzir o universo de causas possíveis'],
                ['Que informação costuma ser decisiva?', 'o que mudou antes de o problema começar'],
                ['O que incluir ao escalar?', 'sintoma, escopo, testes feitos e hipótese atual'],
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
                'Próxima aula: **Comunicação, registro e base de conhecimento**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
