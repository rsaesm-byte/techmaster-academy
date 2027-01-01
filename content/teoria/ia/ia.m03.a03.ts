import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m03.a03',
  resumo:
    'Programação com assistentes de IA: gerar, explicar, depurar e revisar código, contexto e erro completo, testes, alucinação de APIs, código desatualizado, revisão humana, segredos, dependências e typosquatting, agentes de código, permissões mínimas, diff, licenças, pair programming.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Parceiro de programação, não piloto automático',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Assistentes ajudam a **gerar código**, **explicar trechos**, **depurar erros**, **escrever testes** e **revisar** soluções. Aceleram muito, principalmente em **tarefas repetitivas** e **aprendizado**. Mas **você responde pelo código que entrega**. Modelos podem **inventar funções inexistentes** (alucinação de APIs), usar **versões antigas** e criar **vulnerabilidades**. A regra: **dê contexto, peça testes, leia tudo, rode tudo e revise**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **pair programming** com um colega **rápido e confiante, que às vezes se engana com convicção**. Você é o **piloto**: define o objetivo, **lê o que ele escreve** e **executa os testes**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Uso', 'Valor', 'Cuidado'],
              linhas: [
                ['gerar rascunhos e boilerplate', 'economiza tempo', 'revisar estilo e segurança'],
                [
                  'explicar código alheio',
                  'acelera a compreensão',
                  'confirmar no código e na documentação',
                ],
                ['depurar erros', 'sugere causas', 'testar a hipótese'],
                ['escrever testes', 'amplia cobertura', 'garantir que testam o que importa'],
                ['refatorar', 'melhora legibilidade', 'manter o comportamento'],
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
          titulo: 'Como pedir código bem',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Exemplo'],
              linhas: [
                ['Linguagem, versão e bibliotecas', 'Python 3.12, sem dependências externas'],
                [
                  'Objetivo e entradas/saídas',
                  'recebe lista de chamados; devolve contagem por categoria',
                ],
                ['Erro completo', 'cole o traceback inteiro (sem segredos)'],
                ['Testes e casos de borda', 'lista vazia, categoria ausente'],
                ['Restrições', 'estilo, desempenho, compatibilidade'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Pedido -> código -> TESTE antes de confiar (dados FICTÍCIOS)\ndef contar_por_categoria(chamados):\n    """Conta chamados por categoria; ignora itens sem categoria."""\n    contagem = {}\n    for c in chamados:\n        cat = c.get("categoria")\n        if not cat:\n            continue\n        contagem[cat] = contagem.get(cat, 0) + 1\n    return contagem\n\n# Testes que o assistente deveria ter escrito (e você deve LER):\nassert contar_por_categoria([]) == {}\nassert contar_por_categoria([{"categoria": "Rede"}, {"categoria": "Rede"}, {}]) == {"Rede": 2}\nassert contar_por_categoria([{"categoria": "Acesso"}]) == {"Acesso": 1}\nprint("Testes ok")',
              legenda:
                '**Testes automatizados** são a melhor rede de segurança contra erros de código gerado.',
            },
          ],
        },
        {
          titulo: 'Segurança e dependências',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Risco', 'Defesa'],
              linhas: [
                ['API ou pacote inexistente (alucinação)', 'conferir na documentação oficial'],
                [
                  '**Typosquatting** (pacote com nome parecido e malicioso)',
                  'verificar nome, autor, downloads e repositório',
                ],
                ['Segredos colados no chat', 'nunca colar chaves; usar variáveis de ambiente'],
                [
                  'Código inseguro (injeção, permissões)',
                  'revisão, análise estática, testes de segurança',
                ],
                ['Licenças incompatíveis', 'verificar a licença dos trechos e dependências'],
                ['Agentes que alteram arquivos', 'permissões mínimas e revisão do diff'],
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
          titulo: 'Roteiro: resolver um bug com IA',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Reproduza o erro', texto: 'Passos mínimos e mensagem completa.' },
                { titulo: 'Remova segredos', texto: 'Tokens, senhas, dados reais.' },
                {
                  titulo: 'Dê contexto',
                  texto: 'Linguagem, versão, trecho relevante, o que esperava.',
                },
                {
                  titulo: 'Peça hipóteses, não só correção',
                  texto: '"Quais as 3 causas prováveis e como testar cada uma?"',
                },
                { titulo: 'Teste a hipótese', texto: 'Logs, prints e testes.' },
                { titulo: 'Aplique a correção mínima', texto: 'Evite reescrever tudo.' },
                { titulo: 'Escreva um teste de regressão', texto: 'Para o bug não voltar.' },
                { titulo: 'Revise o diff', texto: 'Só mudou o que devia?' },
              ],
            },
          ],
        },
        {
          titulo: 'Revisão de código com IA',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Prompt de revisão (modelo):\n"Revise o código abaixo como um revisor sênior.\n Aponte: bugs prováveis, falhas de segurança (injeção, segredos), casos de borda sem tratamento,\n problemas de legibilidade e testes que faltam.\n Para cada item: gravidade (alta/média/baixa), trecho e sugestão.\n Não reescreva tudo; não invente problemas: se não houver, diga."',
              legenda: 'A IA **complementa** a revisão humana, mas **não a substitui**.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Equipes usam IA para **produtividade**, mas **medem qualidade** (bugs, retrabalho, segurança). Quem **entende o código que entrega** e **sabe testar** é mais valioso do que quem só "cola respostas". Em entrevistas, saber **explicar** o que o código faz **é essencial**.',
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
            { tipo: 'destaque', variante: 'erro', texto: '**Colar e rodar sem ler.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Instalar pacotes sugeridos** sem conferir a existência e a reputação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Enviar chaves, tokens e dados reais.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar em testes escritos pela IA** sem lê-los.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Aceitar alterações em massa** de agentes sem revisar o diff.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar código de licença incompatível.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Perder a capacidade de depurar** por depender demais.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Comandos de sistema gerados por IA** (apagar, alterar permissões, scripts de deploy) devem ser **lidos e entendidos** antes de executar, **em ambiente de teste** primeiro. Um comando errado em produção pode ser **irreversível**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma dev pediu uma função de **upload de arquivos**. O código funcionava, mas **aceitava qualquer extensão e caminho**. Na **revisão**, ela pediu à IA "**aponte vulnerabilidades**", e o assistente listou **upload de arquivo perigoso** e **path traversal**. Com **validações e testes**, a falha foi corrigida **antes** da publicação.',
            },
          ],
        },
        {
          titulo: 'Por dentro: agentes de código, contexto e verificação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Agentes de código** combinam um LLM com **ferramentas** (ler e editar arquivos, rodar comandos e testes) em **ciclos**: planejar, agir, observar, corrigir. O **contexto** inclui arquivos relevantes, **instruções do projeto** e resultados dos testes. Seus riscos: **alterações amplas**, **comandos destrutivos**, **exfiltração de dados por injeção de prompt** (texto malicioso em arquivos ou páginas). Mitigações: **permissões mínimas**, **sandbox**, **aprovação humana** para ações sensíveis, **branches** isoladas, **revisão do diff** e **CI** com testes e análise estática. O **desempenho** do modelo varia com **linguagem, domínio e tamanho do projeto**; APIs **recentes** ou **nichadas** têm mais erros. Use **documentação oficial** como fonte da verdade e forneça **trechos atuais** no prompt. **TDD** funciona bem com IA: escreva (ou revise) os **testes primeiro**. **Métricas**: cobertura, falhas em produção, tempo de revisão. **Propriedade intelectual e licenças**: verifique políticas da empresa sobre **código gerado** e **código enviado a serviços externos**. **Segurança da cadeia de suprimentos**: fixe versões, use **lockfiles**, **SBOM** e **verificação de dependências**.',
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
                ['Pedido', 'linguagem, versão, objetivo, erro completo, testes'],
                ['Regra', 'leia e rode tudo; você responde pelo código'],
                ['Testes', 'melhor rede de segurança'],
                ['Dependências', 'conferir existência e reputação (typosquatting)'],
                ['Segredos', 'nunca colar'],
                ['Agentes', 'permissões mínimas e revisão do diff'],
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
                  'O que é alucinação de API?',
                  'o modelo usar função ou biblioteca que não existe ou mudou',
                ],
                ['Qual a melhor rede de segurança para código gerado?', 'testes automatizados'],
                [
                  'O que é typosquatting?',
                  'pacote malicioso com nome parecido com um pacote legítimo',
                ],
                [
                  'Por que nunca colar chaves no assistente?',
                  'porque podem vazar; use variáveis de ambiente e troque a chave se expuser',
                ],
                [
                  'O que revisar ao usar um agente que edita arquivos?',
                  'o diff completo e as permissões concedidas',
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
                'Próxima aula: **Automação e integrações com IA**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
