import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd16 = montar({
  id: 'suporte.m04.a01',
  titulo: 'Impressão e periféricos',
  objetivo:
    'Diagnosticar problemas de fila de impressão, drivers, portas e periféricos USB e docks.',
  pre: ['suporte.m03.a05'],
  min: 30,
  diag: mc(
    'Qual serviço do Windows gerencia a fila de impressão?',
    'Spooler de impressão',
    [
      ['Serviço de Atualização do Windows', 'Atualiza o sistema, não imprime.'],
      ['Serviço de Hora do Windows', 'Sincroniza o relógio.'],
    ],
    'Reiniciar o spooler resolve filas travadas.',
    0,
  ),
  simples: {
    titulo: 'A fila que não anda',
    texto:
      '**Como a impressão funciona:** aplicativo → **driver** → **spooler** → porta/servidor de impressão → impressora.\n\n**Tipos:**\n- **Impressora local (USB):** driver no PC.\n- **Impressora de rede (IP):** porta TCP/IP, geralmente **9100** (RAW), 515 (LPD) ou 631 (IPP).\n- **Servidor de impressão:** a impressora é compartilhada (`\\\\servidor\\\\impressora`), com drivers distribuídos.\n\n**Problemas comuns:**\n- **Fila travada:** reinicie o spooler (`Restart-Service Spooler`) e limpe `C:\\Windows\\System32\\spool\\PRINTERS`.\n- **Driver errado ou corrompido:** reinstale o driver correto da marca e modelo.\n- **Impressora offline:** rede, IP mudou, porta errada.\n- **Sem permissão:** grupo no AD ou política de mapeamento.\n- **Qualidade ruim:** manutenção física (cabeçote, toner).\n\n**Periféricos:**\n- **USB e docks:** teste outra porta, cabo, driver e atualização de firmware.\n- **Monitores:** cabo, resolução, taxa de atualização.\n- **Headset e câmera:** privacidade do Windows, dispositivo padrão no aplicativo.',
    essencial: 'Do aplicativo à impressora: driver, spooler, porta, rede e permissão.',
    guiado: 'Não imprime:\n1. Fila e spooler.\n2. Driver.\n3. IP e porta.\n4. Permissão.',
    tecnico:
      '**Pacotes de driver** universais simplificam a manutenção. **Pontos de impressão** (Point and Print) exigem políticas de segurança desde as correções do PrintNightmare. **IP fixo** evita que a impressora mude. **Mapeamento por GPO** apresenta a impressora conforme o local. Impressão em **Citrix** depende de drivers e políticas da sessão. **Contadores de toner** e SNMP ajudam a monitorar.',
  },
  analogia: {
    titulo: 'Fila no caixa',
    texto:
      'O spooler é a fila do caixa: se um item trava, ninguém passa. Limpar a fila destrava os demais.',
    limites:
      'A fila do caixa é visível; no spooler, o item travado pode estar escondido em arquivos temporários.',
  },
  demo: {
    titulo: 'Passos de impressão',
    instrucoes: 'Indica o próximo passo da checklist de impressão.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function passo(s) {\n  const ordem = ["fila", "spooler", "driver", "rede", "permissao"];\n  const i = ordem.indexOf(s);\n  return i >= 0 && i < ordem.length - 1 ? ordem[i + 1] : "escalar";\n}\nconsole.log(passo("fila"), passo("driver"), passo("permissao"));',
    },
  },
  tecnica: {
    titulo: 'Checklist de impressão',
    texto:
      '- Fila e spooler.\n- Driver correto.\n- IP e porta (9100, 515, 631).\n- Permissão e mapeamento.',
  },
  diagrama: {
    titulo: 'Impressão travada',
    nos: [
      { forma: 'inicio', texto: 'Documento não imprime' },
      { forma: 'passo', texto: 'Limpar a fila e reiniciar o spooler' },
      { forma: 'decisao', texto: 'Imprimiu?' },
      { forma: 'fim', texto: 'Se não, driver, rede e permissão' },
    ],
    descricao: 'Do mais simples ao mais complexo.',
  },
  exemplo: {
    titulo: 'Reiniciar o spooler',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Stop-Service Spooler\nRemove-Item C:\\Windows\\System32\\spool\\PRINTERS\\* -Force\nStart-Service Spooler',
    },
    comentarios: [
      { linha: 1, texto: 'Para o serviço de impressão.' },
      { linha: 2, texto: 'Limpa os trabalhos travados.' },
      { linha: 3, texto: 'Inicia novamente.' },
    ],
  },
  guiado: [
    prever(
      'Qual porta é muito usada para impressão RAW em rede?',
      'Porta de impressão de rede',
      ['9100'],
      '9100 é a porta RAW padrão.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que usar IP fixo na impressora?',
      'Para que o endereço não mude e a porta continue válida',
      [
        ['Para a impressora imprimir mais rápido', 'Não afeta a velocidade.'],
        ['Para desativar o spooler do Windows', 'Não relaciona.'],
      ],
      'Endereço estável evita impressora offline.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual serviço é reiniciado para destravar a fila?',
      'Serviço de impressão',
      ['spooler', 'print spooler', 'spooler de impressão'],
      'O spooler gerencia a fila.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que verificar quando só um usuário não imprime e outros imprimem?',
      'Driver, mapeamento e permissão do usuário',
      [
        ['Reinstalar o sistema do servidor de impressão', 'Excessivo e sem diagnóstico.'],
        ['Trocar o cabo de rede de todos os usuários', 'Não faz sentido.'],
      ],
      'O escopo aponta o lado do usuário.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva passo(s): receba a etapa atual entre "fila","spooler","driver","rede","permissao" e devolva a próxima; se for a última ou desconhecida devolva "escalar".',
    'function passo(s) {\n  // seu código aqui\n}',
    'function passo(s) {\n  const ordem = ["fila", "spooler", "driver", "rede", "permissao"];\n  const i = ordem.indexOf(s);\n  return i >= 0 && i < ordem.length - 1 ? ordem[i + 1] : "escalar";\n}',
    'passo',
    [
      { argumentos: ['fila'], esperado: 'spooler' },
      { argumentos: ['driver'], esperado: 'rede' },
      { argumentos: ['permissao'], esperado: 'escalar' },
      { argumentos: ['x'], esperado: 'escalar' },
    ],
    ['Use uma lista ordenada.', 'Valide o índice.'],
    'Uma checklist reduz o diagnóstico ao mínimo.',
  ),
  rec: [
    associar(
      'Associe o item ao papel.',
      [
        ['Spooler', 'Gerencia a fila de impressão'],
        ['Driver', 'Traduz o trabalho para a impressora'],
        ['Porta 9100', 'Impressão RAW em rede'],
        ['IPP', 'Impressão pela rede (631)'],
      ],
      'Impressão.',
    ),
    completar(
      'Complete o nome do serviço.',
      'Restart-Service ___',
      [{ aceitas: ['Spooler'], feedback: 'Reinicia o spooler.' }],
      'Sete letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique o caminho de um documento até a impressora e onde ele pode falhar.',
    modelo:
      'O aplicativo envia ao driver, que converte e envia ao spooler; este manda pela porta ou servidor de impressão até a impressora. Pode falhar no driver, na fila travada, na porta ou rede e em permissões.',
    rubrica: ['Citou driver e spooler', 'Citou porta ou rede', 'Citou permissão'],
  },
  resumo: [
    'Aplicativo, driver, spooler, porta, impressora.',
    'Reinicie o spooler.',
    'Porta 9100 é RAW.',
    'IP fixo evita impressora offline.',
  ],
  cards: [
    ['Fila travada?', 'Spooler.'],
    ['Porta RAW?', '9100.'],
    ['Driver errado?', 'Reinstalar.'],
    ['Offline?', 'Rede ou IP.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: portas e IP.',
      'Servidores: servidor de impressão.',
      'Fundamentos da Computação: drivers.',
    ],
    profissional: 'Impressão gera muitos chamados e tem diagnóstico previsível.',
  },
});
