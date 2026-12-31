import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'github.m02.a02',
  resumo:
    'Segurança no GitHub: segredos vazados, secret scanning, tokens e escopos, SSH, autenticação em dois fatores, Dependabot, alertas de dependência, política de segurança, permissões mínimas e resposta a incidentes.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Segredo no repositório é segredo perdido',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um repositório guarda **todo o histórico**, e vários repositórios são públicos ou compartilhados com muita gente. Por isso, qualquer senha, token ou chave que entre em um commit deve ser considerada **comprometida**, mesmo se apagada depois. Robôs varrem o GitHub continuamente em busca de credenciais e, em minutos, as usam. Segurança no GitHub significa **não deixar segredos entrarem**, **limitar o que cada credencial pode fazer** e **saber reagir** quando algo escapa.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como **deixar a chave de casa embaixo do tapete e tirar uma foto**: mesmo que você tire a chave do tapete, a foto continua circulando. Apagar o commit não apaga a cópia que outros já baixaram ou que um robô já guardou.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Risco', 'Exemplo', 'Defesa principal'],
              linhas: [
                [
                  'segredo no código',
                  'senha de banco em `config.py`',
                  'variáveis de ambiente, secrets, `.gitignore`',
                ],
                ['conta invadida', 'senha fraca ou reutilizada', '2FA e senha única'],
                [
                  'token com poder demais',
                  'token com acesso a tudo',
                  'escopos mínimos e validade curta',
                ],
                [
                  'dependência vulnerável',
                  'biblioteca com falha conhecida',
                  'Dependabot e atualização',
                ],
                [
                  'código malicioso em actions',
                  'action de terceiros comprometida',
                  'fixar versão por hash',
                ],
                ['permissões amplas', 'todo mundo é administrador', 'menor privilégio'],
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
          titulo: 'Proteja a conta',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Como'],
              linhas: [
                [
                  'autenticação em dois fatores (2FA)',
                  'aplicativo autenticador ou chave de segurança; guarde os códigos de recuperação',
                ],
                ['senha forte e única', 'gerenciador de senhas'],
                ['chaves SSH com passphrase', '`ssh-keygen -t ed25519`'],
                ['passkeys', 'login sem senha, resistente a phishing'],
                ['revisar sessões e tokens', 'Settings > Security / Developer settings'],
                ['e-mail de commit privado', 'evita expor o e-mail pessoal'],
              ],
            },
          ],
        },
        {
          titulo: 'Tokens e menor privilégio',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **token de acesso** substitui a senha em integrações e no Git, mas pode ser muito mais perigoso se tiver poderes demais. O princípio é o do **menor privilégio**: conceder só o necessário, só pelo tempo necessário.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Boa prática', 'Por quê'],
              linhas: [
                [
                  'usar **fine-grained tokens** limitados a repositórios específicos',
                  'reduz o estrago se vazar',
                ],
                ['definir **validade curta**', 'tokens esquecidos expiram sozinhos'],
                ['um token por finalidade', 'dá para revogar sem afetar o resto'],
                ['escopo somente leitura quando basta', 'menos poder'],
                ['nunca compartilhar token por chat ou e-mail', 'vira cópia incontrolável'],
                ['revisar e revogar o que não usa mais', 'menos superfície de ataque'],
              ],
            },
          ],
        },
        {
          titulo: 'Recursos de segurança do GitHub',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'O que faz'],
              linhas: [
                ['Secret scanning', 'detecta segredos conhecidos em commits e avisa'],
                ['Push protection', '**bloqueia o push** que contém um segredo'],
                ['Dependabot alerts', 'avisa de dependências vulneráveis'],
                ['Dependabot updates', 'abre PRs para atualizar dependências'],
                ['Code scanning (CodeQL)', 'analisa o código à procura de falhas'],
                ['SECURITY.md', 'diz como reportar vulnerabilidades de forma responsável'],
                ['Branch protection e rulesets', 'exigem revisão e checks antes do merge'],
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
          titulo: 'Mantendo segredos fora do código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# ERRADO: segredo escrito no código\n# SENHA = "minha-senha-123"\n\n# CERTO: lido do ambiente\nimport os\n\nSENHA = os.environ["BANCO_SENHA"]       # falha se não estiver definida\nURL = os.getenv("BANCO_URL", "localhost")',
              legenda:
                'As variáveis ficam no ambiente (ou em um arquivo `.env` **ignorado pelo Git**), não no código.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '# .gitignore\n.env\n*.pem\n*.key\nsecrets/\n\n# .env.example (versionado, só com os nomes)\nBANCO_URL=\nBANCO_SENHA=',
              legenda:
                'Versione um `.env.example` sem valores para documentar o que o projeto precisa.',
            },
          ],
        },
        {
          titulo: 'Usando segredo no pipeline',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'jobs:\n  implantar:\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read        # token do workflow só lê\n    steps:\n      - uses: actions/checkout@v4\n      - run: ./implantar.sh\n        env:\n          API_TOKEN: ${{ secrets.API_TOKEN }}',
              legenda:
                'O valor do secret não aparece nos logs (é mascarado) e não é entregue a PRs vindos de forks.',
            },
          ],
        },
        {
          titulo: 'Se um segredo vazou: resposta rápida',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Revogue ou rotacione imediatamente',
                  texto:
                    'Troque a senha ou gere um novo token. Isto vem **antes** de qualquer limpeza.',
                },
                {
                  titulo: 'Avalie o uso indevido',
                  texto:
                    'Veja logs de acesso do serviço no período em que o segredo ficou exposto.',
                },
                {
                  titulo: 'Remova do código e do histórico',
                  texto:
                    'Se necessário, com `git filter-repo` ou BFG; combine com a equipe, pois reescreve o histórico.',
                },
                {
                  titulo: 'Avise quem precisa saber',
                  texto: 'Segurança da informação e o responsável pelo serviço.',
                },
                {
                  titulo: 'Evite repetir',
                  texto: 'Ative push protection, use `.gitignore` e secrets, revise o processo.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Limpar o histórico **não substitui** a revogação: considere o segredo comprometido de qualquer forma.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Vazamento de credenciais é uma das causas mais comuns de incidentes reais, e acontece com pessoas experientes. Quem demonstra hábitos seguros desde cedo (2FA, segredos fora do código, tokens mínimos, atualização de dependências) ganha a confiança da equipe. Em empresas, também há **políticas**: onde o código pode ser hospedado, quais dados nunca saem da rede interna, e como relatar um incidente. Conhecê-las e segui-las faz parte do trabalho.',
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
              texto:
                '**"Vou apagar o commit e pronto"**: o segredo permanece no histórico, em forks e em caches. Revogue.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Repositório público "temporário"** com dados internos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Token pessoal com escopo total** guardado em planilha ou chat.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar alertas do Dependabot** por meses: falhas conhecidas são as primeiras exploradas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Atualizar dependências sem testar:** use o CI para validar os PRs de atualização.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dar acesso de administrador** a todos "para facilitar".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Instalar pacotes de nome parecido** (typosquatting) ou actions desconhecidas sem verificar.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segredo de cliente ou de empresa nunca vai para o seu repositório pessoal**, nem para teste. Use dados sintéticos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um estudante enviou ao repositório público um script que continha o token de uma API. A push protection avisou e bloqueou o envio. Ele tirou o token do código, passou a lê-lo de uma variável de ambiente, adicionou `.env` ao `.gitignore` e, por precaução, gerou um novo token no serviço. Foi um susto sem consequências. Se o envio tivesse passado, o token teria sido usado por terceiros em minutos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a cadeia de suprimentos de software',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Seu projeto depende de dezenas ou centenas de bibliotecas, e cada uma depende de outras. Um ataque a qualquer elo dessa **cadeia de suprimentos** (um pacote popular comprometido, uma action alterada) chega até você. As defesas são: **fixar versões** com arquivos de bloqueio (`package-lock.json`, `requirements.txt` com versões), **revisar** o que é adicionado, usar **Dependabot** para saber de falhas e gerar uma **lista de materiais de software (SBOM)** quando exigido. Pequenos hábitos, como escolher dependências mantidas e reduzir a quantidade delas, diminuem muito o risco.',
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
                ['Segredo', 'nunca no código ou histórico'],
                ['2FA', 'obrigatório para proteger a conta'],
                ['Token', 'escopo mínimo e validade curta'],
                ['Push protection', 'bloqueia envio de segredos'],
                ['Dependabot', 'alerta e atualiza dependências'],
                ['Vazou', 'revogar primeiro'],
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
                ['O que fazer primeiro se um segredo vazou?', 'revogar ou rotacionar a credencial'],
                [
                  'Por que apagar o commit não basta?',
                  'o segredo continua no histórico, em forks e em cópias',
                ],
                [
                  'O que é menor privilégio?',
                  'conceder só as permissões necessárias, pelo tempo necessário',
                ],
                [
                  'Para que serve o Dependabot?',
                  'avisar de dependências vulneráveis e abrir PRs de atualização',
                ],
                ['Onde guardar um token no pipeline?', 'em secrets do repositório ou do ambiente'],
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
                'Próxima aula: **Releases e versionamento semântico**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
