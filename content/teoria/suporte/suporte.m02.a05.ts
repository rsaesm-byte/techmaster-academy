import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m02.a05',
  resumo:
    'Certificados digitais no suporte: chaves pública e privada, autoridade certificadora, cadeia de confiança, certificados de usuário e de computador, ICP-Brasil, token e A1 e A3, repositório do Windows, expiração e erros de HTTPS.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Identidade digital com prova matemática',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **certificado digital** é um documento eletrônico que **liga uma identidade** (pessoa, computador, site) a uma **chave pública**, assinado por uma **autoridade certificadora (AC)** confiável. Ele permite três coisas: **autenticar** (provar quem você é), **assinar** documentos (provar autoria e integridade) e **cifrar** a comunicação (como no HTTPS). No suporte, aparecem em acessos a sistemas, assinatura de documentos, VPN, Wi-Fi corporativo e erros de segurança em navegadores.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **documento de identidade com selo de cartório**: o cartório (AC) confirmou quem é o titular, e qualquer pessoa pode verificar o selo sem precisar conhecer o titular. Se o selo for falso ou estiver vencido, o documento não vale.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Uso', 'Exemplo'],
              linhas: [
                [
                  'Certificado de **usuário**',
                  'autenticação e assinatura',
                  'assinar um PDF, entrar em um sistema que exige certificado',
                ],
                [
                  'Certificado de **computador**',
                  'identificar a máquina',
                  'VPN, Wi-Fi corporativo (802.1X)',
                ],
                ['Certificado de **servidor / site**', 'HTTPS', 'cadeado do navegador'],
                [
                  'Certificado de **raiz / intermediária**',
                  'base da confiança',
                  'AC que assina os demais',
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
          titulo: 'Chaves e assinatura',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Par de chaves:   PÚBLICA (pode ser divulgada)   +   PRIVADA (só o titular tem)\n\nAssinar:   documento → [hash] → cifrar o hash com a chave PRIVADA → assinatura\nVerificar: qualquer pessoa usa a chave PÚBLICA do certificado para conferir a assinatura\n           → prova que o titular assinou e que o documento não foi alterado\n\nCifrar para alguém: usa a chave PÚBLICA dele; só a chave PRIVADA dele decifra.',
              legenda:
                'A **chave privada** é o segredo: quem a possui, "é" o titular. Por isso ela deve ser protegida (token, cartão, PIN, TPM).',
            },
          ],
        },
        {
          titulo: 'Cadeia de confiança',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'AC Raiz (confiada pelo sistema)\n   └── AC Intermediária\n         └── Certificado do site / pessoa\n\nO navegador valida: assinatura de cada elo, validade (datas), nome do site,\nrevogação (CRL/OCSP) e se a raiz está no repositório de confiança.',
              legenda: 'Se **qualquer elo** falha, aparece o erro de certificado.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Mensagem comum', 'Causa'],
              linhas: [
                [
                  '"Certificado expirado"',
                  'fora do prazo de validade (ou **data do computador errada**)',
                ],
                [
                  '"Nome não corresponde"',
                  'acessou por um nome diferente do que consta no certificado',
                ],
                ['"AC não confiável"', 'a raiz/intermediária não está instalada no computador'],
                [
                  '"Certificado revogado"',
                  'foi cancelado antes do vencimento (perda, desligamento)',
                ],
                [
                  '"Conexão não é segura" em site interno',
                  'certificado da AC interna não instalado nesta máquina',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Certificados no Brasil e formas de armazenamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Modelo', 'Característica'],
              linhas: [
                [
                  'ICP-Brasil e-CPF / e-CNPJ',
                  'certificado com validade jurídica, emitido por ACs credenciadas',
                ],
                [
                  'A1',
                  'arquivo no computador (`.pfx`), validade de 1 ano, mais fácil de copiar (e perder)',
                ],
                [
                  'A3',
                  'em **token** ou **cartão** com PIN, a chave privada não sai do dispositivo',
                ],
                [
                  'Certificado corporativo (AC interna)',
                  'emitido automaticamente a computadores e usuários do domínio',
                ],
              ],
              legenda:
                'No Windows, os certificados ficam nos **repositórios** (`certmgr.msc` para usuário; `certlm.msc` para o computador).',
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
          titulo: 'Erro de certificado no navegador: roteiro',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Leia a mensagem completa',
                  texto: 'Expirado, nome diferente, não confiável ou revogado?',
                },
                {
                  titulo: 'Verifique a data e a hora do computador',
                  texto: 'Hora errada é uma causa muito comum de "expirado".',
                },
                {
                  titulo: 'Confirme o endereço usado',
                  texto: 'Acesse pelo nome oficial do sistema, não por IP ou apelido.',
                },
                {
                  titulo: 'Veja o certificado no navegador',
                  texto: 'Emissor, validade, nome (SAN) e cadeia.',
                },
                {
                  titulo: 'Compare com outro computador',
                  texto: 'Se funciona lá, falta uma AC no repositório desta máquina.',
                },
                {
                  titulo: 'Instale o que falta pelo meio oficial',
                  texto:
                    'AC interna via política/GPO ou ferramenta de gestão, nunca de fontes aleatórias.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Certificado de usuário: instalar e testar',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Receba o arquivo ou o token por canal seguro',
                  texto: 'Senha e arquivo em canais separados.',
                },
                {
                  titulo: 'Instale no repositório correto',
                  texto: 'Pessoal do usuário; marque como **não exportável** quando possível.',
                },
                {
                  titulo: 'Proteja a chave',
                  texto: 'PIN, senha forte e, se for A3, o token conectado só quando necessário.',
                },
                {
                  titulo: 'Teste o uso',
                  texto:
                    'Assinar um documento de teste ou acessar o sistema que exige o certificado.',
                },
                {
                  titulo: 'Registre a validade',
                  texto: 'Calendário de renovação com antecedência.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Acesso remoto: instalação em máquinas de outros',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando o certificado precisa ser instalado na máquina de um colaborador por acesso remoto (ferramentas de gestão autorizadas da empresa), o analista deve: **confirmar o chamado e a identidade**, informar o que fará, usar o **menor privilégio** necessário, **não copiar** o arquivo para locais compartilhados, **remover** cópias temporárias ao fim e **registrar** a instalação. A senha do certificado pertence ao usuário e é informada por ele ou por canal separado.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Certificados estão por trás de muita coisa "invisível": HTTPS, VPN, Wi-Fi corporativo, assinatura de documentos, e-mail seguro, acesso a sistemas do governo. Quem entende **cadeia de confiança, validade e armazenamento** resolve rapidamente a maioria dos erros e evita práticas perigosas, como instalar certificados de origem desconhecida ou compartilhar arquivos `.pfx` por e-mail.',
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
                '**Clicar em "continuar mesmo assim"** diante de erros de certificado: pode ser um ataque de interceptação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Compartilhar o `.pfx` e a senha juntos** ou por e-mail comum.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Instalar uma AC raiz desconhecida:** quem controla a raiz pode interceptar qualquer site.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Certificado vencendo sem aviso:** sistemas e integrações param.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Exportar a chave privada** quando não é necessário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Deixar o token conectado e o PIN anotado** junto do equipamento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar a hora/data do computador** ao diagnosticar.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Perda ou desligamento:** certificado de pessoa que saiu da empresa ou token extraviado deve ser **revogado**, e o fato, comunicado à segurança.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um sistema de notas fiscais passou a rejeitar a assinatura de um grupo de usuários numa segunda-feira. A causa: o **certificado A1 da empresa expirara no fim de semana**, e ninguém controlava a data. Como a renovação exigia o titular legal e prazos de emissão, o sistema ficou dois dias parado. Desde então, a empresa mantém uma **lista de certificados com datas de vencimento** e alertas 60, 30 e 7 dias antes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: revogação e transparência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um certificado pode ser **revogado** antes de vencer (chave comprometida, titular desligado). A verificação ocorre por **CRL** (lista de certificados revogados, publicada pela AC) ou por **OCSP** (consulta online do estado de um certificado). Para sites públicos, existem registros de **Certificate Transparency**, que publicam todos os certificados emitidos, permitindo detectar emissões indevidas. O **HSTS** e o *pinning* reduzem ataques de downgrade. Na prática do suporte, saber que a validação envolve **vários itens** (assinatura, data, nome, revogação, cadeia) ajuda a interpretar e a explicar qualquer erro.',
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
                ['Certificado', 'liga identidade e chave pública, assinado por uma AC'],
                ['Chave privada', 'segredo; proteger sempre'],
                ['Cadeia de confiança', 'raiz → intermediária → certificado'],
                ['A1 x A3', 'arquivo x token/cartão'],
                ['Erros comuns', 'expirado, nome, AC não confiável, revogado'],
                ['Boas práticas', 'canal seguro, não exportar, controlar validade'],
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
                ['O que a AC faz?', 'garante a identidade do titular, assinando o certificado'],
                [
                  'Qual a diferença entre A1 e A3?',
                  'A1 fica em arquivo no computador; A3 fica em token ou cartão com PIN',
                ],
                [
                  'Por que a data do computador importa?',
                  'um relógio errado faz o certificado parecer expirado',
                ],
                [
                  'O que fazer com um erro de AC não confiável em site interno?',
                  'instalar a AC interna pelos meios oficiais',
                ],
                [
                  'O que fazer ao desligar quem tinha certificado?',
                  'revogar e comunicar à segurança',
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
                'Próxima aula: **Microsoft Office 2013 a 2024: versões, ativação e conflitos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
