import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv13 = montar({
  id: 'servcorp.m03.a03',
  titulo: 'Hardening e gestão de patches',
  objetivo:
    'Aplicar baselines de segurança, gerenciar atualizações (WSUS, SCCM, Intune) e privilégio local (LAPS).',
  pre: ['servcorp.m03.a02'],
  min: 30,
  diag: mc(
    'O que é hardening?',
    'Reduzir a superfície de ataque configurando sistemas de forma segura',
    [
      ['Aumentar a memória do servidor', 'Não é isso.'],
      ['Instalar mais programas', 'Aumenta a superfície.'],
    ],
    'Menos serviços, menos risco.',
    0,
  ),
  simples: {
    titulo: 'Fechar as portas desnecessárias',
    texto:
      '**Hardening:**\n- Remover **serviços e programas** desnecessários.\n- **Baselines** (CIS, Microsoft Security Baseline).\n- **Firewall** local ativo.\n- **Criptografia** (BitLocker).\n- **Contas:** desabilitar padrão, privilégio mínimo.\n- **Senhas de admin local únicas:** **LAPS**.\n- **Logs e auditoria.**\n\n**Gestão de patches:**\n- **WSUS**, **SCCM/MECM**, **Intune/Windows Update for Business**.\n- **Ciclo:** inventário → teste (piloto) → implantação em anéis → verificação → relatório.\n- **Janelas** de manutenção e reinícios.\n- **Prioridade:** vulnerabilidades críticas e exploradas primeiro.\n\n**Problemas comuns:**\n- Máquina **sem patch** (offline, sem agente).\n- **Falha de atualização** (espaço, componente corrompido).\n- **Patch que quebra** aplicação (por isso o piloto).\n- **Reinício pendente.**\n\n**Diagnóstico:** `Get-HotFix`, `Get-WindowsUpdateLog`, `DISM`, logs do WSUS/SCCM/Intune, `sfc`.\n\n**Conformidade:** relatório de máquinas desatualizadas orienta a ação. **Software** fora de suporte exige plano.',
    essencial:
      'Reduza a superfície, aplique patches em anéis e use LAPS e baselines para controlar contas e configuração.',
    guiado: 'Patch falhou:\n1. Espaço e reinício.\n2. Logs.\n3. DISM e sfc.\n4. Piloto.',
    tecnico:
      '**Anéis de implantação** (piloto, amplo, crítico) reduzem risco. **Patch Tuesday** é o ciclo mensal da Microsoft. **Zero-day** exige mitigação enquanto não há patch. **LAPS** gira a senha do admin local no AD/Entra. **Application control** limita o que executa. **Exceções** devem ter prazo e dono.',
  },
  analogia: {
    titulo: 'Manutenção do prédio',
    texto:
      'Fecham-se portas sem uso, trocam-se fechaduras velhas e testam-se as correções em um andar antes do prédio todo.',
    limites: 'No prédio a manutenção é visível; nos patches, a falha pode ser silenciosa.',
  },
  demo: {
    titulo: 'Anel de implantação',
    instrucoes: 'Escolhe o anel de um patch conforme o risco.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function anel(critico, testado) {\n  if (!testado) return "Piloto";\n  return critico ? "Prioritário" : "Amplo";\n}\nconsole.log(anel(true, false), anel(true, true), anel(false, true));',
    },
  },
  tecnica: {
    titulo: 'Práticas',
    texto:
      '- Baselines e remoção do desnecessário.\n- Patches em anéis.\n- LAPS para admin local.\n- Relatórios de conformidade.',
  },
  diagrama: {
    titulo: 'Ciclo de patches',
    nos: [
      { forma: 'inicio', texto: 'Novo patch publicado' },
      { forma: 'passo', texto: 'Testar no piloto' },
      { forma: 'passo', texto: 'Implantar em anéis' },
      { forma: 'fim', texto: 'Verificar conformidade e tratar falhas' },
    ],
    descricao: 'Do pequeno para o grande.',
  },
  exemplo: {
    titulo: 'Hotfix instalado',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 3\n\nKB5034441  06/12/2026\nKB5033375  12/11/2026',
    },
    comentarios: [
      { linha: 1, texto: 'Lista os últimos patches.' },
      { linha: 3, texto: 'Patch recente.' },
      { linha: 4, texto: 'Patch anterior.' },
    ],
  },
  guiado: [
    prever(
      'Por que testar patches em um piloto?',
      'Piloto',
      ['para evitar problemas em massa', 'reduzir risco', 'evitar quebrar aplicações'],
      'Detecta problemas antes da produção.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que o LAPS faz?',
      'Gerencia senhas únicas e rotativas de administrador local',
      [
        ['Cria VPNs', 'Não é isso.'],
        ['Instala o Windows', 'Não é isso.'],
      ],
      'Evita senha igual em todas as máquinas.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual o risco de a mesma senha de admin local em todas as máquinas?',
      'Reuso',
      ['movimento lateral', 'comprometer todas', 'uma invasão se espalha'],
      'Uma credencial roubada abre todas.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que fazer com um zero-day sem patch?',
      'Aplicar mitigações e monitorar até o patch ser liberado',
      [
        ['Ignorar até o próximo mês', 'Arriscado.'],
        ['Desligar toda a empresa', 'Excessivo.'],
      ],
      'Mitigação temporária.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva anel(critico, testado): se não testado devolva "Piloto"; se testado e crítico "Prioritário"; senão "Amplo".',
    'function anel(critico, testado) {\n  // seu código aqui\n}',
    'function anel(critico, testado) {\n  if (!testado) return "Piloto";\n  return critico ? "Prioritário" : "Amplo";\n}',
    'anel',
    [
      { argumentos: [true, false], esperado: 'Piloto' },
      { argumentos: [true, true], esperado: 'Prioritário' },
      { argumentos: [false, true], esperado: 'Amplo' },
    ],
    ['Teste o piloto primeiro.', 'Depois a criticidade.'],
    'A implantação por anéis reduz risco.',
  ),
  rec: [
    associar(
      'Associe a ferramenta ao uso.',
      [
        ['WSUS', 'Distribui atualizações do Windows'],
        ['SCCM', 'Gerencia software e patches'],
        ['Intune', 'Gerenciamento em nuvem'],
        ['LAPS', 'Senha de admin local'],
      ],
      'Patches.',
    ),
    completar(
      'Complete o ciclo mensal de patches da Microsoft.',
      'Patch ___ é o ciclo mensal',
      [{ aceitas: ['Tuesday'], feedback: 'Patch Tuesday.' }],
      'Sete letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que a gestão de patches usa anéis de implantação.',
    modelo:
      'Para testar em um grupo pequeno primeiro, detectar problemas e só então ampliar, reduzindo o risco de quebrar aplicações em toda a empresa.',
    rubrica: ['Citou testar em grupo pequeno', 'Citou detectar problemas', 'Citou reduzir risco'],
  },
  resumo: ['Hardening e baselines.', 'Patches em anéis.', 'LAPS.', 'Conformidade.'],
  cards: [
    ['Anéis?', 'Piloto, amplo, crítico.'],
    ['LAPS?', 'Senha local única.'],
    ['Zero-day?', 'Mitigar.'],
    ['Patch Tuesday?', 'Ciclo mensal.'],
  ],
  conexoes: {
    disciplinas: ['Segurança: hardening.', 'Servidores: patches.', 'Operações: conformidade.'],
    profissional: 'Patches e baselines evitam a maioria dos ataques comuns.',
  },
});
