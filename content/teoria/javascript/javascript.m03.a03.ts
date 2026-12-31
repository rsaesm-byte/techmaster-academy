import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m03.a03',
  resumo:
    'Projeto do app de tarefas, parte 3: persistir o estado com localStorage, ler dados com segurança, versionar o formato salvo, conhecer IndexedDB, limites, privacidade e exportação e importação de arquivo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Para não perder tudo ao recarregar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sem persistência, as tarefas somem quando a aba fecha. O navegador oferece **armazenamento local**: dados guardados no próprio aparelho, que sobrevivem a recarregamentos. Como o seu estado já é um objeto simples e serializável, salvar vira **uma linha** (`JSON.stringify`) e carregar, outra (`JSON.parse`). O cuidado está em fazer isso com **segurança**: dados salvos podem estar corrompidos, antigos ou de uma versão diferente do app.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O armazenamento do navegador é como **um caderno que você deixa na gaveta do computador**: persiste, mas só naquele navegador e naquele aparelho; pode ser apagado pela pessoa a qualquer momento, e quem tiver acesso ao aparelho pode lê-lo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'localStorage', texto: 'Pares chave/valor de texto, ~5 MB, síncrono.' },
                { termo: 'sessionStorage', texto: 'Igual, mas some ao fechar a aba.' },
                {
                  termo: 'IndexedDB',
                  texto: 'Banco de dados no navegador: grandes volumes, assíncrono.',
                },
                { termo: 'Versionamento', texto: 'Número que identifica o formato salvo.' },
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
          titulo: 'localStorage na prática',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'localStorage.setItem("tema", "escuro");\nconsole.log(localStorage.getItem("tema"));    // "escuro"\nconsole.log(localStorage.getItem("nada"));    // null\nlocalStorage.removeItem("tema");\nlocalStorage.clear();                         // apaga tudo deste site\n\n// só guarda TEXTO: objetos precisam de JSON\nlocalStorage.setItem("estado", JSON.stringify({ tarefas: [] }));\nconst estado = JSON.parse(localStorage.getItem("estado") ?? "null");',
              legenda: 'Cada site (origem) tem o seu espaço, separado dos demais.',
            },
          ],
        },
        {
          titulo: 'Um módulo de armazenamento seguro',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const CHAVE = "tarefas:v1";\n\nexport function salvar(estado) {\n  try {\n    localStorage.setItem(CHAVE, JSON.stringify(estado));\n    return true;\n  } catch {\n    return false;               // cheio, bloqueado ou modo privado\n  }\n}\n\nconst ESTADO_VAZIO = { tarefas: [], filtro: "todas", proximoId: 1 };\n\nexport function carregar() {\n  try {\n    const bruto = localStorage.getItem(CHAVE);\n    if (!bruto) return ESTADO_VAZIO;\n    const dado = JSON.parse(bruto);\n    return validar(dado) ? dado : ESTADO_VAZIO;\n  } catch {\n    return ESTADO_VAZIO;\n  }\n}\n\nfunction validar(d) {\n  return (\n    d && Array.isArray(d.tarefas) && typeof d.proximoId === "number" &&\n    d.tarefas.every((t) => typeof t.id === "number" && typeof t.titulo === "string" && typeof t.feita === "boolean")\n  );\n}',
              legenda:
                'Tudo dentro de `try/catch`, com validação da **forma** dos dados e um padrão seguro quando algo estiver errado.',
            },
          ],
        },
        {
          titulo: 'Comparando as opções',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Opção', 'Capacidade', 'Uso ideal'],
              linhas: [
                ['localStorage', '~5 MB, texto, síncrono', 'preferências e estados pequenos'],
                ['sessionStorage', '~5 MB, dura a aba', 'dados temporários do fluxo'],
                [
                  'IndexedDB',
                  'centenas de MB ou mais, assíncrono, indexado',
                  'dados grandes e offline (via Dexie)',
                ],
                ['Cookies', '~4 KB, enviados ao servidor', 'sessão de login (HttpOnly, Secure)'],
                ['Cache API / Service Worker', 'arquivos', 'funcionamento offline'],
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
          titulo: 'Salvando a cada mudança',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'import { carregar, salvar } from "./armazenamento.js";\n\nlet estado = carregar();\n\nfunction aplicar(novo) {\n  estado = novo;\n  salvar(estado);\n  renderizar(estado);\n}\n\nrenderizar(estado);',
              legenda:
                'O ponto único `aplicar` (da aula anterior) agora também salva. Uma linha, e o app persiste.',
            },
          ],
        },
        {
          titulo: 'Migrando versões',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const CHAVE = "tarefas";\n\nfunction migrar(dado) {\n  if (!dado.versao) {\n    // v0 -> v1: "titulo" passa a ser obrigatório e ganha "criadaEm"\n    dado = {\n      ...dado,\n      versao: 1,\n      tarefas: dado.tarefas.map((t) => ({ criadaEm: new Date(0).toISOString(), ...t })),\n    };\n  }\n  return dado;\n}',
              legenda:
                'Guarde um número de **versão** junto dos dados. Ao evoluir o formato, escreva uma migração: usuários antigos não perdem nada.',
            },
          ],
        },
        {
          titulo: 'Exportar e importar um arquivo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function exportar(estado) {\n  const blob = new Blob([JSON.stringify(estado, null, 2)], { type: "application/json" });\n  const url = URL.createObjectURL(blob);\n  const a = Object.assign(document.createElement("a"), { href: url, download: "tarefas.json" });\n  a.click();\n  URL.revokeObjectURL(url);\n}\n\nasync function importar(arquivo) {\n  const dado = JSON.parse(await arquivo.text());\n  if (!validar(dado)) throw new Error("Arquivo inválido");\n  return dado;\n}',
              legenda:
                'Dar à pessoa um **backup em arquivo** é uma ótima funcionalidade: o dado é dela, e o navegador pode apagar o armazenamento local.',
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
                '**Confiar no que foi lido.** `JSON.parse(localStorage.getItem(...))` pode falhar ou trazer dados de outra versão. Sempre use `try/catch` e valide a forma.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Guardar dados sensíveis.** Senhas, tokens de acesso e dados pessoais **não** devem ir para `localStorage`: qualquer script da página (inclusive um injetado via XSS) pode lê-lo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer que `getItem` devolve `null`** quando a chave não existe, e `JSON.parse(null)` devolve `null`, não um erro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Assumir que sempre funciona.** O armazenamento pode estar cheio, bloqueado (modo privado, políticas) ou apagado. `setItem` lança exceção quando excede o limite.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Privacidade (LGPD):** dados pessoais guardados no aparelho continuam sendo responsabilidade de quem desenvolve. Guarde o mínimo necessário, informe a pessoa e ofereça um jeito de apagar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: síncrono, origem e sincronização',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '`localStorage` é **síncrono**: cada leitura ou escrita bloqueia a thread. Para poucos KB é imperceptível; para grandes volumes é um problema, e por isso existe o **IndexedDB**, que é assíncrono (bibliotecas como **Dexie** deixam seu uso simples). O armazenamento é separado por **origem** (protocolo + domínio + porta), e dispara o evento `storage` em **outras abas** do mesmo site, o que permite sincronizar abas. Já a sincronização **entre aparelhos** exige um servidor ou um serviço em nuvem, o que muda o projeto para um novo nível de requisitos de segurança e de autenticação.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Isole o acesso ao armazenamento em um módulo (trocar localStorage por IndexedDB fica fácil).',
                'Valide e versione o que salva.',
                'Ofereça exportar e importar.',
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
                ['localStorage', 'texto, ~5 MB, por origem, síncrono'],
                ['Salvar', 'JSON.stringify dentro de try/catch'],
                ['Carregar', 'JSON.parse + validar + valor padrão'],
                ['Versão', 'campo de versão e migrações'],
                ['Segurança', 'nada de senhas ou tokens'],
                ['Backup', 'exportar e importar arquivo'],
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
                ['localStorage guarda objetos?', 'não, só texto: use JSON'],
                ['O que getItem devolve se a chave não existe?', 'null'],
                ['Por que não guardar tokens lá?', 'qualquer script da página pode ler'],
                ['Para que serve a versão dos dados?', 'migrar formatos antigos sem perder dados'],
                ['Quando usar IndexedDB?', 'dados grandes ou acesso assíncrono'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios.', 'Próxima aula: **consumindo uma API**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
