import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m04.a02',
  resumo:
    'Como empacotar um programa com tudo que ele precisa para rodar em qualquer lugar: imagens, contêineres, Dockerfile e a diferença para máquinas virtuais.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: '"Na minha máquina funciona"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Todo desenvolvedor já ouviu (ou disse): "na minha máquina funciona". A causa é que cada computador tem versões diferentes de linguagens, bibliotecas e configurações. Um **contêiner** resolve isso empacotando o programa **junto com suas dependências**, de modo que ele rode do mesmo jeito no notebook, no servidor de testes e na produção.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Contêineres **compartilham o kernel** do sistema operacional do host, mas cada um enxerga um ambiente próprio de processos, arquivos e rede. Por isso são **leves** (iniciam em segundos e ocupam megabytes), ao contrário de uma VM, que traz um sistema completo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Imagem',
                  texto: 'Pacote imutável com o programa e suas dependências (a "receita pronta").',
                },
                { termo: 'Contêiner', texto: 'Uma imagem em execução (a "refeição servida").' },
                {
                  termo: 'Docker',
                  texto: 'A ferramenta mais popular para construir e executar contêineres.',
                },
                {
                  termo: 'Registro (registry)',
                  texto: 'Repositório de imagens, como o Docker Hub.',
                },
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
          titulo: 'Contêiner contra máquina virtual',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'Máquina virtual', 'Contêiner'],
              linhas: [
                ['Sistema operacional', 'um completo por VM', 'compartilha o do host'],
                ['Tamanho típico', 'gigabytes', 'megabytes'],
                ['Tempo para iniciar', 'minutos', 'segundos ou menos'],
                [
                  'Isolamento',
                  'forte (hardware virtual)',
                  'bom (isolamento de processos), mas compartilha o kernel',
                ],
                ['Densidade', 'dezenas por servidor', 'centenas por servidor'],
                [
                  'Uso típico',
                  'sistemas diferentes, isolamento forte',
                  'aplicações e microsserviços',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Não são concorrentes: é comum rodar **contêineres dentro de VMs** na nuvem, combinando isolamento forte com leveza.',
            },
          ],
        },
        {
          titulo: 'Camadas de imagem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma imagem é feita de **camadas** empilhadas e somente leitura: sistema-base, depois dependências, depois o seu código. Imagens parecidas **compartilham** camadas, economizando espaço e tempo de download. Ao executar, o Docker adiciona uma camada fina de **escrita** por cima, que desaparece junto com o contêiner.',
            },
          ],
        },
        {
          titulo: 'Dockerfile: a receita da imagem',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# Dockerfile de um app Node.js\nFROM node:22-alpine         # imagem-base pequena\nWORKDIR /app                # pasta de trabalho dentro do contêiner\nCOPY package*.json ./       # copia só as dependências primeiro (aproveita cache)\nRUN npm ci --omit=dev       # instala as dependências\nCOPY . .                    # copia o restante do código\nEXPOSE 3000                 # documenta a porta usada\nCMD ["node", "servidor.js"] # comando que inicia o app',
              legenda: 'Cada instrução cria uma camada; a ordem importa para aproveitar o cache.',
            },
          ],
        },
        {
          titulo: 'Redes e portas dos contêineres',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Por padrão, um contêiner tem a **sua própria rede**, isolada. Para o mundo externo acessá-lo, você **publica uma porta**: liga uma porta do computador (host) a uma porta dentro do contêiner. Contêineres do mesmo Compose conversam entre si pelo **nome do serviço**, como se fosse um nome de domínio: a API acessa o banco simplesmente por "banco:5432".',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Se o site escuta na porta 3000 dentro do contêiner e você executa com `-p 8080:3000`, abrir http://localhost:8080 no navegador chega no site. Duas cópias podem coexistir usando portas diferentes do host (8080 e 8081), mesmo que escutem a 3000 por dentro.',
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
          titulo: 'Comandos essenciais do Docker',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Comando', 'O que faz'],
              linhas: [
                ['docker build -t meuapp .', 'constrói uma imagem a partir do Dockerfile'],
                [
                  'docker run -d -p 8080:3000 meuapp',
                  'executa em segundo plano, ligando a porta 8080 do host à 3000 do contêiner',
                ],
                ['docker ps', 'lista contêineres em execução'],
                ['docker logs <id>', 'mostra a saída do contêiner'],
                ['docker exec -it <id> sh', 'abre um terminal dentro do contêiner'],
                ['docker stop <id>', 'para o contêiner'],
                ['docker images', 'lista imagens locais'],
              ],
              legenda: 'Os nomes e os identificadores acima são ilustrativos.',
            },
          ],
        },
        {
          titulo: 'Dados que precisam durar: volumes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Como o contêiner é descartável, tudo que ele grava some ao ser removido. Para manter dados (um banco, uploads), use **volumes** ou pastas montadas do host.',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'docker run -d -v dados-banco:/var/lib/postgresql/data postgres:16\n# "dados-banco" é um volume gerenciado pelo Docker; sobrevive à remoção do contêiner',
              legenda: 'O volume guarda o conteúdo fora do ciclo de vida do contêiner.',
            },
          ],
        },
        {
          titulo: 'Vários contêineres juntos: Docker Compose',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Aplicações reais têm várias partes (site, API, banco). O **Compose** descreve todas em um arquivo YAML e sobe tudo com um único comando (`docker compose up`).',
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
                '**Guardar dados importantes dentro do contêiner.** Ao recriá-lo, os dados somem. Use volumes e faça backup deles.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Colocar senhas e chaves na imagem.** Quem tiver a imagem terá o segredo (e as camadas guardam o histórico). Passe segredos por variáveis de ambiente ou por gerenciadores de segredos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar sempre a tag "latest".** A imagem pode mudar sem aviso e quebrar a aplicação; fixe versões, como `node:22-alpine`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Rodar como **root** dentro do contêiner aumenta o risco se houver uma falha. Crie um usuário comum na imagem e prefira imagens-base oficiais e pequenas, atualizadas regularmente.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Um processo principal por contêiner.',
                'Mantenha imagens enxutas (menos pacotes, menos superfície de ataque).',
                'Use um arquivo .dockerignore para não enviar pastas desnecessárias (como node_modules e .git).',
                'Examine imagens em busca de vulnerabilidades conhecidas antes de publicar.',
              ],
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
                ['Imagem', 'pacote imutável e em camadas'],
                ['Contêiner', 'imagem em execução, descartável'],
                ['Dockerfile', 'receita para construir a imagem'],
                ['Volume', 'dados que sobrevivem ao contêiner'],
                ['Compose', 'vários contêineres definidos em YAML'],
                ['Contra VM', 'mais leve, compartilha o kernel'],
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
                ['Imagem ou contêiner: qual está em execução?', 'o contêiner'],
                ['O que faz -p 8080:3000?', 'liga a porta 8080 do host à 3000 do contêiner'],
                ['Por que usar volumes?', 'para os dados não sumirem'],
                ['Contêineres têm kernel próprio?', 'não, compartilham o do host'],
                ['Por que evitar a tag latest?', 'a versão pode mudar sem avisar'],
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
                'Faça os exercícios e o laboratório de contêineres.',
                'Próxima aula: **computação em nuvem**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
