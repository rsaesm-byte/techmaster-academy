import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m02.a03',
  resumo:
    'Armazenamento: DAS, NAS, SAN, RAID 0 1 5 6 10, paridade, hot spare, rebuild, IOPS, throughput, latência, SSD e HDD, tiering, thin provisioning, capacidade, snapshots de storage, replicação, RAID não é backup, monitoramento de discos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Onde os dados moram',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Todo serviço depende de **armazenamento**. Há três modelos: **DAS** (discos ligados diretamente ao servidor), **NAS** (compartilhamento de **arquivos** pela rede, via SMB ou NFS) e **SAN** (entrega de **blocos** por rede dedicada, Fibre Channel ou iSCSI, que o servidor enxerga como disco local). O **RAID** combina discos para ganhar **desempenho** e/ou **tolerância a falhas**, mas **nunca substitui o backup**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine uma **biblioteca**. O **DAS** é a estante da sua sala; o **NAS** é o **balcão de empréstimo** (você pede o livro, ou seja, o arquivo); a **SAN** é um **depósito inteiro** que você usa como se fosse a sua estante (blocos). O **RAID** é ter **cópias de páginas** entre estantes para o livro sobreviver se uma estante cair, mas se alguém **rasgar** o livro (exclusão, vírus), a cópia rasga junto; para isso existe o **backup**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Como funciona', 'Tolera', 'Uso típico'],
              linhas: [
                [
                  'RAID 0',
                  'distribui dados',
                  '0 discos (**sem proteção**)',
                  'temporários, velocidade',
                ],
                ['RAID 1', 'espelho', '1 disco', 'sistema, dados pequenos críticos'],
                ['RAID 5', 'paridade distribuída', '1 disco', 'leitura intensa, custo equilibrado'],
                ['RAID 6', 'paridade dupla', '2 discos', 'discos grandes, mais segurança'],
                [
                  'RAID 10',
                  'espelhos distribuídos',
                  '1 por par (até metade, se em pares diferentes)',
                  'bancos e VMs, bom desempenho e proteção',
                ],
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
          titulo: 'Métricas: IOPS, throughput e latência',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'O que mede', 'Quando importa'],
              linhas: [
                [
                  'IOPS',
                  'operações de leitura/escrita por segundo',
                  'bancos de dados, VDI, muitas VMs',
                ],
                [
                  'Throughput (MB/s)',
                  'volume de dados por segundo',
                  'backups, vídeos, cópias grandes',
                ],
                ['Latência (ms)', 'tempo de cada operação', '**o que o usuário sente**'],
                ['Fila (queue)', 'pedidos esperando', 'sinal de saturação'],
              ],
              legenda:
                'A **latência** é a métrica mais sentida: um armazenamento com boas IOPS e **latência alta** ainda deixa o sistema lento.',
            },
            {
              tipo: 'texto',
              texto:
                '**SSD** (e NVMe) oferece **IOPS e latência** muito melhores que **HDD**; **HDD** é mais barato por capacidade. Muitas soluções usam **tiering** (camadas rápidas e lentas) ou **cache**. O **thin provisioning** promete mais espaço do que o disponível fisicamente e exige **monitoramento** para não estourar.',
            },
          ],
        },
        {
          titulo: 'RAID na prática: capacidade útil e risco',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Capacidade útil aproximada (ignora metadados). Dados fictícios: 8 discos de 4 TB.\nn, tb = 8, 4\nutil = {\n    "RAID 0": n * tb,\n    "RAID 1 (pares)": n * tb / 2,\n    "RAID 5": (n - 1) * tb,\n    "RAID 6": (n - 2) * tb,\n    "RAID 10": n * tb / 2,\n}\nfor nivel, cap in util.items():\n    print(f"{nivel:16s} ~{cap:>5.0f} TB úteis")\n\n# Lembrete: quanto maior o disco e o número de discos, mais longo o rebuild e maior o risco\n# de uma segunda falha durante a reconstrução (por isso RAID 6 ou 10 em discos grandes).',
              legenda:
                'Exemplo **ilustrativo** de raciocínio; números reais variam com o controlador e o sistema de arquivos.',
            },
          ],
        },
        {
          titulo: 'Falhas de disco: hot spare e rebuild',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando um disco falha, o RAID entra em modo **degradado**: continua funcionando, mas **sem a mesma proteção** e, em geral, **mais lento**. Um **hot spare** (disco reserva) assume automaticamente, e o **rebuild** reconstrói os dados, o que **leva horas ou dias** em discos grandes e **sobrecarrega** os demais. Se **outro disco falhar** nesse período, **os dados podem ser perdidos**. Por isso **substituir rápido** e **ter backup** são essenciais.',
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
          titulo: 'Roteiro: "o sistema está lento e suspeito do storage"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme o sintoma',
                  texto: 'Lentidão geral ou de uma aplicação? Desde quando?',
                },
                {
                  titulo: 'Veja a latência',
                  texto: 'Medida no servidor e no storage, não só o uso.',
                },
                {
                  titulo: 'Procure eventos do storage',
                  texto: 'Disco degradado, rebuild, falha de controladora, caminho caído.',
                },
                {
                  titulo: 'Veja o que está rodando',
                  texto: 'Backups, varreduras, migrações, cargas em lote.',
                },
                {
                  titulo: 'Veja o espaço livre',
                  texto: 'Volume cheio piora o desempenho e pode travar.',
                },
                { titulo: 'Veja o caminho (multipath/rede)', texto: 'Links, switches, portas.' },
                { titulo: 'Compare com a linha de base', texto: 'O que mudou?' },
                { titulo: 'Escale com dados', texto: 'Horários, métricas e volumes afetados.' },
              ],
            },
          ],
        },
        {
          titulo: 'Capacidade e previsão (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Tendência linear simples com dados fictícios: quando o volume encherá?\nusado_tb = [20.0, 20.6, 21.3, 21.9, 22.6]   # fim de cada mês (5 meses)\ntotal_tb = 30.0\n\ncrescimento = (usado_tb[-1] - usado_tb[0]) / (len(usado_tb) - 1)   # TB por mês\nmeses_restantes = (total_tb - usado_tb[-1]) / crescimento\nprint(f"Crescimento: {crescimento:.2f} TB/mês | Meses até encher: {meses_restantes:.1f}")\n# Regra: planejar a ampliação com ANTECEDÊNCIA (compra e instalação levam tempo) e alertar a 80%.',
              legenda:
                'Previsão **simples**, só para o raciocínio. Em ambientes reais, considere sazonalidade e eventos (migrações).',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['RAID adequado à carga', 'desempenho e proteção'],
                ['Hot spare disponível', 'reconstrução imediata'],
                ['Monitorar saúde dos discos (SMART, alertas)', 'trocar antes de falhar'],
                ['Alertar em 70-80% de uso', 'tempo de planejar'],
                ['Separar cargas diferentes', 'backup e banco não competem'],
                ['Multipath para SAN', 'redundância de caminhos'],
                ['Atualizar firmware com mudança aprovada', 'correções e estabilidade'],
                [
                  'Backup independente do storage',
                  'o RAID não protege de erro humano ou ransomware',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O armazenamento é um **ponto único de falha** comum e de **grande impacto**. Saber distinguir **falta de IOPS, latência, espaço e falha de disco** ajuda a **priorizar incidentes** e conversar com fornecedores. Também é um tema recorrente em **planejamento de continuidade**.',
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
            { tipo: 'destaque', variante: 'erro', texto: '**"Temos RAID, então temos backup".**' },
            { tipo: 'destaque', variante: 'erro', texto: '**RAID 0 em dados importantes.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Demorar a trocar disco falho:** risco de perder um segundo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Volumes acima de 90-95%:** lentidão e travamentos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar alertas de disco "predictive failure".**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar discos muito diferentes** sem necessidade.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Thin provisioning sem monitorar.**' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Operações em storage afetam muitos sistemas ao mesmo tempo.** Troca de disco, firmware e migração exigem mudança aprovada, **backup validado** e comunicação.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um RAID 5 com discos grandes perdeu um disco e iniciou o rebuild. **Durante a reconstrução**, um segundo disco (do mesmo lote) falhou e o volume ficou **indisponível**. O **backup** permitiu restaurar, mas com **perda de um dia** de dados e **horas de parada**. A lição: **RAID 6 ou 10** em discos grandes, **monitorar o estado**, **substituir rápido**, **variar lotes** e manter **RPO e RTO** definidos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: paridade e o "write penalty"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No **RAID 5**, cada escrita exige ler dados e paridade antigos e gravar os novos (**write penalty**), por isso escritas aleatórias são mais lentas que em **RAID 10**, que só grava o dado e o espelho. A **paridade** é calculada com operações XOR, que permitem reconstruir o dado perdido a partir dos demais. **Caches** de controladora com **bateria ou supercapacitor** aceleram as escritas e protegem contra queda de energia. Sistemas modernos oferecem **erasure coding** (distribuição com paridade entre nós), **snapshots e replicação** de storage, **desduplicação e compressão** e **tiering automático**. **Replicação** (síncrona ou assíncrona) protege contra falha de local, mas também **replica erros**, por isso não substitui o backup. Em **SAN**, o **zoneamento** e o **mascaramento de LUN** controlam quem acessa o quê. Confirme detalhes de cada fabricante.',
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
                ['DAS, NAS, SAN', 'disco local; arquivos pela rede; blocos por rede dedicada'],
                ['RAID', '0 sem proteção, 1 espelho, 5/6 paridade, 10 espelho + distribuição'],
                ['RAID não é backup', 'não protege de exclusão, corrupção ou ransomware'],
                ['Métricas', 'IOPS, throughput, latência'],
                ['Rebuild', 'período de risco; trocar rápido'],
                ['Capacidade', 'alertar em 70-80%'],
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
                  'Qual a diferença entre NAS e SAN?',
                  'NAS entrega arquivos pela rede; SAN entrega blocos como se fossem discos locais',
                ],
                [
                  'Por que RAID não substitui o backup?',
                  'porque não protege contra exclusão, corrupção nem ransomware',
                ],
                ['Qual métrica o usuário mais sente?', 'a latência'],
                [
                  'Por que o rebuild é um período de risco?',
                  'porque, com a proteção reduzida, outra falha pode causar perda de dados',
                ],
                [
                  'O que é RAID 10?',
                  'espelhos combinados com distribuição, com bom desempenho e proteção',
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
                'Próxima aula: **Backup e recuperação: 3-2-1, RPO e RTO**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
