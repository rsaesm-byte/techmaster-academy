import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'carreira.m01.a04',
  resumo:
    'Ética profissional, licenças e uso responsável de dados: código de conduta, conflito de interesses, confidencialidade, licenças de software, código aberto, direitos autorais, LGPD, minimização, anonimização, pseudonimização, IA e responsabilidade',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tecnologia com responsabilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Profissionais de TI têm acesso a **sistemas, dados e decisões** que afetam pessoas. Por isso, além das habilidades técnicas, precisam de **ética profissional**: agir com honestidade, competência, respeito à confidencialidade e compromisso com o bem das pessoas afetadas. Este tema reúne três frentes: **conduta**, **licenças de software** e **uso responsável de dados**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Frente', 'Pergunta central', 'Exemplo'],
              linhas: [
                ['Conduta', 'estou sendo honesto e competente?', 'não prometer prazos impossíveis'],
                [
                  'Licenças',
                  'posso usar, modificar e distribuir isto?',
                  'conferir a licença antes de copiar código',
                ],
                ['Dados', 'coletei só o necessário e protegi?', 'não guardar CPF sem necessidade'],
              ],
              legenda: 'São hábitos que se mostram nas **pequenas decisões diárias**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um **chaveiro** tem acesso a portas de muitas casas. Sua profissão depende da confiança: ele abre só o que foi autorizado e não guarda cópias sem permissão. Em TI acontece o mesmo com acessos e dados.',
            },
          ],
        },
        {
          titulo: 'Conflito de interesses e confidencialidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Conflito de interesses** ocorre quando interesses pessoais podem influenciar uma decisão profissional (por exemplo, indicar um fornecedor de um parente sem declarar). A **confidencialidade** exige não divulgar informações internas ou de clientes, mesmo depois de deixar o emprego, conforme contratos e políticas.',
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
          titulo: 'Licenças de software',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Todo código tem **dono** (autor ou empresa) e uma **licença** que define o que outras pessoas podem fazer. Código publicado **sem licença** não pode ser reutilizado livremente. **Código aberto** não significa "sem regras": cada licença impõe condições.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de licença', 'Ideia geral', 'Cuidado'],
              linhas: [
                [
                  'Permissiva (ex.: MIT)',
                  'permite uso e modificação com poucas condições',
                  'manter o aviso de autoria',
                ],
                [
                  'Copyleft (ex.: GPL)',
                  'derivados devem manter a mesma liberdade',
                  'pode exigir abrir o código derivado',
                ],
                ['Proprietária', 'uso conforme contrato', 'respeitar limites de usuários e cópias'],
                ['Sem licença', 'direitos reservados ao autor', 'não reutilizar'],
              ],
              legenda:
                'Confirme sempre a **licença atual** do projeto e, em dúvida, consulte o setor jurídico.',
            },
          ],
        },
        {
          titulo: 'Uso responsável de dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dados pessoais são protegidos no Brasil pela **LGPD**. Algumas práticas simples: **minimização** (coletar só o necessário), **finalidade** (usar apenas para o propósito informado), **segurança** (controle de acesso e proteção), **retenção limitada** (apagar quando não for mais preciso) e **transparência** com o titular.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def mascarar_email(email):\n    usuario, dominio = email.split("@")\n    return usuario[0] + "***@" + dominio\n\nprint(mascarar_email("ana.silva@exemplo.com"))',
              legenda:
                'Mascarar dados em telas e relatórios é uma forma simples de **reduzir exposição**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Anonimizar** é remover a possibilidade de identificar a pessoa; **pseudonimizar** troca o identificador por um código, mas ainda permite reidentificar com informação adicional. São coisas diferentes.',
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
          titulo: 'Revisando um projeto',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Liste os dados coletados', texto: 'Cada campo tem finalidade clara?' },
                { titulo: 'Remova o que é desnecessário', texto: 'Menos dados, menos risco.' },
                { titulo: 'Confira as licenças', texto: 'Bibliotecas, imagens, fontes e ícones.' },
                {
                  titulo: 'Proteja o acesso',
                  texto: 'Senhas fortes, permissões mínimas, registros.',
                },
                { titulo: 'Documente', texto: 'Política simples explicando uso e retenção.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Checklist rápido (fictício)\n[ ] Cada campo coletado tem finalidade?\n[ ] Há aviso claro sobre o uso dos dados?\n[ ] Dados sensíveis estão protegidos ou evitados?\n[ ] As licenças das bibliotecas foram conferidas?\n[ ] Há como o titular pedir correção ou exclusão?',
              legenda: 'Um checklist curto, usado **antes de lançar**, evita problemas comuns.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Liste os **dados** de um cadastro seu e corte o que for desnecessário.',
                'Explique a diferença entre licença **MIT** e **GPL** em duas frases.',
                'Descreva **uma situação** de conflito de interesses e como declará-la.',
                'Escreva uma função que **mascare** parte de um telefone fictício.',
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
              texto: '**Copiar código da internet** sem verificar licença e autoria.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Coletar dados "por garantia"**: aumenta risco e obrigações.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Compartilhar informações de clientes** em conversas informais ou ferramentas não autorizadas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dizer que dados estão anonimizados** quando apenas foram mascarados.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Este conteúdo é educativo e não substitui orientação jurídica. Para decisões reais sobre LGPD e licenças, consulte especialistas.',
            },
          ],
        },
        {
          titulo: 'Por dentro: responsabilidade e IA',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O uso de assistentes de IA acrescenta pontos de atenção: **não colar dados confidenciais ou pessoais** em serviços sem autorização; **verificar** o que foi gerado, pois a responsabilidade é de quem usa; **respeitar direitos autorais** de textos e códigos; e **informar** quando o uso de IA for relevante para quem recebe o trabalho. Muitas organizações publicam políticas específicas, e seguir essas regras faz parte da conduta profissional. A ética, nesse sentido, é um conjunto de **hábitos verificáveis** e não apenas boas intenções.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é conflito de interesses?** Interesse pessoal que pode influenciar decisão profissional.',
                '**Posso usar qualquer código público?** Só conforme a licença.',
                '**O que é minimização de dados?** Coletar só o necessário.',
                '**Anonimizar x pseudonimizar?** Não reidentificável x reidentificável com informação extra.',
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
                'Em entrevistas e no dia a dia, demonstrar cuidado com dados e licenças transmite **maturidade**. Quando encontrar um problema (acesso indevido, vazamento, cobrança por algo não entregue), comunique rapidamente ao responsável, registre os fatos e siga o processo da empresa. Reportar cedo é sempre melhor do que esconder. Mantenha também seu portfólio em ordem: use dados fictícios, indique as licenças das bibliotecas e não publique material de empregadores ou clientes. Quando tiver dúvida, pergunte ao responsável ou ao setor de conformidade **antes** de agir, e guarde a resposta por escrito. Essa atitude protege você e a organização, e mostra que a ética faz parte do seu método de trabalho, e não apenas do discurso.',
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
                ['Conduta', 'honestidade, competência, confidencialidade'],
                ['Licença', 'define o que se pode fazer com o código'],
                ['Minimização', 'coletar só o necessário'],
                ['LGPD', 'proteção de dados pessoais no Brasil'],
                ['IA', 'não colar dados sensíveis; verificar o resultado'],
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
                ['Código sem licença pode ser reutilizado?', 'não livremente'],
                ['Mascarar é anonimizar?', 'não necessariamente'],
                ['O que fazer ao achar um vazamento?', 'comunicar e registrar'],
                ['Portfólio com dados reais?', 'não'],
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
                'Próxima aula: **Carreira, portfólio e precificação de serviços**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
