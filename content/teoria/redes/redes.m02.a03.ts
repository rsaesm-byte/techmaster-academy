import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redes.m02.a03',
  resumo:
    'HTTPS e TLS: criptografia simétrica e assimétrica, certificados e autoridades certificadoras, cadeia de confiança, handshake, erros comuns de certificado, HSTS e como inspecionar e renovar certificados.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O cadeado do navegador',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **HTTPS** é o HTTP **dentro de uma conexão protegida pelo TLS** (*Transport Layer Security*). O TLS garante três coisas: **confidencialidade** (ninguém no caminho lê o conteúdo), **integridade** (ninguém altera sem ser notado) e **autenticidade** (você está falando com o servidor verdadeiro, e não com um impostor). O cadeado do navegador sinaliza que o certificado do site foi validado e que a conexão está criptografada.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **envelope lacrado com a assinatura de um cartório reconhecido**: o lacre garante que ninguém abriu (integridade e confidencialidade), e o reconhecimento de firma garante que o remetente é quem diz ser (autenticidade).',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Certificado',
                  texto: 'Documento digital que liga um domínio a uma chave pública.',
                },
                {
                  termo: 'CA (autoridade certificadora)',
                  texto: 'Entidade confiável que assina certificados.',
                },
                {
                  termo: 'Cadeia de confiança',
                  texto: 'Certificado do site → intermediária → raiz confiada pelo sistema.',
                },
                {
                  termo: 'Chave pública / privada',
                  texto: 'Par de chaves: a pública se divulga; a privada nunca sai do servidor.',
                },
                {
                  termo: 'Chave de sessão',
                  texto: 'Chave simétrica temporária que protege a conversa.',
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
          titulo: 'Dois tipos de criptografia, trabalhando juntos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Simétrica', 'Assimétrica'],
              linhas: [
                ['chaves', 'uma só, compartilhada', 'par: pública e privada'],
                ['velocidade', 'muito rápida', 'lenta'],
                [
                  'problema',
                  'como combinar a chave com segurança?',
                  'não precisa combinar segredo antes',
                ],
                ['exemplos', 'AES, ChaCha20', 'RSA, ECDSA, ECDH'],
                [
                  'uso no TLS',
                  '**criptografa os dados** da sessão',
                  '**autentica** e **combina** a chave de sessão',
                ],
              ],
              legenda:
                'O TLS usa a criptografia assimétrica só no começo, para chegar a uma chave simétrica compartilhada, e depois usa a simétrica, bem mais rápida.',
            },
          ],
        },
        {
          titulo: 'O aperto de mãos (TLS 1.3 simplificado)',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'O cliente diz "olá"',
                  texto: 'Envia as versões e cifras que suporta e sua parte da troca de chaves.',
                },
                {
                  titulo: 'O servidor responde',
                  texto:
                    'Escolhe os parâmetros, envia sua parte da troca de chaves e o **certificado**.',
                },
                {
                  titulo: 'O cliente valida o certificado',
                  texto: 'Confere a assinatura, a cadeia, a validade e se o nome do site coincide.',
                },
                {
                  titulo: 'Ambos calculam a mesma chave de sessão',
                  texto: 'Sem nunca enviá-la pela rede.',
                },
                {
                  titulo: 'A conversa segue criptografada',
                  texto: 'Requisições HTTP viajam protegidas.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'O que o navegador confere em um certificado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Verificação', 'Falha típica'],
              linhas: [
                [
                  'assinado por uma CA confiável (cadeia completa)',
                  '"autoridade desconhecida", servidor sem a intermediária',
                ],
                ['dentro da validade', '"certificado expirado"'],
                ['nome do site presente no certificado (SAN)', '"nome não confere"'],
                ['não revogado', '"certificado revogado"'],
                [
                  'relógio do computador correto',
                  'data errada gera "expirado" ou "ainda não válido"',
                ],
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
          titulo: 'Inspecionando certificados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# Mostra o certificado do servidor: emissor, validade, nomes\nopenssl s_client -connect www.exemplo.com:443 -servername www.exemplo.com </dev/null 2>/dev/null \\\n  | openssl x509 -noout -subject -issuer -dates -ext subjectAltName\n\ncurl -vI https://www.exemplo.com 2>&1 | grep -iE "SSL|TLS|subject|expire|issuer"',
              legenda:
                '`-servername` informa o nome do site (SNI), necessário em servidores que hospedam vários domínios.',
            },
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Certificados instalados no repositório do computador (Windows)\nGet-ChildItem Cert:\\LocalMachine\\My | Select-Object Subject, NotAfter, Thumbprint\n\n# Certificados que vencem em 30 dias\nGet-ChildItem Cert:\\LocalMachine\\My | Where-Object { $_.NotAfter -lt (Get-Date).AddDays(30) }',
              legenda:
                'No ambiente corporativo, instalar certificados de usuários e de máquinas é rotina do suporte; confira sempre validade e o repositório correto.',
            },
          ],
        },
        {
          titulo: 'Erros de certificado: como agir',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Mensagem', 'Causa mais provável', 'Ação'],
              linhas: [
                [
                  'conexão não é particular / expirado',
                  'certificado vencido, ou relógio errado',
                  'confira a data do computador; avise o responsável pelo site',
                ],
                ['nome não confere', 'acessou por IP ou outro nome', 'use o nome do certificado'],
                [
                  'autoridade desconhecida',
                  'CA corporativa não instalada no dispositivo',
                  'instalar a raiz corporativa (com aprovação)',
                ],
                [
                  'cadeia incompleta',
                  'servidor sem o certificado intermediário',
                  'corrigir no servidor',
                ],
                [
                  'inspeção HTTPS do firewall',
                  'a empresa substitui o certificado para inspecionar o tráfego',
                  'normal em redes com proxy; a CA da empresa precisa estar instalada',
                ],
              ],
              legenda:
                'Nunca oriente um usuário a "continuar mesmo assim" em um site que pede senha ou dados sensíveis.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Certificados vencidos derrubam sistemas inteiros em horários inconvenientes: o primeiro sintoma costuma ser "erro de conexão segura" em todos os usuários ao mesmo tempo. Boas equipes mantêm um **inventário com datas de vencimento**, alertas com 30 e 15 dias de antecedência e, quando possível, renovação automática (como o protocolo ACME). Para o suporte, saber visualizar o certificado no navegador (clique no cadeado, "certificado") e ler emissor, validade e nomes já resolve boa parte dos chamados.',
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
                '**Desativar a validação de certificado** em scripts (`-k`, `verify=False`, `-SkipCertificateCheck`): remove justamente a proteção contra impostores.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Achar que o cadeado significa "site confiável":** significa conexão criptografada com o dono do domínio; sites de golpe também têm HTTPS.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer a data de vencimento**: o erro vai ocorrer sempre no pior momento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Guardar a chave privada em lugar inseguro** ou compartilhá-la por e-mail: quem a tiver pode se passar pelo servidor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Versões antigas (SSL 3, TLS 1.0 e 1.1)** habilitadas: vulneráveis; mantenha TLS 1.2 e 1.3.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Certificado autoassinado** serve para testes, mas ninguém o valida; em produção, use uma CA (pública ou interna).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na segunda de manhã, o portal interno exibe "sua conexão não é particular" para todos. O cadeado revela que o certificado venceu no sábado. A equipe renova o certificado, instala no servidor e reinicia o serviço; os navegadores, ao reconectar, confiam de novo. Depois, cria-se uma tarefa que verifica a data de todos os certificados dos sistemas e avisa com 30 dias de antecedência, para que a história não se repita.',
            },
          ],
        },
        {
          titulo: 'Por dentro: HSTS, SNI e certificate transparency',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **HSTS** é um cabeçalho com que o servidor diz ao navegador "nunca mais fale comigo sem HTTPS", evitando ataques de rebaixamento. O **SNI** (indicação do nome do servidor) permite hospedar centenas de sites com certificados diferentes no mesmo IP, pois o cliente informa o nome desejado no começo do aperto de mãos. E os **logs de transparência de certificados** são registros públicos, em que as CAs lançam todo certificado emitido; isso permite que um dono de domínio detecte se alguém conseguiu um certificado indevido para o seu nome.',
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
                ['TLS', 'confidencialidade, integridade e autenticidade'],
                ['Certificado', 'liga domínio a chave pública'],
                ['Cadeia', 'site → intermediária → raiz'],
                ['Chave de sessão', 'simétrica, combinada no handshake'],
                ['Erro comum', 'vencido, nome ou cadeia'],
                ['Evite', 'desativar a validação'],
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
                ['O que o TLS garante?', 'confidencialidade, integridade e autenticidade'],
                [
                  'Para que serve a CA?',
                  'assinar certificados, garantindo quem é o dono do domínio',
                ],
                ['Por que usar cripto simétrica nos dados?', 'é muito mais rápida'],
                [
                  'O cadeado garante que o site é honesto?',
                  'não, só que a conexão é segura e com o dono do domínio',
                ],
                [
                  'O que fazer com certificados perto de vencer?',
                  'inventariar, alertar e renovar antes',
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
                'Próxima aula: **VPN e túneis**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
