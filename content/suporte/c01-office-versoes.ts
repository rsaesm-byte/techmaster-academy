import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd11 = montar({
  id: 'suporte.m03.a01',
  titulo: 'Microsoft Office 2013 a 2024: versões, ativação e conflitos',
  objetivo:
    'Diferenciar versões e tipos de instalação do Office, resolver ativação, reparo e conflitos entre versões.',
  pre: ['suporte.m02.a05'],
  min: 30,
  diag: mc(
    'Qual a diferença principal entre instalação MSI e Click-to-Run?',
    'O Click-to-Run instala e atualiza por streaming da nuvem; o MSI usa o instalador tradicional',
    [
      ['O MSI funciona só em Mac e o Click-to-Run só em Windows', 'Ambos são do Windows.'],
      [
        'Não há diferença entre os dois tipos de instalação',
        'Há diferença de atualização e gerenciamento.',
      ],
    ],
    'Versões mais novas usam Click-to-Run.',
    0,
  ),
  simples: {
    titulo: 'Uma família de versões',
    texto:
      '**Versões:** 2013, 2016, 2019, 2021, 2024 (licença perpétua) e **Microsoft 365 Apps** (assinatura, sempre atualizado).\n\n**Tipos de instalação:**\n- **MSI:** 2013 e 2016 tradicionais, atualizadas pelo Windows Update.\n- **Click-to-Run (C2R):** 2016 em diante e Microsoft 365; atualiza pelo serviço do Office.\n\n**Ativação:**\n- **KMS/MAK:** licenciamento por volume na empresa.\n- **Assinatura:** o usuário entra com a conta corporativa.\n- Erros típicos: "produto não licenciado", relógio errado, sem acesso ao servidor KMS ou à nuvem.\n\n**Reparo (do mais leve ao mais pesado):**\n1. Reiniciar o aplicativo.\n2. Reparo rápido (Painel > Programas > Alterar > Reparo rápido).\n3. Reparo online.\n4. Reinstalar.\n\n**Conflitos:**\n- Duas versões lado a lado (2016 e 365) podem gerar conflito de complementos e associação de arquivos.\n- 32 bits e 64 bits não coexistem.\n- Complementos e macros antigos causam travamentos (inicie com `outlook.exe /safe`).\n\n**Ciclo de vida:** versões antigas saem de suporte (2013, 2016 e 2019 já encerraram ou encerram o suporte; confirme as datas no site da Microsoft).',
    essencial:
      'Identifique a versão e o tipo de instalação, repare do mais leve ao mais pesado e evite versões misturadas.',
    guiado:
      'Office travando:\n1. Modo seguro.\n2. Desativar complementos.\n3. Reparo rápido e online.\n4. Reinstalar.',
    tecnico:
      'Veja a versão em **Arquivo > Conta**. **Canais de atualização** (Atual, Mensal Corporativo, Semestral) afetam recursos. Ferramentas: **Office Deployment Tool (ODT)** e **SaRA** (Support and Recovery Assistant) para diagnóstico e remoção completa. Versões fora de suporte **não recebem correções de segurança**, risco que deve ser reportado. Atenção a **licenciamento**: não use chaves sem autorização da empresa.',
  },
  analogia: {
    titulo: 'Edições de um livro',
    texto:
      'As versões perpétuas são edições impressas: boas, mas não mudam. O Microsoft 365 é a versão online, atualizada sempre. Misturar edições na mesma estante gera confusão.',
    limites:
      'A edição impressa não se atualiza; o C2R do 2016+ atualiza sozinho, mesmo perpétuo, dentro da versão.',
  },
  demo: {
    titulo: 'Reparo escalonado',
    instrucoes: 'Escolhe a próxima ação de reparo pela tentativa atual.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function proxima(t) {\n  const ordem = ["modo seguro", "reparo rápido", "reparo online", "reinstalar"];\n  const i = ordem.indexOf(t);\n  return i >= 0 && i < ordem.length - 1 ? ordem[i + 1] : "escalar";\n}\nconsole.log(proxima("modo seguro"), proxima("reparo online"), proxima("reinstalar"));',
    },
  },
  tecnica: {
    titulo: 'Versões e suporte',
    texto:
      '- Perpétuas: 2013, 2016, 2019, 2021, 2024.\n- Assinatura: Microsoft 365 Apps.\n- MSI x Click-to-Run.\n- Confirme datas de suporte na Microsoft.',
  },
  diagrama: {
    titulo: 'Office lento ou travando',
    nos: [
      { forma: 'inicio', texto: 'Aplicativo do Office travando' },
      { forma: 'passo', texto: 'Abrir em modo seguro' },
      { forma: 'decisao', texto: 'Melhorou sem complementos?' },
      { forma: 'fim', texto: 'Remover o complemento ou reparar o Office' },
    ],
    descricao: 'Isole os complementos.',
  },
  exemplo: {
    titulo: 'Abrir em modo seguro',
    codigo: {
      linguagem: 'powershell',
      fonte: 'outlook.exe /safe\nword.exe /safe\nexcel.exe /safe',
    },
    comentarios: [
      { linha: 1, texto: 'Abre sem complementos e personalizações.' },
      { linha: 2, texto: 'Mesmo recurso para Word.' },
      { linha: 3, texto: 'E para o Excel.' },
    ],
  },
  guiado: [
    prever(
      'Qual ferramenta da Microsoft ajuda a remover completamente o Office?',
      'Support and Recovery Assistant',
      ['sara', 'support and recovery assistant'],
      'O SaRA remove e diagnostica.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que misturar 32 e 64 bits do Office é problema?',
      'Porque as duas arquiteturas não podem coexistir na mesma instalação',
      [
        ['Porque 64 bits ocupa menos espaço que 32 bits', 'Não é essa a razão.'],
        ['Porque o Windows bloqueia qualquer versão de 32 bits', 'Não bloqueia.'],
      ],
      'Mantenha a mesma arquitetura.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual o primeiro passo ao Office travar por complemento?',
      'Abra em ...',
      ['modo seguro', 'safe mode', 'modo de segurança'],
      'Isola os complementos.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que versões fora de suporte são risco?',
      'Porque não recebem mais correções de segurança',
      [
        ['Porque deixam de abrir arquivos de qualquer formato', 'Ainda abrem.'],
        ['Porque passam a custar mais para a empresa', 'Não é o ponto.'],
      ],
      'Vulnerabilidades ficam sem correção.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva proxima(t): receba a tentativa atual entre "modo seguro", "reparo rápido", "reparo online" e "reinstalar" e devolva a próxima, ou "escalar" se for a última ou desconhecida.',
    'function proxima(t) {\n  // seu código aqui\n}',
    'function proxima(t) {\n  const ordem = ["modo seguro", "reparo rápido", "reparo online", "reinstalar"];\n  const i = ordem.indexOf(t);\n  return i >= 0 && i < ordem.length - 1 ? ordem[i + 1] : "escalar";\n}',
    'proxima',
    [
      { argumentos: ['modo seguro'], esperado: 'reparo rápido' },
      { argumentos: ['reparo rápido'], esperado: 'reparo online' },
      { argumentos: ['reinstalar'], esperado: 'escalar' },
      { argumentos: ['x'], esperado: 'escalar' },
    ],
    ['Use uma lista ordenada.', 'Verifique se há próximo item.'],
    'Escalar o reparo evita reinstalar sem necessidade.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['MSI', 'Instalador tradicional'],
        ['Click-to-Run', 'Instalação com atualização por serviço'],
        ['KMS', 'Ativação por volume'],
        ['SaRA', 'Diagnóstico e remoção da Microsoft'],
      ],
      'Office.',
    ),
    completar(
      'Complete o parâmetro de modo seguro.',
      'outlook.exe /___',
      [{ aceitas: ['safe'], feedback: 'Abre sem complementos.' }],
      'Quatro letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que se deve evitar duas versões do Office na mesma máquina.',
    modelo:
      'Porque podem gerar conflitos de complementos, associação de arquivos, ativação e atualizações, causando travamentos e erros difíceis de diagnosticar.',
    rubrica: [
      'Citou conflito',
      'Citou complementos ou associação de arquivos',
      'Citou atualização ou ativação',
    ],
  },
  resumo: [
    'Versões perpétuas e assinatura.',
    'MSI x Click-to-Run.',
    'Reparo: leve ao pesado.',
    'Confirme datas de suporte.',
  ],
  cards: [
    ['Modo seguro?', '/safe.'],
    ['Remoção total?', 'SaRA.'],
    ['32 e 64 bits?', 'Não coexistem.'],
    ['Fora de suporte?', 'Sem correções.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos da Computação: sistemas e aplicativos.',
      'Segurança: ciclo de vida de software.',
      'Servidores: licenciamento.',
    ],
    profissional: 'Padronizar a versão do Office reduz muitos chamados.',
  },
  extra: {
    contexto:
      'O Office é o programa mais usado da empresa, e não existe uma versão só: há máquinas com 2013, 2016, 2019, 2021, 2024 e o Microsoft 365. Cada uma ativa, atualiza e se comporta de um jeito, e misturar versões gera conflitos clássicos ("produto não ativado", "Excel abre em branco", "add-in sumiu").\n\nReconhecer a versão logo no começo do atendimento evita metade das tentativas e erros.',
    fundamentos:
      '**Dois mundos de licença**\n\n- **Office perpétuo (2013, 2016, 2019, 2021, 2024):** compra única, instalado localmente, ativado por chave/KMS corporativo. Recebe só atualizações de segurança até o fim do suporte.\n- **Microsoft 365 (assinatura):** o aplicativo "Apps for enterprise" ativa com a conta do usuário e atualiza continuamente. Se a licença do usuário sai, o app entra em modo somente leitura.\n\n**Como descobrir a versão:** Arquivo > Conta > *Sobre o Excel*. Mostra a versão, o canal e se é 32 ou 64 bits.\n\n**Conflitos frequentes**\n1. **Versões misturadas** no mesmo PC (ex.: 2016 + 365). O ideal é uma só instalação.\n2. **32 vs 64 bits:** add-ins e macros de 32 bits não rodam em 64 bits (e o contrário).\n3. **Ativação:** em ambiente corporativo, o Office perpétuo ativa por **KMS**, que exige alcançar o servidor (rede ou VPN) a cada ~180 dias.\n4. **Modo protegido e bloqueio de macros:** arquivos da internet abrem bloqueados por segurança.\n\n**Ferramenta de reparo:** Configurações > Aplicativos > Office > Modificar > *Reparo Online* (corrige arquivos corrompidos mantendo seus dados).',
    casos:
      '**Caso 1 — "Produto não ativado" em Office 2016.**\nO notebook ficou meses fora da rede e não renovou a ativação KMS. Conecte à rede/VPN e execute a ativação (ou reabra o aplicativo). Reinstalar não seria necessário.\n\n**Caso 2 — Excel abre e a macro não roda.**\nA planilha usa um add-in 32 bits e o PC tem Office 64 bits. Solução padrão: usar versão compatível da planilha/add-in, não instalar outro Office por cima.\n\n**Caso 3 — Word do Microsoft 365 em modo "somente leitura".**\nA licença do usuário foi removida no cadastro (mudança de grupo). Reatribuir a licença no admin resolve; o usuário precisa sair e entrar na conta do Office.',
  },
});
