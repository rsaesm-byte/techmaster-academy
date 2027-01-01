import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m02.a03',
  resumo:
    'Arquivos, imagens e dados com assistentes: anexar documentos, planilhas, PDFs e imagens, janela de contexto, extração de texto, trechos citados, conferência de números, dados pessoais, minimização LGPD, anonimização, política da empresa, contas aprovadas, EXIF, capturas de tela.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Anexar com eficiência e proteger o que é sensível',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Assistentes podem **ler arquivos** (PDFs, documentos, planilhas) e **interpretar imagens**. Isso acelera tarefas como **resumir contratos**, **extrair dados de tabelas** ou **descrever capturas de tela**. Mas anexos também são **o caminho mais comum de exposição de dados**. A regra de ouro: **diga o que fazer**, **peça trechos citados**, **confira números** e **proteja dados pessoais e sigilosos**, seguindo a **política da sua organização**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Anexar um arquivo é como **entregar uma pasta a um estagiário brilhante, mas que você não conhece direito**. Ele ajuda muito, mas você **tira os documentos confidenciais** antes, **diz exatamente o que quer** e **confere o trabalho**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Antes de anexar', 'Pergunta'],
              linhas: [
                ['Tem dado pessoal ou sigiloso?', 'remover ou mascarar'],
                ['A ferramenta é aprovada?', 'conta corporativa e política'],
                ['Qual a tarefa?', 'resumir, extrair, comparar, explicar'],
                ['Como vou conferir?', 'números, citações, trechos'],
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
          titulo: 'Como o assistente lê seus arquivos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O conteúdo anexado ocupa a **janela de contexto**. Arquivos **muito grandes** podem ser **cortados** ou **resumidos**. **PDFs e planilhas** passam por **extração de texto**, e tabelas complexas, mesclagens e imagens dentro do arquivo **perdem estrutura**. Imagens são interpretadas por modelos **multimodais**, que podem **ler texto** e **descrever cenas**, mas **erram detalhes** (números pequenos, gráficos densos).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de arquivo', 'Bom para', 'Atenção'],
              linhas: [
                [
                  'PDF de texto',
                  'resumo, perguntas, trechos',
                  'tabelas e colunas podem embaralhar',
                ],
                ['Planilha', 'explorar, explicar fórmulas', 'conferir contas com código'],
                [
                  'Imagem/captura de tela',
                  'explicar erro, ler texto',
                  'pode errar números pequenos',
                ],
                ['Documento longo', 'pedir seções citadas', 'partes do meio podem ser ignoradas'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Prompt para análise de documento (modelo):\n"Anexei o relatório (sem dados pessoais).\n Tarefa: liste os 5 principais riscos citados.\n Formato: tabela com Risco | Trecho citado (entre aspas) | Página.\n Regras: só use o que está no documento; se não constar, escreva \'não encontrado\'."',
              legenda:
                'Pedir **trecho citado e página** permite **conferir** rápido e reduz o risco de invenção.',
            },
          ],
        },
        {
          titulo: 'Dados pessoais e LGPD',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Princípio', 'Aplicação ao anexar'],
              linhas: [
                ['**Minimização**', 'enviar só o necessário'],
                ['**Finalidade**', 'usar para o objetivo declarado'],
                ['**Segurança**', 'ferramentas aprovadas e contas corporativas'],
                ['**Transparência**', 'saber e informar como os dados são tratados'],
                ['**Necessidade/base legal**', 'ter autorização para tratar aqueles dados'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Anonimizar de verdade é difícil.** Remover o nome não basta se CPF, e-mail, endereço ou combinações de detalhes **ainda identificam a pessoa**. Quando possível, use **dados fictícios ou sintéticos**.',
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
          titulo: 'Roteiro: anexar um arquivo com segurança',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme a permissão',
                  texto: 'A ferramenta e o tipo de dado são permitidos?',
                },
                {
                  titulo: 'Limpe o arquivo',
                  texto: 'Remova dados pessoais, credenciais e segredos.',
                },
                {
                  titulo: 'Reduza ao necessário',
                  texto: 'Envie só as páginas ou colunas relevantes.',
                },
                {
                  titulo: 'Escreva a tarefa e o formato',
                  texto: 'O que fazer, como entregar, o que não fazer.',
                },
                { titulo: 'Peça trechos citados', texto: 'Com página, aba ou linha.' },
                { titulo: 'Confira os números', texto: 'Recalcule com planilha ou código.' },
                { titulo: 'Revise a saída', texto: 'Antes de usar ou compartilhar.' },
                {
                  titulo: 'Apague o que não precisa',
                  texto: 'Conversas e anexos, conforme a política.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Mascarando dados antes de anexar (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Mascaramento simples de e-mails e CPFs em um texto (dados FICTÍCIOS)\nimport re\n\ntexto = "Cliente Maria Souza, CPF 123.456.789-09, e-mail maria.souza@exemplo.com, pediu reembolso."\ntexto = re.sub(r"\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}", "[CPF]", texto)\ntexto = re.sub(r"[\\w.+-]+@[\\w-]+\\.[\\w.]+", "[E-MAIL]", texto)\ntexto = texto.replace("Maria Souza", "[CLIENTE]")\nprint(texto)',
              legenda:
                'Expressões regulares **ajudam**, mas **não pegam tudo**. Revise o resultado e prefira **ferramentas de DLP** aprovadas pela empresa em volumes grandes.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Incidentes com IA costumam envolver **"colei o arquivo inteiro"**. Quem cria o hábito de **minimizar, mascarar e conferir** protege **clientes**, **colegas** e a **si mesmo**, e demonstra **maturidade profissional**.',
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
              texto: '**Anexar planilha de clientes** em conta pessoal.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer metadados** (autor, localização em fotos/EXIF, comentários ocultos, abas escondidas).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar em números lidos de imagem** sem conferir.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Enviar capturas de tela** com dados de outras janelas.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Não revisar a extração** de tabelas.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar anexos** indefinidamente sem necessidade.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Credenciais e segredos** (senhas, tokens, chaves de API, strings de conexão) **nunca devem ser colados** em assistentes. Se isso acontecer, **troque o segredo imediatamente** e avise a equipe de segurança.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma analista pediu ajuda para entender **um erro** e colou o **log completo**, que continha **um token de acesso**. Ela percebeu, **revogou o token** e avisou a segurança. Depois, a equipe criou um **guia de "o que remover do log"** e um **script de mascaramento** aprovado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: multimodalidade, contexto e governança de dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Modelos **multimodais** convertem imagens em **representações numéricas** (patches → embeddings) processadas junto com o texto. Isso explica por que **leem bem texto grande** e **falham em detalhes pequenos**. **Arquivos grandes** podem passar por **divisão em trechos** (*chunking*) e **recuperação** dos mais relevantes (RAG), em vez de entrarem inteiros no contexto; por isso **nem todo o conteúdo é considerado** em cada resposta. Em **governança de dados**, empresas adotam **classificação da informação** (pública, interna, confidencial, restrita), **DLP** (prevenção contra perda de dados), **registro de uso**, **contas corporativas com retenção controlada** e **acordos de tratamento de dados** com o fornecedor. A **LGPD** exige **base legal**, **finalidade**, **necessidade** e **segurança**; transferências internacionais exigem **salvaguardas**. **Técnicas de privacidade** incluem **pseudonimização**, **anonimização** e **dados sintéticos**. **Metadados** (EXIF, propriedades do documento) **precisam ser removidos** ao compartilhar. Em **incidentes**, siga o **plano de resposta**: conter, avaliar, comunicar e corrigir. Consulte sempre **a política da sua organização**.',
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
                ['Antes de anexar', 'permissão, limpeza, minimização, tarefa e formato'],
                ['Peça', 'trechos citados com página'],
                ['Confira', 'números, tabelas e extrações'],
                ['Dados pessoais', 'minimizar, mascarar, usar contas aprovadas'],
                ['Segredos', 'nunca colar; se colou, trocar'],
                ['Imagens', 'podem ter metadados e dados visíveis no fundo'],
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
                  'O que fazer antes de anexar uma planilha com dados de clientes?',
                  'verificar a permissão, remover ou mascarar dados pessoais e usar conta aprovada',
                ],
                [
                  'Por que pedir trechos citados?',
                  'para conferir rapidamente e reduzir o risco de invenção',
                ],
                [
                  'Por que conferir números lidos de imagens?',
                  'porque modelos podem errar números pequenos ou gráficos densos',
                ],
                ['O que é minimização de dados?', 'enviar apenas o necessário para a tarefa'],
                [
                  'O que fazer se colou uma senha ou token no assistente?',
                  'trocar o segredo imediatamente e avisar a segurança',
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
                'Próxima aula: **Pesquisa e estudo com IA**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
