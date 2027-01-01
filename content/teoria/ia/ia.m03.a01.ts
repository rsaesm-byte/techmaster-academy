import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m03.a01',
  resumo:
    'Escrita e comunicação com IA: briefing, público, objetivo, tom, fatos reais, few-shot com exemplos do seu estilo, versões, revisão, seções, tradução com glossário, e-mails, relatórios, resumos, voz pessoal, detectores de IA, responsabilidade pela autoria, confidencialidade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'IA como editora, você como autor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Assistentes são ótimos para **destravar rascunhos**, **reorganizar ideias**, **ajustar o tom**, **resumir** e **revisar**. O texto final, porém, **é seu**: você escolhe a mensagem, **fornece os fatos** e **responde pelo conteúdo**. Modelos geram texto **plausível**, não necessariamente **verdadeiro**; por isso, **dados, números e nomes devem vir de você** (ou de fontes conferidas). Um bom fluxo é: **briefing → rascunho → versões → revisão humana**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A IA é uma **redatora rápida e bem-humorada que não conhece sua empresa**. Se você **explica direito** (para quem é, qual o objetivo, quais os fatos), ela entrega um ótimo primeiro rascunho. Se você **só diz "escreva um e-mail"**, recebe algo genérico, e talvez **inventado**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento do briefing', 'Exemplo'],
              linhas: [
                ['Público', 'cliente não técnico, gerente, equipe de TI'],
                ['Objetivo', 'pedir aprovação, explicar falha, comunicar mudança'],
                ['Tom e tamanho', 'cordial e direto; até 120 palavras'],
                ['Fatos obrigatórios', 'datas, números, nomes, prazos (fornecidos por você)'],
                ['O que evitar', 'jargão, promessas, culpar pessoas'],
                ['Exemplo do seu estilo', 'um texto seu anterior'],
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
          titulo: 'Técnicas que melhoram o texto',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Como aplicar'],
              linhas: [
                [
                  '**Few-shot** (exemplos)',
                  'cole 1 a 2 textos seus e peça "escreva no mesmo estilo"',
                ],
                ['**Versões**', 'peça 3 opções com tons diferentes e escolha/combine'],
                ['**Seções**', 'em textos longos, trabalhe parte por parte'],
                ['**Revisão guiada**', '"aponte ambiguidades, repetições e trechos sem evidência"'],
                ['**Glossário**', 'em traduções, defina como termos técnicos devem ser traduzidos'],
                [
                  '**Checagem de fatos**',
                  'marque o que veio de você e o que precisa de confirmação',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Prompt de e-mail (modelo; dados fictícios):\n"Escreva um e-mail para o gerente Carlos (não técnico) comunicando uma manutenção.\n Objetivo: avisar e pedir que evite usar o sistema no horário.\n Fatos (use apenas estes): sábado, 10/01, das 22h às 23h30; sistema de pedidos; contato: ramal 1234.\n Tom: cordial e direto. Tamanho: até 100 palavras.\n Evite: jargão técnico e promessas de horário.\n Entregue 2 versões e um assunto para cada."',
              legenda:
                '**Fatos entre aspas ou listados** reduzem invenções. A IA só deve **organizar e redigir**, e não criar dados.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Detectores de "texto de IA" são pouco confiáveis** (falsos positivos e negativos). Não os use para acusar ninguém. A responsabilidade pelo conteúdo é **de quem assina**.',
            },
          ],
        },
        {
          titulo: 'Tradução e adaptação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Assistentes traduzem bem, mas **termos técnicos, jurídicos e culturais** exigem conferência. Peça **glossário** (termo original → tradução escolhida) e **notas de ambiguidade**. Para textos oficiais ou contratuais, use **tradução profissional juramentada** quando a lei ou a instituição exigir.',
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
          titulo: 'Roteiro: escrever um comunicado com IA',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina público e objetivo',
                  texto: 'Quem lê e o que deve fazer depois de ler.',
                },
                { titulo: 'Liste os fatos', texto: 'Datas, números, nomes e prazos conferidos.' },
                {
                  titulo: 'Escreva o briefing',
                  texto: 'Tom, tamanho, o que evitar, exemplo de estilo.',
                },
                { titulo: 'Peça 2 ou 3 versões', texto: 'Compare clareza e tom.' },
                { titulo: 'Escolha e edite', texto: 'Troque frases por outras com a sua voz.' },
                {
                  titulo: 'Peça uma revisão crítica',
                  texto: 'Ambiguidades, excesso de jargão, promessas.',
                },
                { titulo: 'Confira fatos e nomes', texto: 'Linha por linha, com a sua lista.' },
                { titulo: 'Envie e guarde o modelo', texto: 'Reaproveite o briefing.' },
              ],
            },
          ],
        },
        {
          titulo: 'Checagem de fatos (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Conferindo se os fatos obrigatórios aparecem no texto (dados FICTÍCIOS)\ntexto = "A manutenção ocorrerá no sábado, 10/01, das 22h às 23h30. Dúvidas: ramal 1234."\nfatos_obrigatorios = ["10/01", "22h", "23h30", "1234", "sistema de pedidos"]\n\nfaltando = [f for f in fatos_obrigatorios if f not in texto]\nprint("Fatos ausentes:", faltando or "nenhum")\n# Aqui falta "sistema de pedidos": o texto não diz QUAL sistema ficará fora do ar.',
              legenda:
                'Uma verificação simples já **encontra omissões**. Também confira **fatos que NÃO deveriam estar** (datas ou valores inventados).',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Boa comunicação é **diferencial**. Quem usa IA para **ganhar clareza** (resumos, e-mails, documentação, relatórios de incidente) e **mantém a própria voz** destaca-se. Em empresas, vale **criar modelos de briefing** para comunicados recorrentes.',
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
              texto: '**Pedir o texto sem fornecer os fatos**, recebendo dados inventados.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Enviar sem ler.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Texto genérico e "perfeito demais"**, sem sua voz.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Colar informações confidenciais** de clientes ou da empresa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tradução automática** de documentos formais sem revisão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Prometer prazos** que o texto sugeriu.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Atenção à autoria e às regras.** Escolas, editoras e empresas podem exigir **declaração de uso de IA**. Sempre **leia a política** e seja transparente quando solicitado.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um analista pediu à IA um **relatório de incidente** e recebeu um texto bonito, com **uma causa-raiz inventada**. Ele percebeu ao comparar com o **log real**. Passou a fornecer **linha do tempo e causa confirmadas** e a pedir à IA **apenas a estrutura e a redação**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: estilo, viés e limitações',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Modelos de linguagem tendem a produzir **texto médio**, com **frases padronizadas** e **vocabulário repetitivo**; exemplos do **seu estilo** (*few-shot*) **puxam a saída** para sua voz. Aumentar a **temperatura** dá variedade, mas também **mais erros**. Em **textos longos**, a coerência pode cair: divida em seções e mantenha um **"resumo de contexto"**. **Viés**: o modelo pode reproduzir **estereótipos** (de gênero, região, profissão); revise **linguagem inclusiva e neutra**. **Tradução**: idiomas com **menos dados** tendem a ter **qualidade menor**; verifique **formalidade, gênero gramatical e expressões idiomáticas**. **Acessibilidade**: a IA pode **simplificar textos** (linguagem clara), mas confirme se o **sentido se manteve**. **Direitos autorais**: não peça ao modelo para **reproduzir textos protegidos**. **Confidencialidade**: use **contas aprovadas** e **minimize dados**. Por fim, **padronize**: crie **guias de estilo** e **modelos de prompt** para que a equipe produza textos **consistentes** e **verificáveis**.',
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
                ['Briefing', 'público, objetivo, tom, tamanho, fatos, o que evitar'],
                ['Fatos', 'vêm de você, conferidos'],
                ['Few-shot', 'exemplos do seu estilo'],
                ['Fluxo', 'rascunho → versões → revisão humana'],
                ['Tradução', 'glossário e conferência'],
                ['Autoria', 'você responde pelo texto'],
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
                  'Por que fornecer os fatos no prompt?',
                  'porque o modelo gera texto plausível e pode inventar dados',
                ],
                ['O que é few-shot?', 'dar exemplos no prompt para o modelo imitar o estilo'],
                [
                  'Detectores de IA são confiáveis?',
                  'não, têm muitos falsos positivos e negativos',
                ],
                ['Como trabalhar textos longos?', 'por seções, mantendo um resumo de contexto'],
                ['Quem responde pelo texto final?', 'a pessoa que o assina e publica'],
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
                'Próxima aula: **Análise de dados com assistentes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
