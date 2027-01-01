import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'infra.m01.a03',
  resumo:
    'Virtualização e contêineres: máquina virtual, hypervisor, contêiner, kernel compartilhado, namespaces, cgroups, Docker, imagem, contêiner, Dockerfile, camadas, registro, volumes, redes, portas, docker compose, Kubernetes, segurança de imagens e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Empacotar a aplicação com tudo que ela precisa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '"**Na minha máquina funciona**" é a frase que os contêineres ajudam a aposentar. Uma **máquina virtual** (VM) simula um computador inteiro, com seu próprio sistema operacional: isola bem, mas é pesada. Um **contêiner** isola **apenas o processo** e **compartilha o kernel** do sistema hospedeiro: é leve e inicia em segundos. O **Docker** é a ferramenta mais usada: você descreve a aplicação em um **Dockerfile**, gera uma **imagem** (pacote imutável) e a executa como **contêiner**, igual em qualquer ambiente.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A VM é **montar uma cozinha inteira** (fogão, geladeira, cozinheiro) para cada refeição. O contêiner é a **marmita**: só a comida, pronta, com os talheres, que você esquenta em qualquer cozinha que tenha um fogão (o kernel). Muito mais leve, mas você depende do fogão da cozinha.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'Máquina virtual', 'Contêiner'],
              linhas: [
                ['O que isola', 'um computador inteiro', 'um processo e seu ambiente'],
                ['Sistema operacional', 'um completo por VM', 'compartilha o kernel do hospedeiro'],
                ['Tamanho', 'gigabytes', 'megabytes'],
                ['Inicialização', 'minutos', 'segundos'],
                ['Densidade', 'dezenas por máquina', 'centenas por máquina'],
                ['Isolamento', 'mais forte', 'menor (kernel compartilhado)'],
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
          titulo: 'Os objetos do Docker',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'O que é', 'Analogia'],
              linhas: [
                [
                  'Imagem',
                  'pacote imutável com código e dependências',
                  'receita + ingredientes prontos',
                ],
                ['Contêiner', 'imagem em execução (efêmero)', 'o prato servido'],
                ['Dockerfile', 'receita para montar a imagem', 'a receita escrita'],
                [
                  'Registro (registry)',
                  'repositório de imagens (Docker Hub, GHCR...)',
                  'a prateleira de receitas',
                ],
                [
                  'Volume',
                  'armazenamento que sobrevive ao contêiner',
                  'o pote guardado na geladeira',
                ],
                ['Rede', 'como contêineres conversam entre si', 'o corredor entre cozinhas'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Contêiner é **efêmero**: ao removê-lo, tudo o que foi gravado **dentro** dele some. O que precisa persistir (banco de dados, uploads) vai em **volumes**.',
            },
          ],
        },
        {
          titulo: 'Um Dockerfile comentado',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# Dockerfile (exemplo de uma API Python)\nFROM python:3.12-slim              # imagem base (use uma versão fixa e confiável)\nWORKDIR /app                       # pasta de trabalho dentro da imagem\n\nCOPY requirements.txt .            # copia só as dependências primeiro...\nRUN pip install --no-cache-dir -r requirements.txt   # ...para aproveitar o cache das camadas\n\nCOPY . .                           # depois, o código (muda mais vezes)\nRUN useradd --create-home app      # usuário sem privilégios\nUSER app\n\nEXPOSE 8000                        # documenta a porta (não publica sozinha)\nCMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]',
              legenda:
                'Cada instrução cria uma **camada**; se nada mudou, o Docker **reaproveita** a camada do cache. Por isso, as instruções que mudam **menos** vão primeiro. Exemplo ilustrativo, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Comandos do dia a dia',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'docker build -t minha-api:1.0 .                       # gera a imagem\ndocker run -d --name api -p 8080:8000 minha-api:1.0   # executa (porta 8080 do host → 8000 do contêiner)\ndocker ps                                             # contêineres em execução\ndocker logs -f api                                    # logs ao vivo\ndocker exec -it api sh                                # abre um shell dentro\ndocker stop api && docker rm api                      # para e remove\ndocker run -v dados:/var/lib/dados ...                # volume nomeado (persistência)',
              legenda:
                '`-p 8080:8000` é **porta-do-host:porta-do-contêiner**. Comandos de exemplo; os nomes são sintéticos.',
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
          titulo: 'Vários serviços com Docker Compose',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# compose.yaml (exemplo)\nservices:\n  api:\n    build: .\n    ports: ["8080:8000"]\n    environment:\n      BANCO_URL: "postgresql://app:${BANCO_SENHA}@banco:5432/app"\n    depends_on: [banco]\n  banco:\n    image: postgres:16\n    environment:\n      POSTGRES_PASSWORD: ${BANCO_SENHA}\n    volumes:\n      - dados:/var/lib/postgresql/data\nvolumes:\n  dados:\n\n# uso:  docker compose up -d   |   docker compose logs -f api   |   docker compose down',
              legenda:
                'O **Compose** descreve vários contêineres (aplicação + banco) em um arquivo. Os serviços se encontram pelo **nome** (`banco`). Segredos vêm de **variáveis de ambiente** (arquivo `.env` fora do Git), nunca escritos no arquivo. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Roteiro para conteinerizar uma aplicação',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o que a aplicação precisa',
                  texto: 'Linguagem, versão, dependências, porta, variáveis.',
                },
                {
                  titulo: 'Escreva o Dockerfile enxuto',
                  texto: 'Imagem base pequena e com versão fixa.',
                },
                {
                  titulo: 'Use `.dockerignore`',
                  texto: 'Exclua `.git`, `node_modules`, segredos e arquivos locais.',
                },
                { titulo: 'Rode como usuário comum', texto: 'Nunca como root sem necessidade.' },
                {
                  titulo: 'Externalize a configuração',
                  texto: 'Variáveis de ambiente, não valores dentro da imagem.',
                },
                { titulo: 'Defina volumes para dados', texto: 'E faça backup deles.' },
                {
                  titulo: 'Limite recursos',
                  texto: 'Memória e CPU, para um contêiner não derrubar os outros.',
                },
                {
                  titulo: 'Publique no registro com versão',
                  texto: 'Tags claras (`1.0.3`), evitando depender só de `latest`.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Orquestração e quando usar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Quando usar'],
              linhas: [
                ['`docker run` / Compose', 'desenvolvimento e serviços pequenos em uma máquina'],
                [
                  'Kubernetes',
                  'muitos contêineres em várias máquinas: agendamento, escala, auto-recuperação, atualizações graduais',
                ],
                [
                  'Serviços gerenciados de contêiner na nuvem',
                  'quando não quer operar o orquestrador',
                ],
                [
                  'Nada disso',
                  'uma aplicação simples pode rodar direto numa VM; contêiner não é obrigatório',
                ],
              ],
              legenda:
                'Não adote Kubernetes "por moda": ele resolve problemas de escala e tem **custo operacional** alto.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Contêineres são o **padrão de entrega** da maior parte das equipes modernas: o desenvolvedor entrega uma imagem, e o pipeline de **CI/CD** a testa e implanta. Em vagas de infraestrutura, DevOps e back-end, **escrever um Dockerfile correto**, ler logs de contêineres e entender **volumes, redes e portas** são requisitos básicos.',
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
              texto: '**Guardar dados dentro do contêiner:** somem ao removê-lo. Use volumes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Segredos na imagem** (senhas no Dockerfile ou em `COPY .env`): ficam nas camadas e vazam no registro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Rodar como root** dentro do contêiner: facilita a fuga para o hospedeiro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`FROM algo:latest`:** a imagem muda sem aviso; o build de hoje difere do de amanhã.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Imagens gigantes e sem atualização:** mais superfície de ataque. Prefira bases pequenas e reconstrua com frequência.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Publicar portas sem necessidade** (`-p 5432:5432` do banco na internet).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Contêiner sem limites:** um vazamento de memória derruba a máquina inteira.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Imagens de terceiros não são confiáveis por padrão.** Use fontes oficiais ou verificadas, fixe a versão e examine vulnerabilidades com ferramentas de varredura.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe colocou o banco de dados em um contêiner **sem volume**. Ao atualizar a versão, o contêiner foi recriado e **todos os dados desapareceram**. O backup estava desatualizado. A correção foi mapear um **volume**, automatizar **backups** e **testar a restauração**. Contêiner é descartável por projeto; **dados não são**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: namespaces, cgroups e camadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um contêiner **não é uma "mini-VM"**: é um **processo Linux comum** com restrições. Os **namespaces** limitam o que ele **enxerga** (processos, rede, sistema de arquivos, usuários), e os **cgroups** limitam o que ele **consome** (CPU, memória, E/S). O sistema de arquivos vem de **camadas** empilhadas e somente leitura (*overlay*), com uma camada gravável por cima; por isso as imagens são compartilhadas entre contêineres e os **builds usam cache**. **Builds em vários estágios** (*multi-stage*) compilam em uma imagem grande e copiam só o resultado para uma imagem final pequena, reduzindo tamanho e superfície de ataque. Como o kernel é **compartilhado**, uma vulnerabilidade nele afeta todos os contêineres; ambientes sensíveis combinam contêineres com **VMs** e políticas de segurança (perfis seccomp, AppArmor, *rootless*). Em Windows e macOS, o Docker Desktop executa os contêineres Linux em uma **VM leve**.',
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
                ['VM x contêiner', 'computador inteiro x processo isolado'],
                ['Imagem x contêiner', 'pacote imutável x execução'],
                ['Dockerfile', 'receita; instruções estáveis primeiro'],
                ['Volumes', 'dados persistentes fora do contêiner'],
                ['Compose', 'vários serviços em um arquivo'],
                ['Segurança', 'sem root, sem segredos na imagem, versão fixa'],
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
                  'Qual a principal diferença entre VM e contêiner?',
                  'a VM simula um computador inteiro; o contêiner isola um processo e compartilha o kernel',
                ],
                [
                  'O que é uma imagem?',
                  'um pacote imutável com o código e as dependências, a partir do qual se executam contêineres',
                ],
                [
                  'Por que usar volumes?',
                  'porque o contêiner é efêmero e os dados gravados dentro dele somem',
                ],
                [
                  'Por que evitar a tag latest?',
                  'porque a imagem pode mudar sem aviso, tornando o build irreprodutível',
                ],
                [
                  'O que faz o Docker Compose?',
                  'descreve e sobe vários contêineres de uma aplicação a partir de um arquivo',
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
                'Próxima aula: **Nuvem e escalabilidade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
