import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd15 = montar({
  id: 'suporte.m03.a05',
  titulo: 'Acesso remoto e método para ERP, SRP e GCA',
  objetivo:
    'Usar acesso remoto com segurança e aplicar um método para qualquer sistema corporativo (ERP, SRP, GCA etc.) mesmo sem conhecer a fundo.',
  pre: ['suporte.m03.a04'],
  min: 30,
  diag: mc(
    'Qual é o ponto de partida para suportar um sistema corporativo que você ainda não conhece?',
    'Montar uma ficha do sistema: onde roda, quem acessa, como autentica e quem é o dono',
    [
      ['Reinstalar o sistema no computador do usuário', 'Reinstalar sem conhecer é arriscado.'],
      ['Esperar que o fornecedor resolva qualquer chamado', 'Não ajuda a diagnosticar.'],
    ],
    'Entender a arquitetura guia o diagnóstico.',
    0,
  ),
  simples: {
    titulo: 'Do desconhecido ao diagnóstico',
    texto:
      '**Acesso remoto:**\n- **RDP** (porta 3389): acesso a Windows; nunca exponha à internet sem VPN/gateway.\n- **Splashtop, TeamViewer, Trauma/Tz0 etc.:** ferramentas de suporte remoto; consulte a documentação do fornecedor para URLs e portas.\n- Peça **consentimento** do usuário, registre a sessão e encerre ao terminar.\n\n**ERP, SRP, GCA e outros sistemas corporativos** têm detalhes próprios da empresa. Por isso, use a **ficha do sistema**:\n- **Nome e dono** (área, responsável técnico).\n- **Tipo:** cliente instalado, web, Citrix.\n- **Onde roda:** servidores, banco, ambientes (produção, homologação).\n- **Autenticação:** AD, SSO, usuário local do sistema.\n- **Perfis de acesso** e quem aprova.\n- **Dependências:** DNS, firewall, certificado, impressão, integrações.\n- **Logs e janelas de manutenção.**\n- **Contatos e fila de escalonamento.**\n\n**Diagnóstico padrão:**\n1. Só um usuário ou vários? (indivíduo × sistema)\n2. Falha ao entrar ou depois? (acesso × funcionalidade)\n3. Erro de tela? (print e horário)\n4. O que mudou? (versão, certificado, senha, rede)\n5. Escale ao time do sistema com tudo documentado.',
    essencial:
      'Para qualquer sistema: um usuário ou todos, entrar ou usar, o que mudou, e escale com evidências.',
    guiado:
      'Antes de escalar:\n1. Teste outro usuário.\n2. Teste outro local.\n3. Colete print e horário.\n4. Cite o que mudou.',
    tecnico:
      '**Consentimento e privacidade**: ao acessar remotamente, você vê dados do usuário; siga a LGPD e as políticas. **Acesso privilegiado** deve ser registrado. **Mudanças em sistemas** críticos passam por gestão de mudanças. **Ambiente de homologação** serve para testes sem afetar a produção. **Janela de manutenção** explica quedas planejadas. Documente a **ficha do sistema** na base de conhecimento para que a próxima pessoa não comece do zero.',
  },
  analogia: {
    titulo: 'Manual de um carro novo',
    texto:
      'Você pode não conhecer o carro, mas sabe pedir o manual, localizar painel, motor e freios, e testar um item por vez. A ficha é o manual que você mesmo cria.',
    limites:
      'O fabricante entrega o manual; você precisa construir a ficha do sistema com a equipe.',
  },
  demo: {
    titulo: 'Individual ou sistêmico?',
    instrucoes: 'Decide se o problema é do usuário ou do sistema.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function escopo(afetados, total) {\n  const p = afetados / total;\n  if (p >= 0.5) return "Sistema";\n  if (p > 0) return "Parcial";\n  return "Nenhum";\n}\nconsole.log(escopo(1, 200), escopo(120, 200), escopo(0, 10));',
    },
  },
  tecnica: {
    titulo: 'Ficha do sistema',
    texto:
      '- Dono e tipo.\n- Onde roda e ambientes.\n- Autenticação e perfis.\n- Dependências, logs e escalonamento.',
  },
  diagrama: {
    titulo: 'Diagnóstico de sistema',
    nos: [
      { forma: 'inicio', texto: 'Chamado de sistema corporativo' },
      { forma: 'decisao', texto: 'Um usuário ou vários?' },
      { forma: 'passo', texto: 'Entrar ou usar? O que mudou?' },
      { forma: 'fim', texto: 'Escalar com print, horário e testes' },
    ],
    descricao: 'Escopo primeiro.',
  },
  exemplo: {
    titulo: 'Ficha preenchida (exemplo)',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Sistema: GCA (exemplo)\nDono: área de Controladoria\nTipo: web via Citrix\nAutenticação: AD\nPerfil: grupo GCA-Usuarios\nEscalonar: time do sistema, N3',
    },
    comentarios: [
      { linha: 1, texto: 'Nome do sistema.' },
      { linha: 4, texto: 'Como o usuário entra.' },
      { linha: 5, texto: 'Quem libera acesso.' },
      { linha: 6, texto: 'Para quem escalar.' },
    ],
  },
  guiado: [
    prever(
      'Com 120 de 200 usuários afetados, o problema é individual ou do sistema?',
      '120 de 200 afetados',
      ['do sistema', 'sistema', 'sistêmico'],
      'Mais da metade indica problema do sistema.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que não expor RDP diretamente na internet?',
      'Porque aumenta muito o risco de ataque e invasão',
      [
        ['Porque o RDP consome muita banda de internet', 'Não é o principal risco.'],
        ['Porque o RDP só funciona em redes locais', 'Funciona fora com VPN.'],
      ],
      'Use VPN ou gateway.',
      0,
    ),
  ],
  indep: [
    prever(
      'Antes de acessar remotamente a máquina do usuário, o que deve ser obtido?',
      'Acesso remoto exige...',
      ['consentimento', 'autorização do usuário', 'o consentimento do usuário'],
      'Respeita privacidade e política.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Para que serve o ambiente de homologação?',
      'Testar mudanças sem afetar a produção',
      [
        ['Guardar os backups da produção da empresa', 'Isso é backup.'],
        ['Hospedar o e-mail dos usuários finais', 'Não é e-mail.'],
      ],
      'Teste seguro antes de produção.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva escopo(afetados, total): se afetados/total >= 0.5 devolva "Sistema"; se maior que 0 devolva "Parcial"; senão "Nenhum".',
    'function escopo(afetados, total) {\n  // seu código aqui\n}',
    'function escopo(afetados, total) {\n  const p = afetados / total;\n  if (p >= 0.5) return "Sistema";\n  if (p > 0) return "Parcial";\n  return "Nenhum";\n}',
    'escopo',
    [
      { argumentos: [1, 200], esperado: 'Parcial' },
      { argumentos: [120, 200], esperado: 'Sistema' },
      { argumentos: [0, 10], esperado: 'Nenhum' },
      { argumentos: [5, 10], esperado: 'Sistema' },
    ],
    ['Calcule a proporção.', 'Teste a maior faixa primeiro.'],
    'Medir o escopo orienta a prioridade.',
  ),
  rec: [
    associar(
      'Associe o termo ao uso.',
      [
        ['RDP', 'Acesso remoto a Windows'],
        ['Ficha do sistema', 'Documento de dono, local e acesso'],
        ['Homologação', 'Ambiente de testes'],
        ['Produção', 'Ambiente real dos usuários'],
      ],
      'Acesso e sistemas.',
    ),
    completar(
      'Complete a porta padrão do RDP.',
      'RDP usa a porta ___',
      [{ aceitas: ['3389'], feedback: 'RDP.' }],
      'Quatro dígitos.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como atender um sistema que você não domina.',
    modelo:
      'Montar a ficha do sistema, avaliar o escopo (um usuário ou muitos), separar problema de acesso de problema de funcionalidade, coletar evidências e o que mudou, e escalar ao time dono do sistema com tudo documentado.',
    rubrica: ['Citou a ficha do sistema', 'Citou escopo e evidências', 'Citou o escalonamento'],
  },
  resumo: [
    'Ficha do sistema: dono, local, acesso, dependências.',
    'Um usuário ou vários?',
    'Entrar ou usar?',
    'Consentimento no acesso remoto.',
  ],
  cards: [
    ['RDP?', '3389.'],
    ['Mais da metade afetada?', 'Sistema.'],
    ['Antes do acesso remoto?', 'Consentimento.'],
    ['Testes seguros?', 'Homologação.'],
  ],
  conexoes: {
    disciplinas: [
      'Servidores: aplicações e bancos.',
      'Segurança: acesso privilegiado.',
      'Engenharia de Software: arquitetura.',
    ],
    profissional: 'Esse método vale para ERP, SRP, GCA e qualquer sistema novo.',
  },
  extra: {
    contexto:
      'ERP, SRP e GCA são os sistemas que fazem a empresa funcionar (compras, estoque, financeiro, processos). Cada um tem equipe própria, e o suporte que atende o usuário raramente é quem resolve o erro de dentro do sistema. A habilidade principal é **separar** o problema de acesso (seu) do problema da aplicação (da equipe dona do sistema) e escalar com evidências.\n\nEsse método vale para qualquer sistema que você encontrar, não só esses três.',
    fundamentos:
      '**Camadas de um acesso a sistema**\n\n1. **Dispositivo:** o computador liga, tem rede e hora certa?\n2. **Rede/VPN:** alcança o endereço do sistema? (`Test-NetConnection servidor -Port 443`)\n3. **Cliente/Navegador:** versão compatível, cache, certificados, plugin ou Citrix.\n4. **Identidade:** conta ativa, senha, MFA, grupos corretos.\n5. **Permissão no sistema:** perfil/papel dentro da aplicação (dono do sistema controla).\n6. **Aplicação/Servidor:** erro interno, janela de manutenção, lentidão do banco.\n\n**Regra:** resolva de baixo para cima até onde o seu poder alcança. Se 1 a 4 estão corretos, o problema está em 5 ou 6: **escale à equipe do sistema**.\n\n**O que levar ao escalonamento:** nome do sistema e do módulo, usuário, horário, mensagem de erro exata (com print), o que já foi testado e se outros usuários são afetados.\n\n**Acesso remoto ao usuário (ex.: Trauma Zer0 / Splashtop):** use somente com **consentimento** do usuário e registro no chamado, nunca peça senha. Ao acessar, evite abrir dados pessoais ou de outros setores.',
    casos:
      '**Caso 1 — "ERP não abre".**\nTesta a rede: o servidor responde na porta correta. Testa a identidade: conta ativa e sem bloqueio. Outro usuário da mesma unidade abre normalmente. Conclusão: provável perfil do usuário no sistema. Você escala à equipe do ERP com os testes.\n\n**Caso 2 — erro "sem permissão" no SRP.**\nLogin funciona, mas o módulo some. É perfil de acesso dentro do sistema. Abre-se requisição ao dono do sistema com a aprovação do gestor; você não tem como (nem deve) ajustar isso.\n\n**Caso 3 — sistema lento só às 17h.**\nO padrão de horário e o fato de vários usuários terem o problema apontam para o servidor/banco em fechamento. Você registra horários e telas e escala ao time de sistemas, sem tentar "otimizar" os computadores.',
  },
});
