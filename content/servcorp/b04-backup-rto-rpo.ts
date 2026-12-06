import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv09 = montar({
  id: 'servcorp.m02.a04',
  titulo: 'Backup e recuperação: 3-2-1, RPO e RTO',
  objetivo: 'Entender estratégias de backup, regra 3-2-1, testes de restauração, RPO e RTO.',
  pre: ['servcorp.m02.a03'],
  min: 30,
  diag: mc(
    'O que significa a regra 3-2-1?',
    '3 cópias, em 2 tipos de mídia, com 1 fora do local',
    [
      ['3 servidores, 2 usuários e 1 senha', 'Não é isso.'],
      ['3 dias, 2 horas e 1 minuto', 'Não é isso.'],
    ],
    'Resiliência contra falhas e desastres.',
    0,
  ),
  simples: {
    titulo: 'Voltar no tempo',
    texto:
      '**Tipos de backup:**\n- **Completo:** tudo.\n- **Incremental:** só o que mudou desde o último backup.\n- **Diferencial:** o que mudou desde o último completo.\n\n**Regra 3-2-1** (e **3-2-1-1-0**: uma cópia **imutável/offline** e zero erros na verificação).\n\n**Métricas:**\n- **RPO:** quanta perda de dados é aceitável (define a frequência).\n- **RTO:** quanto tempo para voltar (define o método).\n\n**Boas práticas:**\n- **Testar restauração** regularmente (backup não testado não é backup).\n- **Retenção** conforme política e LGPD.\n- **Criptografia** das cópias.\n- **Isolar** credenciais do backup.\n- **Cópia imutável** contra ransomware.\n- **Backup de bancos** com consistência (aplicações cientes).\n\n**Restauração:**\n- Defina o **ponto no tempo**, o **destino** (original ou alternativo) e o **dono** do dado.\n- Valide a integridade com o usuário.\n\n**No service desk:** restaurações de arquivo (versões anteriores, lixeira, backup) seguem fluxo com **aprovação** e registro.',
    essencial:
      'RPO define a frequência; RTO define o método; teste a restauração e mantenha uma cópia imutável.',
    guiado: 'Restauração:\n1. O que e de quando.\n2. Onde restaurar.\n3. Aprovação.\n4. Validar.',
    tecnico:
      '**Snapshots de storage** complementam, mas não substituem. **Backup em nuvem** exige banda e custo de saída. **Janela de backup** pode competir com a produção. **Catálogo** de backup precisa de proteção. **Restore de AD** é procedimento específico. **Simulados** de desastre medem o RTO real.',
  },
  analogia: {
    titulo: 'Cópia do documento importante',
    texto:
      'Você guarda uma cópia em casa, outra na empresa e uma em um cofre em outra cidade. Se um incêndio ocorrer, ainda há cópia.',
    limites: 'As cópias de papel são visíveis; backup só é confiável se testado.',
  },
  demo: {
    titulo: 'Cumpre 3-2-1?',
    instrucoes: 'Verifica a regra 3-2-1.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function regra(copias, midias, fora) {\n  return copias >= 3 && midias >= 2 && fora >= 1;\n}\nconsole.log(regra(3, 2, 1), regra(2, 2, 0));',
    },
  },
  tecnica: {
    titulo: 'Conceitos',
    texto: '- Completo, incremental, diferencial.\n- 3-2-1.\n- RPO e RTO.\n- Teste de restauração.',
  },
  diagrama: {
    titulo: 'Restaurar um arquivo',
    nos: [
      { forma: 'inicio', texto: 'Pedido de restauração' },
      { forma: 'passo', texto: 'Definir o que e o ponto no tempo' },
      { forma: 'passo', texto: 'Obter aprovação e restaurar' },
      { forma: 'fim', texto: 'Validar com o usuário e registrar' },
    ],
    descricao: 'Registre tudo.',
  },
  exemplo: {
    titulo: 'Política de backup',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Banco do ERP: RPO 15 min, RTO 2 h\nArquivos: RPO 24 h, RTO 8 h\nCópia imutável: sim\nTeste de restauração: trimestral',
    },
    comentarios: [
      { linha: 1, texto: 'Requisitos críticos.' },
      { linha: 2, texto: 'Requisitos menos críticos.' },
      { linha: 3, texto: 'Proteção contra ransomware.' },
      { linha: 4, texto: 'Validação periódica.' },
    ],
  },
  guiado: [
    prever(
      'RPO de 15 minutos exige backups com que frequência?',
      'RPO',
      ['a cada 15 minutos ou menos', '15 minutos', 'menos de 15 minutos'],
      'A frequência segue o RPO.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que testar restaurações?',
      'Para ter certeza de que o backup realmente funciona e medir o RTO',
      [
        ['Para consumir mais armazenamento', 'Não é isso.'],
        ['Para substituir a política de segurança', 'Não é isso.'],
      ],
      'Backup não testado é uma suposição.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual tipo de backup guarda apenas mudanças desde o último completo?',
      'Diferencial',
      ['diferencial'],
      'Diferencial.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Para que serve a cópia imutável?',
      'Proteger contra alteração ou exclusão, inclusive por ransomware',
      [
        ['Aumentar a velocidade do backup', 'Não é isso.'],
        ['Reduzir o tamanho dos dados', 'Não é isso.'],
      ],
      'Imutável não pode ser apagado.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva regra(copias, midias, fora): devolva true se copias >= 3, midias >= 2 e fora >= 1.',
    'function regra(copias, midias, fora) {\n  // seu código aqui\n}',
    'function regra(copias, midias, fora) {\n  return copias >= 3 && midias >= 2 && fora >= 1;\n}',
    'regra',
    [
      { argumentos: [3, 2, 1], esperado: true },
      { argumentos: [2, 2, 0], esperado: false },
      { argumentos: [3, 1, 1], esperado: false },
      { argumentos: [4, 3, 2], esperado: true },
    ],
    ['Combine três condições.', 'Use &&.'],
    'A regra 3-2-1 é fácil de verificar.',
  ),
  rec: [
    associar(
      'Associe a sigla ao significado.',
      [
        ['RPO', 'Perda de dados aceitável'],
        ['RTO', 'Tempo para restaurar'],
        ['Incremental', 'Só mudanças desde o último backup'],
        ['Imutável', 'Cópia que não pode ser alterada'],
      ],
      'Backup.',
    ),
    completar(
      'Complete a regra de cópias.',
      'A regra ___ pede 3 cópias, 2 mídias e 1 fora',
      [{ aceitas: ['3-2-1'], feedback: '3-2-1.' }],
      'Cinco caracteres.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre RPO e RTO.',
    modelo:
      'O RPO é a perda de dados aceitável (quanto tempo de dados se pode perder) e define a frequência do backup; o RTO é o tempo máximo para restaurar o serviço e define o método e a infraestrutura de recuperação.',
    rubrica: ['Definiu RPO', 'Definiu RTO', 'Relacionou a frequência e o método'],
  },
  resumo: ['3-2-1.', 'RPO e RTO.', 'Teste a restauração.', 'Cópia imutável.'],
  cards: [
    ['RPO?', 'Perda aceitável.'],
    ['RTO?', 'Tempo de restauração.'],
    ['3-2-1?', '3 cópias, 2 mídias, 1 fora.'],
    ['Ransomware?', 'Imutável.'],
  ],
  conexoes: {
    disciplinas: ['Servidores: continuidade.', 'Segurança: ransomware.', 'Governança: LGPD.'],
    profissional: 'Backup testado é o seguro de qualquer empresa.',
  },
  extra: {
    contexto:
      'Backup é o seguro da empresa. Ninguém lembra dele até o dia em que um servidor falha, alguém apaga uma pasta ou ocorre ransomware. Entender **3-2-1, RPO e RTO** permite explicar o que é possível recuperar e em quanto tempo, e decidir o que priorizar numa emergência.',
    fundamentos:
      '**A regra 3-2-1**\n- **3** cópias dos dados (original + 2 backups).\n- **2** tipos de mídia diferentes (disco, fita, nuvem).\n- **1** cópia **fora do local** (e, melhor, **imutável/offline** contra ransomware). Algumas empresas adotam 3-2-1-1-0 (uma cópia imutável e zero erros em testes).\n\n**Métricas**\n- **RPO (Recovery Point Objective):** quanto de dado você aceita perder, medido em tempo. Backup diário ⇒ RPO de até 24 h.\n- **RTO (Recovery Time Objective):** quanto tempo pode levar para voltar. Restaurar 2 TB pode levar horas.\n- Sistemas **críticos** têm RPO/RTO menores e custam mais.\n\n**Tipos de backup**\n- **Completo:** tudo. **Incremental:** só o que mudou desde o último backup (qualquer tipo). **Diferencial:** o que mudou desde o último completo.\n- **Snapshots/replicação** ajudam, mas **não substituem** backup independente.\n\n**Restauração**\n- **Teste periodicamente:** backup que nunca foi restaurado é só uma esperança.\n- **Retenção:** quanto tempo guardar (política e legislação).\n- **Criptografia e controle de acesso** nos backups.\n\n**No chamado de "arquivo apagado":** primeiro versões anteriores do share; depois o backup, informando caminho, data aproximada e nome.',
    casos:
      '**Caso 1 — arquivo apagado há 10 dias.**\nVersões anteriores só guardam 7 dias. Você abre requisição de restauração do backup, com o caminho completo e a data. RPO diário garante que há uma cópia daquele dia.\n\n**Caso 2 — ransomware.**\nAs cópias online foram criptografadas, mas o backup **imutável fora do local** está íntegro. A empresa restaura os sistemas críticos por ordem de RTO.\n\n**Caso 3 — definindo RPO/RTO.**\nO ERP financeiro pode perder no máximo 15 min de dados (RPO 15 min) e voltar em 2 h (RTO). Isso exige replicação contínua, não backup diário.',
  },
});
