import type { DisciplinaEntrada } from '@/domain/conteudo';

export const claude: DisciplinaEntrada = {
  id: 'claude',
  escola: 'K',
  titulo: 'Claude: do primeiro uso aos agentes',
  descricao:
    'Curso completo sobre o Claude da Anthropic: família de modelos, prompts, raciocínio e contexto, aplicativos, API, ferramentas e MCP, agentes e Claude Code, qualidade e responsabilidade, e um módulo exclusivo de visual, efeitos e animações com identidade própria (como pedir cada coisa). Tem uma aba de Atualizações, com novidades datadas, fonte oficial e como usar. Os desafios reimplementam a lógica em JavaScript.',
  modulos: [
    {
      id: 'claude.m01',
      titulo: 'Usando o Claude',
      descricao: 'Modelos, prompts, raciocínio e os aplicativos.',
      aulas: ['claude.m01.a01', 'claude.m01.a02', 'claude.m01.a03', 'claude.m01.a04'],
    },
    {
      id: 'claude.m02',
      titulo: 'Construindo com o Claude',
      descricao: 'API, ferramentas, agentes, Claude Code e boas práticas.',
      aulas: ['claude.m02.a01', 'claude.m02.a02', 'claude.m02.a03', 'claude.m02.a04'],
    },
    {
      id: 'claude.m03',
      titulo: 'Visual, efeitos e identidade única',
      descricao:
        'Como pedir ao Claude design com cara própria: tokens, animações, efeitos, movimento em código, transições entre telas, revisão de qualidade, tipografia, cor, estilos, interação, 3D e uma biblioteca de pedidos prontos.',
      aulas: [
        'claude.m03.a01',
        'claude.m03.a02',
        'claude.m03.a03',
        'claude.m03.a04',
        'claude.m03.a05',
        'claude.m03.a06',
        'claude.m03.a07',
        'claude.m03.a08',
        'claude.m03.a09',
        'claude.m03.a10',
        'claude.m03.a11',
        'claude.m03.a12',
      ],
    },
  ],
};
