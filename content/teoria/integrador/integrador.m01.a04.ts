import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'integrador.m01.a04',
  resumo:
    'Qualidade, segurança e LGPD antes de entregar: lista de verificação, rodar do zero, testes, mensagens de erro, segredos no código, validação de entradas, dados fictícios, minimização, licenças, créditos',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Revisão em três frentes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Antes de mostrar o projeto para o mundo, faça uma revisão em **três frentes**: **qualidade** (funciona de forma confiável?), **segurança** (há riscos evidentes?) e **dados pessoais** (coletei e expus só o necessário?). Uma **lista de verificação** transforma essa revisão em um hábito repetível.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Frente', 'Perguntas-chave'],
              linhas: [
                ['Qualidade', 'roda do zero? os testes passam? as mensagens de erro são claras?'],
                ['Segurança', 'há senhas ou chaves no código? as entradas são validadas?'],
                [
                  'Dados pessoais (LGPD)',
                  'coleto só o necessário? explico o uso? uso dados de exemplo, não reais?',
                ],
              ],
              legenda: 'Uma revisão de 30 minutos evita a maioria dos constrangimentos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Antes de abrir uma **loja**, você confere se a porta abre, se a tabela de preços está correta e se nada confidencial ficou à vista. Publicar um projeto pede o mesmo cuidado.',
            },
          ],
        },
        {
          titulo: 'Por que importa no portfólio',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Projetos públicos são vistos por recrutadores e por qualquer pessoa. Um segredo exposto, um dado real vazado ou um projeto que não roda **prejudica** a sua imagem. Mostrar cuidado com esses pontos é um diferencial.',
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
          titulo: 'Lista de verificação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'QUALIDADE\n[ ] Clonei em uma pasta nova e segui o README: funcionou?\n[ ] Os testes passam?\n[ ] Mensagens de erro ajudam o usuário?\n\nSEGURANÇA\n[ ] Não há senhas, tokens ou chaves no código nem no histórico?\n[ ] Entradas são validadas (vazio, texto enorme, símbolos)?\n[ ] Dependências estão atualizadas e sem alertas graves?\n\nDADOS PESSOAIS\n[ ] Uso apenas dados fictícios?\n[ ] Coleto só o necessário e explico para quê?\n\nLICENÇAS\n[ ] Conferi licenças e créditos de bibliotecas, imagens e fontes?',
              legenda: 'Marque cada item e corrija os pendentes **antes** de publicar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Entrada estranha', 'O que deve acontecer'],
              linhas: [
                ['campo vazio', 'mensagem pedindo o preenchimento'],
                ['texto enorme', 'limite e aviso'],
                ['símbolos e marcações', 'tratados como texto, sem executar'],
                ['número negativo', 'erro claro, se não fizer sentido'],
                ['arquivo ou dado inesperado', 'recusa com mensagem'],
              ],
              legenda: 'Teste o que **não deveria** acontecer; é ali que surgem os defeitos.',
            },
          ],
        },
        {
          titulo: 'Segredos e LGPD',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Segredos** (senhas, tokens, chaves de API) nunca devem ficar no código. Use **variáveis de ambiente** ou arquivos ignorados pelo Git, e mantenha um arquivo de exemplo sem valores reais. Se um segredo for exposto, **revogue-o e gere outro**: apagar o arquivo não basta, pois o histórico guarda o conteúdo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const chave = process.env.MINHA_CHAVE;\nif (!chave) {\n  console.log("Defina MINHA_CHAVE antes de executar.");\n} else {\n  console.log("Chave carregada (nao exibir o valor).");\n}',
              legenda: 'O código lê o segredo do **ambiente**, sem guardá-lo no repositório.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'A **LGPD** protege dados pessoais. Em projetos de estudo, use **dados fictícios**; se coletar dados de pessoas, peça só o necessário e explique a finalidade.',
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
          titulo: 'Fazendo a revisão final',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Clone em pasta nova',
                  texto: 'Siga o README como se fosse outra pessoa.',
                },
                { titulo: 'Procure segredos', texto: 'No código e no histórico de commits.' },
                {
                  titulo: 'Teste entradas estranhas',
                  texto: 'Vazio, enorme, símbolos, números extremos.',
                },
                {
                  titulo: 'Troque dados reais por exemplos',
                  texto: 'Nomes, e-mails, telefones, documentos.',
                },
                {
                  titulo: 'Confira licenças e créditos',
                  texto: 'Bibliotecas, imagens, fontes e ícones.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Relatório da revisão (fictício)\nAchado 1: chave de API em arquivo de configuração -> movida para variável de ambiente; chave antiga revogada.\nAchado 2: campo nome aceitava 10.000 caracteres -> limite de 80 acrescentado.\nAchado 3: dados de exemplo continham e-mails reais -> trocados por fictícios.\nResultado: todos os itens da lista marcados.',
              legenda: 'Registrar **o que foi encontrado e corrigido** mostra maturidade.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Monte a **sua lista de verificação** com pelo menos dez itens.',
                'Teste **cinco entradas estranhas** em um formulário seu e registre o resultado.',
                'Explique o que fazer se **uma chave foi enviada** ao repositório por engano.',
                'Liste **três dados** que você não precisa coletar no seu projeto.',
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
              texto: '**Achar que apagar o arquivo resolve** um segredo já enviado.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Testar só o caminho feliz**.' },
            { tipo: 'destaque', variante: 'erro', texto: '**Usar dados reais** "só para testar".' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar licenças** de bibliotecas e imagens.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Este conteúdo é educativo. Em projetos reais com dados de pessoas, consulte as **políticas da empresa** e orientação jurídica.',
            },
          ],
        },
        {
          titulo: 'Por dentro: segurança desde o início',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A ideia de **segurança desde o projeto** propõe tratar esses cuidados como parte do desenvolvimento, e não como uma etapa final. Na prática: validar entradas na borda do sistema, aplicar **privilégios mínimos**, não registrar dados sensíveis em logs, manter **dependências atualizadas** e automatizar verificações (como busca de segredos e análise de vulnerabilidades em dependências). Para um projeto pessoal, já ajuda muito ativar os alertas de segurança do repositório e manter um arquivo que ignore arquivos locais e segredos.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que revisou antes de publicar?** Qualidade, segurança e dados pessoais.',
                '**Onde ficam os segredos?** Em variáveis de ambiente, fora do repositório.',
                '**Como lidou com dados?** Fictícios e mínimos.',
                '**O que fazer com uma chave exposta?** Revogar e gerar outra.',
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
                'Em empresas, essas verificações aparecem em revisões de código, análises de segurança e auditorias de privacidade. Quem traz o hábito de revisar antes de entregar gera confiança e evita incidentes caros. Use sua lista como modelo para outros projetos e atualize-a a cada erro que aprender a evitar.',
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
                ['Três frentes', 'qualidade, segurança e dados pessoais'],
                ['Rodar do zero', 'teste do README'],
                ['Segredos', 'ambiente, nunca no código'],
                ['Exposição', 'revogar e gerar outro'],
                ['Dados', 'fictícios e mínimos'],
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
                ['Apagar o arquivo resolve?', 'não, o histórico guarda'],
                ['Posso usar dados reais?', 'não'],
                ['O que testar?', 'entradas estranhas'],
                ['Licenças?', 'conferir e dar créditos'],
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
                'Próxima aula: **README, apresentação e portfólio**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
