import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m02.a04',
  resumo:
    'Notebooks corporativos Dell, Asus, HP e Lenovo: BIOS e UEFI, boot, Secure Boot, TPM, criptografia BitLocker, imagem padrão, drivers, entrada no domínio, garantia, inventário e formatação segura com backup.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do equipamento ao colaborador',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um notebook novo (ou reformatado) precisa passar por um **ciclo padronizado** antes de ser entregue: conferir hardware, ajustar **firmware (BIOS/UEFI)**, instalar a **imagem corporativa** (sistema, drivers e programas), **ingressar no domínio**, aplicar **criptografia** e registrar no inventário. Fabricantes diferentes (Dell, HP, Lenovo, Asus) têm teclas, menus e ferramentas próprios, mas os **conceitos** são os mesmos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **preparação de um carro de frota**: revisão mecânica (hardware), configuração padrão (imagem), placa e documento (domínio e inventário), seguro (criptografia) e checklist de entrega assinado.',
            },
            {
              tipo: 'tabela',
              cabecalho: [
                'Fabricante (exemplos típicos)',
                'Menu de boot / BIOS',
                'Ferramenta de suporte',
              ],
              linhas: [
                ['Dell', 'F12 (boot) / F2 (BIOS)', 'SupportAssist, Dell Command'],
                [
                  'HP',
                  'F9 (boot) / F10 (BIOS) / Esc (menu)',
                  'HP Support Assistant, HP Image Assistant',
                ],
                [
                  'Lenovo',
                  'F12 (boot) / F1 ou F2 (BIOS) / Enter (menu)',
                  'Lenovo Vantage, Commercial Vantage',
                ],
                ['Asus', 'F8 ou Esc (boot) / F2 ou Del (BIOS)', 'MyASUS'],
              ],
              legenda:
                'As teclas variam por modelo e geração; confirme na tela inicial ou no manual do equipamento.',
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
          titulo: 'Firmware e segurança de inicialização',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Função'],
              linhas: [
                [
                  'BIOS/UEFI',
                  'firmware que inicia o hardware e carrega o sistema; configurações de boot, virtualização, senha',
                ],
                [
                  'Modo UEFI x Legacy',
                  'UEFI é o padrão moderno (com Secure Boot); Legacy é o antigo (MBR)',
                ],
                ['Secure Boot', 'só permite carregar sistemas e drivers assinados'],
                [
                  'TPM',
                  'chip de segurança que guarda chaves (usado pelo BitLocker e Windows Hello)',
                ],
                [
                  'Senha de BIOS/Supervisor',
                  'impede alterações no boot por pessoas não autorizadas',
                ],
                [
                  'Virtualização (VT-x/AMD-V)',
                  'necessária para máquinas virtuais e alguns recursos de segurança',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Mudar entre **UEFI e Legacy** ou desativar o **Secure Boot** afeta a inicialização e a criptografia. Faça apenas com procedimento e autorização.',
            },
          ],
        },
        {
          titulo: 'Criptografia de disco (BitLocker)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **BitLocker** criptografa o disco: se o notebook for roubado, os dados ficam ilegíveis. A chave fica protegida pelo TPM, e uma **chave de recuperação** é armazenada com segurança (no AD ou na nuvem). Mudanças de hardware ou de BIOS podem exigir essa chave na próxima inicialização. **Sem a chave, os dados são irrecuperáveis.**',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Reação'],
              linhas: [
                [
                  'Tela pede a chave de recuperação',
                  'validar a identidade e fornecer a chave pelo procedimento',
                ],
                [
                  'Após atualização de BIOS',
                  'pode pedir a chave; suspender o BitLocker antes é a prática',
                ],
                ['Troca de placa-mãe', 'o TPM muda; precisa da chave de recuperação'],
                ['Equipamento em reuso', 'redefinir e recriptografar conforme a política'],
              ],
            },
          ],
        },
        {
          titulo: 'Imagem, drivers e domínio',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **imagem corporativa** é uma instalação padrão do Windows já com políticas, antivírus, agentes de gestão e programas básicos. Pode ser aplicada por **rede (PXE)**, por **pendrive** ou por **provisionamento moderno (Autopilot)**. Os **drivers** devem ser os homologados do modelo; depois a máquina é **ingressada no domínio** (ou no Microsoft Entra ID), com **nome padronizado** e na **OU** correta.',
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
          titulo: 'Checklist de preparação de notebook',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Receber e conferir',
                  texto: 'Modelo, número de série, patrimônio, acessórios, estado físico.',
                },
                {
                  titulo: 'Atualizar firmware com critério',
                  texto: 'Versão homologada da BIOS; BitLocker suspenso se necessário.',
                },
                {
                  titulo: 'Configurar BIOS',
                  texto:
                    'UEFI, Secure Boot ativo, TPM habilitado, senha de supervisor, ordem de boot.',
                },
                {
                  titulo: 'Aplicar a imagem',
                  texto: 'Pela ferramenta oficial; conferir idioma, teclado e fuso horário.',
                },
                {
                  titulo: 'Ingressar no domínio',
                  texto: 'Nome padronizado e OU correta; reiniciar e validar logon.',
                },
                {
                  titulo: 'Aplicar políticas e criptografia',
                  texto: '`gpupdate`, BitLocker ativo e chave de recuperação salva.',
                },
                {
                  titulo: 'Registrar no inventário',
                  texto: 'Série, patrimônio, usuário, data, responsável.',
                },
                {
                  titulo: 'Entregar e orientar',
                  texto: 'Termo de entrega, orientações de segurança e de uso.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Formatação segura: antes e depois',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Antes', 'Depois'],
              linhas: [
                [
                  'Confirmar quem autorizou',
                  'validar a instalação (domínio, políticas, antivírus)',
                ],
                [
                  'Backup dos dados do usuário (pastas autorizadas)',
                  'restaurar os dados e conferir com o usuário',
                ],
                [
                  'Anotar licenças e programas instalados',
                  'reinstalar o que for padrão; pedir o restante por requisição',
                ],
                ['Garantir a chave de recuperação do BitLocker', 'registrar a ação no chamado'],
                [
                  'Verificar se o equipamento é da empresa',
                  'confirmar que está na OU e no inventário corretos',
                ],
              ],
              legenda:
                'Em equipamentos com **dados sensíveis**, siga a política de **descarte seguro** (apagamento certificado).',
            },
          ],
        },
        {
          titulo: 'Problemas de boot comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Possíveis causas', 'Primeiro passo'],
              linhas: [
                [
                  '"No bootable device"',
                  'ordem de boot errada, disco não detectado, imagem corrompida',
                  'verificar a BIOS e se o disco aparece',
                ],
                [
                  'Pede a chave de recuperação do BitLocker',
                  'mudança de hardware/BIOS, atualização',
                  'validar e fornecer a chave',
                ],
                [
                  'Loop de reparo automático',
                  'arquivos de sistema corrompidos, atualização que falhou',
                  'ferramentas de recuperação; avaliar a reinstalação',
                ],
                [
                  'Tela azul recorrente',
                  'driver, memória, disco',
                  'ver o código e eventos; testar a memória/disco',
                ],
                [
                  'Bateria "conectada, sem carregar"',
                  'carregador não original, bateria degradada, configuração de potência',
                  'testar com carregador homologado; diagnóstico do fabricante',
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
                'A preparação padronizada de equipamentos é um trabalho que combina **hardware, firmware, imagem, segurança e processo**. Um notebook entregue sem criptografia, sem domínio ou sem registro no inventário é um **risco** para a empresa. Dominar o ciclo completo, e conhecer as particularidades de cada fabricante, torna o atendimento de campo e de bancada previsível e seguro.',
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
              texto: '**Formatar sem backup e sem autorização:** perda de dados irreversível.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Perder a chave de recuperação do BitLocker:** o disco fica inacessível.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Atualizar BIOS com bateria baixa ou sem o carregador:** pode inutilizar a placa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Desativar Secure Boot ou TPM** "para funcionar": reduz a segurança e pode quebrar políticas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Instalar drivers genéricos** de sites não confiáveis: instabilidade e risco de malware.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Nome do computador fora do padrão ou OU errada:** políticas e programas não chegam.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Entregar sem registrar no inventário:** equipamento "invisível" para auditoria e garantia.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Garantia:** abrir o equipamento ou trocar peças por conta própria pode invalidá-la. Siga o processo do fabricante e do contrato.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um lote de notebooks recém-chegados começou a pedir a chave de recuperação do BitLocker após uma atualização de BIOS aplicada em massa. Não havia procedimento de **suspender a proteção** antes da atualização, e as chaves de alguns equipamentos não tinham sido gravadas no AD. Foi preciso um mutirão para recuperar as chaves e reinstalar três máquinas. A prática passou a ser: **chave de recuperação salva e conferida antes de qualquer mudança de firmware**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: UEFI, GPT e a cadeia de confiança',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em equipamentos modernos, o **UEFI** carrega um *bootloader* de uma partição **EFI** em um disco **GPT**, verificando a assinatura de cada etapa (**Secure Boot**): firmware → bootloader → kernel do Windows → drivers. Essa **cadeia de confiança** impede que código malicioso entre antes do sistema. O **TPM** complementa medindo o estado de inicialização (*measured boot*) e liberando as chaves do BitLocker só se a sequência estiver íntegra. É por isso que alterações de BIOS ou do boot fazem o disco pedir a chave de recuperação: o sistema não pode mais garantir que o ambiente é o original.',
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
                ['BIOS/UEFI', 'configuração do firmware, Secure Boot, TPM'],
                ['BitLocker', 'criptografa o disco; guarde a chave de recuperação'],
                ['Imagem', 'instalação padrão corporativa'],
                ['Domínio e OU', 'nome padronizado e OU correta'],
                ['Inventário', 'série, patrimônio e usuário registrados'],
                ['Formatação', 'com backup, autorização e registro'],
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
                  'Para que serve o TPM?',
                  'guardar chaves e apoiar a criptografia e a integridade do boot',
                ],
                [
                  'O que fazer antes de atualizar a BIOS com BitLocker ativo?',
                  'suspender o BitLocker e garantir a chave de recuperação',
                ],
                [
                  'O que acontece se o computador ficar na OU errada?',
                  'recebe políticas e programas incorretos',
                ],
                [
                  'Por que registrar o equipamento no inventário?',
                  'para auditoria, garantia e controle',
                ],
                [
                  'O que sempre se faz antes de formatar?',
                  'backup autorizado e conferência das licenças',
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
                'Próxima aula: **Certificados digitais no dia a dia**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
