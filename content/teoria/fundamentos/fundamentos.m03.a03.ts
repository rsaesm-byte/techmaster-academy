import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m03.a03',
  resumo:
    'Como HD e SSD guardam dados, o que o RAID realmente protege (e o que não), e a regra de backup 3-2-1 que salva de quase todos os desastres.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Guardar para sempre (ou quase)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A RAM esquece ao desligar. Para manter arquivos, usamos **armazenamento persistente**: discos magnéticos (HD), memórias flash (SSD) e fitas ou nuvem para cópias. Cada um tem custo, velocidade e durabilidade diferentes, e **nenhum dura para sempre**: discos falham, arquivos são apagados, ransomware criptografa tudo. Por isso existe a disciplina de redundância e backup.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Redundância (RAID) mantém o sistema funcionando quando **um disco quebra**. Backup protege de **apagar sem querer, vírus, incêndio e roubo**. São coisas diferentes e complementares.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'HD',
                  texto:
                    'Disco magnético com pratos giratórios e cabeça de leitura; barato por GB, lento e sensível a impacto.',
                },
                {
                  termo: 'SSD',
                  texto: 'Memória flash sem partes móveis; rápido, silencioso e mais caro por GB.',
                },
                {
                  termo: 'RAID',
                  texto:
                    'Combinação de vários discos para ganhar velocidade e/ou tolerância a falhas.',
                },
                {
                  termo: 'Backup',
                  texto: 'Cópia independente dos dados, guardada em outro lugar.',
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
          titulo: 'HD contra SSD',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'HD', 'SSD'],
              linhas: [
                ['Tecnologia', 'pratos magnéticos e cabeça móvel', 'chips de memória flash'],
                [
                  'Velocidade',
                  'dezenas a poucas centenas de MB/s',
                  'de centenas de MB/s a vários GB/s',
                ],
                ['Acesso aleatório', 'lento (mover a cabeça)', 'muito rápido'],
                ['Resistência a quedas', 'baixa', 'alta'],
                ['Custo por GB', 'menor', 'maior, mas em queda'],
                ['Desgaste', 'partes mecânicas', 'número limitado de gravações por célula'],
                [
                  'Uso típico',
                  'arquivos e backups grandes',
                  'sistema, programas e bancos de dados',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Níveis de RAID mais comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: [
                'Nível',
                'Como funciona',
                'Falhas toleradas',
                'Capacidade útil (n discos iguais)',
              ],
              linhas: [
                [
                  'RAID 0',
                  'divide os dados entre os discos (striping)',
                  'nenhuma; se um falhar, perde tudo',
                  'n',
                ],
                ['RAID 1', 'espelha: cópia idêntica em dois discos', '1 disco', 'metade'],
                ['RAID 5', 'divide dados e guarda paridade distribuída', '1 disco', 'n - 1'],
                ['RAID 6', 'duas paridades', '2 discos', 'n - 2'],
                [
                  'RAID 10',
                  'espelhos combinados com striping',
                  '1 por espelho (em geral)',
                  'metade',
                ],
              ],
              legenda: 'RAID 0 aumenta velocidade, mas **reduz** a segurança.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**RAID não é backup.** Se um arquivo é apagado ou criptografado por vírus, o RAID replica o estrago em todos os discos.',
            },
          ],
        },
        {
          titulo: 'A regra de backup 3-2-1',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: '3 cópias', texto: 'Os dados originais mais duas cópias.' },
                {
                  titulo: '2 mídias diferentes',
                  texto:
                    'Por exemplo, disco externo e nuvem, para não depender de um só tipo de falha.',
                },
                {
                  titulo: '1 fora do local',
                  texto:
                    'Uma cópia em outro lugar físico (nuvem ou outro prédio), contra incêndio, roubo e enchente.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Uma variação moderna é a **3-2-1-1-0**: uma das cópias fica imutável ou desconectada (*offline*) para resistir a ransomware, e o "0" significa zero erros na verificação de restauração.',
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
          titulo: 'Montando um plano de backup',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste o que importa',
                  texto:
                    'Documentos, fotos, bancos de dados, configurações. Não é preciso copiar o que se reinstala em minutos.',
                },
                {
                  titulo: 'Defina a frequência',
                  texto:
                    'Quanto trabalho você aceita perder? Se for 1 dia, backup diário (isto é o RPO).',
                },
                {
                  titulo: 'Automatize',
                  texto: 'Backup manual é backup esquecido. Use agendamento.',
                },
                {
                  titulo: 'Guarde fora do local',
                  texto: 'Nuvem com criptografia ou disco levado para outro lugar.',
                },
                {
                  titulo: 'Teste a restauração',
                  texto:
                    'Periodicamente, recupere um arquivo de teste. Backup que nunca foi restaurado é uma hipótese.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Capacidade útil de RAID, no código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function capacidadeUtil(nivel, discos, tamanhoTB) {\n  switch (nivel) {\n    case 0: return discos * tamanhoTB;\n    case 1: return tamanhoTB;               // espelho de 2 discos\n    case 5: return (discos - 1) * tamanhoTB;\n    case 6: return (discos - 2) * tamanhoTB;\n    case 10: return (discos / 2) * tamanhoTB;\n    default: throw new Error("nível não suportado");\n  }\n}\nconsole.log(capacidadeUtil(5, 4, 4)); // 12 TB úteis em 16 TB brutos',
              legenda:
                'Quatro discos de 4 TB em RAID 5 entregam 12 TB úteis e toleram a falha de um disco.',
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
          titulo: 'Falhas de planejamento frequentes',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Achar que o RAID substitui o backup.** Vírus, exclusão acidental e corrupção se espalham pelos discos espelhados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Backup no mesmo computador.** Se o disco falhar, ou o notebook for roubado, perde-se original e cópia juntos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Nunca testar a restauração.** Muita gente descobre arquivos corrompidos ou incompletos só na hora do desastre.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Em RAID 5 com discos muito grandes, a **reconstrução** após uma falha demora e sobrecarrega os demais discos. Se um segundo falhar durante o processo, tudo se perde. Para discos grandes, considere RAID 6 ou RAID 10.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Monitore a saúde dos discos (SMART) e troque os que apresentam alertas.',
                'Criptografe backups que saem do local.',
                'Mantenha ao menos uma cópia que o computador comum **não consiga apagar** (imutável ou desconectada).',
                'Documente onde estão os backups e como restaurar.',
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
                ['SSD', 'rápido, sem partes móveis, desgaste por gravação'],
                ['HD', 'barato, mecânico, lento no acesso aleatório'],
                [
                  'RAID 0 / 1 / 5 / 6 / 10',
                  'velocidade / espelho / 1 paridade / 2 paridades / espelho + velocidade',
                ],
                ['RAID não é backup', 'não protege de exclusão, vírus ou desastre'],
                ['3-2-1', '3 cópias, 2 mídias, 1 fora do local'],
                ['Teste', 'restaure de vez em quando'],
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
                ['Quanto rende 6 discos de 2 TB em RAID 6?', '(6 - 2) × 2 = 8 TB úteis'],
                ['RAID 0 protege contra falha de disco?', 'não, piora'],
                ['O que significa 3-2-1?', '3 cópias, 2 mídias, 1 fora do local'],
                ['Um vírus criptografou a pasta; o RAID 1 ajuda?', 'não, replicou o estrago'],
                ['Por que testar a restauração?', 'para ter certeza de que o backup funciona'],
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
                'Faça os exercícios e o laboratório de RAID e backup.',
                'Próxima aula: **compressão de dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
