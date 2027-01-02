/**
 * Atualizações (novidades) por disciplina. Hoje só o curso de Claude usa, porque o produto muda rápido.
 * Como acrescentar: veja docs/ATUALIZAR-CLAUDE.md. Cada item cita a fonte oficial e a data da conferência.
 */
export type TagNovidade = 'modelo' | 'api' | 'claude-code' | 'prompt' | 'apps' | 'aprender';

export interface Novidade {
  id: string;
  /** Data do anúncio (AAAA-MM-DD). */
  data: string;
  tag: TagNovidade;
  titulo: string;
  resumo: string;
  /** Passos práticos para aproveitar a novidade. */
  comoUsar: string[];
  fonte: { rotulo: string; url: string };
  /** Dia em que a informação foi conferida na fonte. */
  verificadoEm: string;
}

export const ROTULO_TAG: Record<TagNovidade, string> = {
  modelo: 'Modelos',
  api: 'API',
  'claude-code': 'Claude Code',
  prompt: 'Prompts',
  apps: 'Apps',
  aprender: 'Aprender',
};

const NOTAS_API = {
  rotulo: 'Notas de versão da plataforma Claude',
  url: 'https://platform.claude.com/docs/en/release-notes/overview',
};
const NOTAS_CODE = {
  rotulo: 'CHANGELOG do Claude Code',
  url: 'https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md',
};

export const NOVIDADES: Record<string, Novidade[]> = {
  claude: [
    {
      id: '2026-12-21-uso-dobrado',
      data: '2026-12-21',
      tag: 'apps',
      titulo: 'Uso em dobro nos planos pagos até 3 de janeiro',
      resumo:
        'Com o lançamento do Opus 5.6 e do Sonnet 5.6, os planos pagos elegíveis (Pro, Max, Ultra, Team e Enterprise por assento) têm até o dobro de uso de 21 de dezembro até 3 de janeiro, às 16h no horário do Pacífico. Contas criadas antes de 21 de dezembro, às 10h do Pacífico, recebem automaticamente. A maioria também ganhou uma renovação de limite guardada, que vencia em 24 de dezembro.',
      comoUsar: [
        'Aproveite a janela para testar os modelos novos em tarefas maiores, como revisar um projeto inteiro.',
        'Lembre que o prazo termina em 3 de janeiro: depois disso, os limites voltam ao normal.',
        'Confira os termos na página do anúncio, pois valem regras de elegibilidade.',
      ],
      fonte: {
        rotulo: 'Anúncio do Claude Opus 5.6 e Sonnet 5.6',
        url: 'https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6',
      },
      verificadoEm: '2027-01-01',
    },
    {
      id: '2026-12-18-tls-p384',
      data: '2026-12-18',
      tag: 'api',
      titulo: 'Certificados TLS da API passam a usar chaves P-384',
      resumo:
        'Os certificados da API do Claude, do Console e do claude.ai estão migrando para chaves P-384. Clientes com TLS 1.2 sem suporte a P-384 devem ativar o TLS 1.3 (recomendado) ou o P-384. A plataforma avisa que a API vai exigir TLS 1.3 no futuro e que quem fixa certificados (pinning) deve conferir os seus.',
      comoUsar: [
        'Verifique a versão de TLS do seu ambiente (proxies, bibliotecas antigas e servidores corporativos).',
        'Se você fixa certificados, revise essa configuração.',
        'Prefira o TLS 1.3 em todas as conexões com a API.',
      ],
      fonte: NOTAS_API,
      verificadoEm: '2027-01-01',
    },
    {
      id: '2026-12-21-schema-enforcement-failed',
      data: '2026-12-21',
      tag: 'api',
      titulo: 'Novo motivo de parada: schema_enforcement_failed',
      resumo:
        'Nos modelos após o Claude 5.5, saídas estruturadas ou ferramentas `strict` podem parar com `schema_enforcement_failed`: a saída não seguiu o esquema.',
      comoUsar: [
        'Atualize o SDK da Anthropic.',
        'Onde você lê `stop_reason`, trate esse caso (tentar de novo ou registrar o erro).',
      ],
      fonte: NOTAS_API,
      verificadoEm: '2027-01-01',
    },
    {
      id: '2026-12-24-claude-code-prazos-janeiro',
      data: '2026-12-24',
      tag: 'claude-code',
      titulo: 'Claude Code 2.1.358 e prazos de janeiro',
      resumo:
        'Prazos no CHANGELOG (versão 2.1.358, de 24/12): a partir de 5/1/2027, assinaturas atrás de proxy enviam requisições a `/v1/messages/`; em 8/1/2027 o Bedrock aposenta o Opus 4.1.',
      comoUsar: ['Atrás de proxy, revise as regras de `/v1/messages/`.'],
      fonte: NOTAS_CODE,
      verificadoEm: '2027-01-01',
    },
    {
      id: '2026-12-css-nativo-movimento',
      data: '2026-12-30',
      tag: 'aprender',
      titulo: 'Movimento nativo no CSS: rolagem animada, View Transitions e movimento reduzido',
      resumo:
        'A MDN documenta animações guiadas pela rolagem (animation-timeline), a View Transition API para trocar de tela com animação e o prefers-reduced-motion (suporte amplo desde janeiro de 2020). Para os dois primeiros, a página não traz tabela de suporte: confira antes de depender.',
      comoUsar: [
        'Peça ao Claude animações de rolagem com @supports e plano B.',
        'Peça transições de tela com startViewTransition e verifique o suporte nos navegadores que você atende.',
        'Inclua sempre a regra de prefers-reduced-motion.',
      ],
      fonte: {
        rotulo: 'MDN: View Transition API',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API',
      },
      verificadoEm: '2026-12-30',
    },
    {
      id: '2026-12-tendencias-visuais',
      data: '2026-12-30',
      tag: 'aprender',
      titulo: 'Tendências visuais de 2026: movimento com propósito e estilos próprios',
      resumo:
        'Artigos de tendências de 2026 apontam movimento com função (microinterações), estilos e efeitos próprios, tipografia ousada, rolagem animada, 3D interativo, tokens de design e acessibilidade. São análises de mercado: use como inspiração.',
      comoUsar: [
        'Faça o módulo 3 deste curso (Visual, efeitos e identidade única) e peça ao Claude os tokens antes das telas.',
        'Escolha um efeito de assinatura e deixe o resto discreto.',
        'Confira o suporte nos navegadores antes de depender de View Transitions ou de rolagem animada, e inclua sempre o plano B para movimento reduzido.',
      ],
      fonte: {
        rotulo: 'Webflow: tendências de web design 2026',
        url: 'https://webflow.com/blog/web-design-trends-2026',
      },
      verificadoEm: '2026-12-30',
    },
    {
      id: '2026-12-21-opus-sonnet-5-6',
      data: '2026-12-21',
      tag: 'modelo',
      titulo: 'Claude Opus 5.6 e Claude Sonnet 5.6',
      resumo:
        'Chegaram os modelos claude-opus-5-6 (US$ 4 de entrada e US$ 20 de saída por milhão de tokens) e claude-sonnet-5-6 (US$ 2 e US$ 10). No Sonnet 5.6 o raciocínio fica sempre ligado e o esforço padrão é médio. O Opus 5.6 exige retenção de dados por 30 dias, a menos que a organização tenha elegibilidade a retenção zero (ZDR).',
      comoUsar: [
        'Na API, troque o nome do modelo para claude-opus-5-6 ou claude-sonnet-5-6.',
        'Rode a sua bateria de testes (avaliação) antes de trocar em produção: o comportamento muda entre versões.',
        'Compare custo e qualidade: o Sonnet custa metade do Opus por token.',
        'Se a sua organização usa retenção zero, confirme a regra do Opus 5.6 antes de adotá-lo.',
      ],
      fonte: NOTAS_API,
      verificadoEm: '2026-12-29',
    },
    {
      id: '2026-12-21-claude-code-2-1-354',
      data: '2026-12-21',
      tag: 'claude-code',
      titulo: 'Claude Code passa a usar Opus 5.6 e Sonnet 5.6 por padrão',
      resumo:
        'A versão 2.1.354 do Claude Code trouxe os dois modelos novos como padrão na maioria dos planos e provedores, o envio e salvamento de arquivos por conectores e o modo rápido para o Opus 5.6 em algumas nuvens.',
      comoUsar: [
        'Atualize o Claude Code e confira o modelo ativo no início da sessão.',
        'Se algo mudou de comportamento no seu fluxo, fixe o modelo desejado nas configurações.',
        'Use o modo rápido (/fast) quando a velocidade importar mais que o custo e ele estiver disponível para o seu provedor.',
      ],
      fonte: NOTAS_CODE,
      verificadoEm: '2026-12-29',
    },
    {
      id: '2026-12-22-resumable-messages',
      data: '2026-12-22',
      tag: 'api',
      titulo: 'Mensagens retomáveis (beta)',
      resumo:
        'A API ganhou, em beta, o recurso Resumable Messages (cabeçalho resumption-2026-10-08). O nome indica a retomada de uma resposta interrompida; as notas de versão só anunciam o lançamento, então os detalhes de funcionamento estão na documentação oficial.',
      comoUsar: [
        'Use apenas em testes: é um recurso beta e pode mudar.',
        'Leia o guia do recurso na documentação antes de enviar o cabeçalho beta.',
        'Trate o caso de falha: se a retomada não for possível, a sua aplicação ainda precisa saber recomeçar.',
      ],
      fonte: NOTAS_API,
      verificadoEm: '2026-12-29',
    },
    {
      id: '2026-12-21-titulos-de-raciocinio',
      data: '2026-12-21',
      tag: 'api',
      titulo: 'Títulos do raciocínio (beta)',
      resumo:
        'A API lançou, em beta, os "thinking titles" (cabeçalho thinking-display-titles-2026-12-01), títulos do raciocínio do modelo para exibir na interface. As notas de versão só anunciam o lançamento: confirme o formato exato na documentação.',
      comoUsar: [
        'Ative o cabeçalho beta somente em ambientes de teste.',
        'Se adotar, use o título só como texto de progresso na interface, sem depender dele na lógica do app.',
      ],
      fonte: NOTAS_API,
      verificadoEm: '2026-12-29',
    },
    {
      id: '2026-12-18-mcp-imagens',
      data: '2026-12-18',
      tag: 'api',
      titulo: 'Imagens devolvidas por ferramentas MCP (beta)',
      resumo:
        'A API lançou, em beta (cabeçalho mcp-client-2026-11-21), o suporte a imagens em resultados de ferramentas MCP, o que interessa a servidores que geram gráficos ou capturas de tela. Os detalhes estão na documentação.',
      comoUsar: [
        'Se o seu servidor MCP gera imagens, siga o formato que a documentação descreve para devolvê-las.',
        'Lembre que imagens consomem tokens: devolva só o necessário.',
      ],
      fonte: NOTAS_API,
      verificadoEm: '2026-12-29',
    },
    {
      id: '2026-12-claude-code-skills-mcp',
      data: '2026-12-18',
      tag: 'claude-code',
      titulo: 'Skills vindas de servidores MCP e regras por parâmetro',
      resumo:
        'No Claude Code, as Skills distribuídas por servidores MCP ficaram disponíveis para todos (2.1.353) e é possível criar regras de negar ou perguntar para parâmetros específicos de uma ferramenta MCP (2.1.352). Também há o /code-review --stack para revisar ramos empilhados.',
      comoUsar: [
        'Instale um servidor MCP que traga Skills e veja-as listadas na sessão.',
        'Para uma ferramenta sensível, escreva uma regra de permissão que negue ou pergunte para um parâmetro específico.',
        'Mantenha a regra de ouro: negar vale mais que perguntar, e perguntar mais que permitir.',
      ],
      fonte: NOTAS_CODE,
      verificadoEm: '2026-12-29',
    },
    {
      id: '2026-12-dicas-de-prompt-5-6',
      data: '2026-12-21',
      tag: 'prompt',
      titulo: 'Dicas de prompt para os modelos mais novos',
      resumo:
        'O guia oficial lembra que o Sonnet 5.6 segue instruções de formatação muito à risca (se você proibiu listas, ele não as fará), que o Fable 5.2 pode pular a frase de abertura antes de usar ferramentas e que o preenchimento prévio da resposta (prefill) não é aceito a partir do Claude 4.6.',
      comoUsar: [
        'Revise prompts antigos: retire proibições que você já não quer.',
        'Peça uma frase de abertura e atualizações de progresso se quiser acompanhar tarefas longas.',
        'Troque o prefill por instruções claras de formato (ou por saída estruturada).',
      ],
      fonte: {
        rotulo: 'Guia de boas práticas de prompt',
        url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
      },
      verificadoEm: '2026-12-29',
    },
    {
      id: '2026-12-claude-academy',
      data: '2026-12-21',
      tag: 'aprender',
      titulo: 'Claude Academy: cursos gratuitos oficiais',
      resumo:
        'A Anthropic mantém a Claude Academy, com cursos gratuitos no seu próprio ritmo, entre eles Claude Code 101 e Claude Code na prática.',
      comoUsar: [
        'Faça o Claude Code 101 depois da aula de agentes deste curso.',
        'Use os cursos oficiais como segunda fonte: eles acompanham as mudanças do produto.',
      ],
      fonte: { rotulo: 'Claude Academy', url: 'https://academy.claude.com/' },
      verificadoEm: '2026-12-29',
    },
  ],
};

/** Mais recentes primeiro. */
export function novidadesDe(disciplinaId: string): Novidade[] {
  return [...(NOVIDADES[disciplinaId] ?? [])].sort((a, b) => b.data.localeCompare(a.data));
}
