import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m02.a01',
  resumo:
    'Active Directory no suporte: domínio, controladores de domínio, usuários, grupos, OUs, objetos de computador, delegação, replicação, DNS, Kerberos e NTLM, ferramentas de gerenciamento e boas práticas de movimentação e permissões.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O diretório da empresa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Active Directory (AD)** é o serviço de diretório da Microsoft: um banco centralizado com **usuários, grupos, computadores e políticas** de toda a organização. É ele que decide se o seu login é válido, em quais máquinas você pode entrar, a quais pastas tem acesso e quais políticas se aplicam ao seu computador. Para o suporte, o AD é o lugar onde se resolvem contas, permissões, bloqueios e a organização de equipamentos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O AD é o **cadastro geral de uma cidade**: tem os moradores (usuários), as famílias e associações (grupos), os imóveis (computadores) e as regras de cada bairro (políticas). A prefeitura (controlador de domínio) consulta esse cadastro a cada vez que alguém tenta entrar em um prédio.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'O que é', 'Exemplo'],
              linhas: [
                ['Domínio', 'limite administrativo e de segurança', '`empresa.local`'],
                ['Controlador de Domínio (DC)', 'servidor que guarda o AD e autentica', '`DC01`'],
                [
                  'Unidade Organizacional (OU)',
                  'pasta para organizar e aplicar políticas',
                  '`Matriz > Financeiro > Computadores`',
                ],
                ['Usuário', 'conta de uma pessoa', '`maria.silva`'],
                ['Grupo', 'conjunto de contas para dar permissões', '`GRP_Financeiro_Leitura`'],
                ['Objeto computador', 'conta da máquina no domínio', '`NB-FIN-0123`'],
                ['GPO', 'política aplicada a OUs', 'bloqueio de tela, mapeamento de unidades'],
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
          titulo: 'OUs, grupos e permissões',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**OUs** servem para **organizar** e **aplicar políticas e delegação**; **grupos** servem para **conceder permissões**. A regra de ouro é: **permissões vão para grupos, nunca para usuários individuais**; as pessoas entram e saem de grupos conforme o cargo. Assim, uma mudança de setor se resolve alterando grupos, e não revisando dezenas de pastas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Boa prática', 'Por quê'],
              linhas: [
                ['Dar permissões a **grupos**', 'facilita auditoria e mudanças'],
                [
                  'Nomear grupos de forma padronizada',
                  '`GRP_<Área>_<Recurso>_<Nível>` deixa claro o propósito',
                ],
                [
                  'Mover objetos entre OUs só com procedimento',
                  'a OU determina **quais GPOs** se aplicam',
                ],
                [
                  'Usar contas administrativas **separadas** da conta do dia a dia',
                  'reduz risco em caso de comprometimento',
                ],
                [
                  'Delegar apenas o necessário',
                  'suporte N1 redefine senha, mas não altera grupos privilegiados',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Autenticação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Protocolo', 'Função'],
              linhas: [
                [
                  'Kerberos',
                  'autenticação padrão em domínio, baseada em **tíquetes**; depende de **relógio sincronizado** e DNS',
                ],
                ['NTLM', 'alternativa mais antiga; usada quando Kerberos não é possível'],
                ['LDAP / LDAPS', 'consulta ao diretório'],
                ['DNS', 'localizar controladores e serviços; "AD funciona só com DNS saudável"'],
              ],
              legenda:
                'Muitos problemas de login vêm de **hora errada** (diferença maior que 5 minutos), DNS incorreto ou perda de relação de confiança com o domínio.',
            },
          ],
        },
        {
          titulo: 'Computadores e relação de confiança',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada computador no domínio tem uma **conta de máquina** e uma **senha de máquina** renovada automaticamente. Se o computador ficar muito tempo desligado, for restaurado de um backup antigo ou tiver a conta recriada, aparece o erro **"a relação de confiança entre esta estação de trabalho e o domínio primário falhou"**. A correção é **restabelecer** o canal seguro (re-ingressar a máquina ao domínio ou redefinir a conta), conforme o procedimento da empresa.',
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
          titulo: 'Consultas comuns do suporte',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# (requer o módulo ActiveDirectory e permissão de leitura) - exemplos de CONSULTA\nGet-ADUser -Identity maria.silva -Properties Enabled, LockedOut, PasswordLastSet, MemberOf |\n  Select-Object Name, Enabled, LockedOut, PasswordLastSet\n\nGet-ADComputer -Identity NB-FIN-0123 -Properties OperatingSystem, LastLogonDate |\n  Select-Object Name, OperatingSystem, LastLogonDate, DistinguishedName\n\nGet-ADGroupMember -Identity GRP_Financeiro_Leitura | Select-Object Name',
              legenda:
                'Todos os nomes são fictícios. Estes comandos **apenas leem**; alterações seguem o procedimento da empresa, no console autorizado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Na prática, muitas equipes usam o console gráfico (Usuários e Computadores do AD) ou ferramentas de gestão aprovadas, com registro de quem alterou o quê.',
            },
          ],
        },
        {
          titulo: 'Movimentação de computadores entre OUs',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme o chamado e a identidade',
                  texto: 'Quem solicitou? O número do patrimônio confere com o computador?',
                },
                {
                  titulo: 'Localize o objeto',
                  texto: 'Pelo nome do computador, verificando a OU atual.',
                },
                {
                  titulo: 'Entenda o destino',
                  texto: 'Cada OU aplica GPOs diferentes: bloqueio, realocação, origem da unidade.',
                },
                {
                  titulo: 'Mova pelo procedimento',
                  texto:
                    'Siga o fluxo: por exemplo, da OU de bloqueio para a de realocação, quando aplicável.',
                },
                {
                  titulo: 'Registre no chamado',
                  texto: 'OU de origem, OU de destino, data e responsável.',
                },
                {
                  titulo: 'Oriente o próximo passo',
                  texto: 'Se a equipe local move para a OU final, informe e combine o prazo.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Diagnóstico de acesso a pastas',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Verifique o grupo', texto: 'A pessoa está no grupo que dá acesso?' },
                {
                  titulo: 'Verifique a replicação',
                  texto: 'Alterações no AD levam minutos para chegar a todos os DCs.',
                },
                {
                  titulo: 'Atualize o tíquete',
                  texto: 'Um novo logon (ou reinício) renova os grupos do token de acesso.',
                },
                { titulo: 'Teste outra máquina', texto: 'Isola se é conta ou computador.' },
                {
                  titulo: 'Veja a permissão no recurso',
                  texto: 'O grupo realmente tem permissão na pasta (NTFS e compartilhamento)?',
                },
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
                'O AD é o centro da maioria das rotinas de suporte corporativo: contas bloqueadas, acessos, máquinas novas, computadores que "perderam o domínio". Quem entende a **lógica de OUs, grupos e GPOs** deixa de seguir receitas e passa a **prever** o efeito de cada ação, o que reduz erros e incidentes de segurança.',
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
                '**Dar permissão a um usuário** em vez de um grupo: dificulta auditoria e remoção posterior.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mover objetos de OU sem avaliar as GPOs** do destino: a máquina pode passar a receber políticas indevidas ou perder softwares.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Adicionar a grupos privilegiados** (Administradores do Domínio) por conveniência.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Excluir objetos** sem processo: contas e computadores devem ser **desabilitados e movidos** primeiro, com prazo de retenção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esperar efeito imediato** após alterar grupos: replicação e token de acesso levam tempo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Hora do computador errada:** Kerberos falha.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Redefinir senha sem validar a identidade** de quem pede.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Toda alteração no AD é auditável** e pode ter impacto em centenas de pessoas. Confirme duas vezes o objeto antes de aplicar.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um notebook novo foi entregue a um colaborador, mas as políticas de segurança e os programas padrão não chegavam. O objeto computador havia sido criado na OU padrão do domínio (*Computers*), onde nenhuma GPO se aplica. Ao movê-lo para a OU correta da unidade, as políticas e o software foram aplicados no próximo reinício. **A OU de um computador define o que ele recebe.**',
            },
          ],
        },
        {
          titulo: 'Por dentro: replicação e sites',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um domínio tem vários controladores que **replicam** entre si as mudanças (multimestre): você pode alterar em um DC e ele propaga aos demais. Em empresas com várias unidades, o AD é dividido em **sites** (ligados a sub-redes), e os computadores preferem autenticar no DC do **próprio site** para reduzir a latência. Isso explica situações como "o usuário não consegue logar na unidade X, mas na matriz sim": o DC local pode estar indisponível, fora de sincronia ou a sub-rede mal associada ao site. Diagnosticar esses casos exige ver **qual DC** atendeu o logon (`echo %logonserver%`) e consultar o responsável pela infraestrutura.',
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
                ['AD', 'diretório central de usuários, grupos, computadores'],
                ['OU', 'organiza e define quais GPOs se aplicam'],
                ['Grupos', 'recebem as permissões'],
                ['Kerberos', 'tíquetes; exige hora e DNS corretos'],
                ['Relação de confiança', 'senha de máquina; reingressar quando falha'],
                ['Movimentação', 'sempre pelo procedimento e com registro'],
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
                  'Para que serve uma OU?',
                  'organizar objetos e definir onde GPOs e delegações se aplicam',
                ],
                ['Por que dar permissões a grupos?', 'facilita auditoria e mudanças de cargo'],
                [
                  'O que acontece se mover um computador de OU?',
                  'ele passa a receber as GPOs da OU de destino',
                ],
                ['Que requisito o Kerberos tem?', 'hora sincronizada e DNS funcionando'],
                [
                  'O que fazer com contas e computadores que saem de uso?',
                  'desabilitar e mover antes de excluir, seguindo a retenção',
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
                'Próxima aula: **Contas, bloqueios, senhas e MFA: "não consigo logar"**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
