import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m01.a04',
  resumo:
    'Formulários em HTML: form, label, input e seus tipos, validação nativa, botões, select, textarea e acessibilidade (rótulos, foco, mensagens de erro, navegação por teclado).',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Como a pessoa fala com o site',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cadastro, login, busca, pagamento: tudo isso passa por **formulários**. Um formulário bem feito é **fácil de preencher**, **valida cedo** e **funciona para todos**, inclusive quem usa teclado, leitor de tela ou o celular com uma mão só. O HTML já traz muita coisa pronta (tipos de campo, validação, teclado adequado no celular); o seu trabalho é usar as peças certas e não reinventá-las.',
            },
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<form action="/inscrever" method="post">\n  <label for="email">E-mail</label>\n  <input id="email" name="email" type="email" required autocomplete="email" />\n\n  <button type="submit">Inscrever</button>\n</form>',
              legenda: 'Um formulário mínimo e acessível.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**Todo campo precisa de um `label` associado** (`for` apontando para o `id`). Além de descrever o campo para leitores de tela, o label **aumenta a área de clique**: clicar no texto foca o campo.',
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
          titulo: 'Tipos de campo úteis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Vantagem'],
              linhas: [
                ['`text`', 'texto livre'],
                ['`email`', 'teclado com @ no celular e validação básica'],
                ['`tel`', 'teclado numérico'],
                ['`number`', 'só números, com `min`, `max` e `step`'],
                ['`password`', 'oculta os caracteres'],
                ['`date`', 'seletor de data nativo'],
                ['`checkbox` / `radio`', 'várias opções / uma única opção'],
                ['`file`', 'envio de arquivos'],
                ['`search`', 'campo de busca'],
              ],
              legenda:
                'Mais tipos: `url`, `color`, `range`, `time`. Cada um ajuda o teclado e a validação.',
            },
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<label for="plano">Plano</label>\n<select id="plano" name="plano">\n  <option value="">Escolha</option>\n  <option value="basico">Básico</option>\n  <option value="pro">Pro</option>\n</select>\n\n<label for="msg">Mensagem</label>\n<textarea id="msg" name="msg" rows="4"></textarea>',
              legenda: '`select` para listas fechadas, `textarea` para textos longos.',
            },
          ],
        },
        {
          titulo: 'Validação nativa',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Atributo', 'Valida'],
              linhas: [
                ['`required`', 'campo obrigatório'],
                ['`minlength` / `maxlength`', 'tamanho do texto'],
                ['`min` / `max`', 'limites numéricos ou de data'],
                ['`pattern`', 'expressão regular'],
                ['`type`', 'formato (e-mail, URL)'],
              ],
              legenda:
                'O navegador mostra a mensagem e impede o envio. É o primeiro filtro, mas **nunca** o único.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Validação no navegador é conveniência, não segurança.** Qualquer pessoa pode contornar o HTML. O servidor **sempre** valida de novo.',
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
          titulo: 'Agrupando e explicando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<fieldset>\n  <legend>Forma de contato preferida</legend>\n  <label><input type="radio" name="contato" value="email" /> E-mail</label>\n  <label><input type="radio" name="contato" value="tel" /> Telefone</label>\n</fieldset>\n\n<label for="senha">Senha</label>\n<input id="senha" type="password" aria-describedby="dica-senha" minlength="8" required />\n<p id="dica-senha">Use pelo menos 8 caracteres.</p>',
              legenda:
                '`fieldset` e `legend` agrupam opções; `aria-describedby` liga a dica ao campo.',
            },
          ],
        },
        {
          titulo: 'Mensagens de erro úteis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ruim', 'Bom'],
              linhas: [
                ['"Campo inválido"', '"Informe um e-mail no formato nome@exemplo.com"'],
                ['erro só em vermelho', 'ícone e texto além da cor'],
                ['erro só no topo da página', 'erro junto ao campo e foco no primeiro erro'],
                ['limpar o formulário após erro', 'manter o que a pessoa digitou'],
              ],
            },
          ],
        },
        {
          titulo: 'Checklist de acessibilidade',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Todo campo tem label', texto: 'Visível, associado e claro.' },
                { titulo: 'Ordem de tabulação lógica', texto: 'Teste só com Tab e Shift+Tab.' },
                {
                  titulo: 'Foco visível',
                  texto: 'Nunca remova o contorno de foco sem substituí-lo.',
                },
                { titulo: 'Agrupe opções relacionadas', texto: '`fieldset` e `legend`.' },
                {
                  titulo: 'Use `autocomplete`',
                  texto: 'Preenche nome, e-mail e endereço e ajuda muita gente.',
                },
                { titulo: 'Teste com leitor de tela', texto: 'NVDA, VoiceOver ou TalkBack.' },
              ],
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
                '**Usar `placeholder` no lugar de `label`.** Some ao digitar, tem contraste fraco e não é um rótulo confiável.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`outline: none` sem alternativa.** Quem navega pelo teclado perde a noção de onde está.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o atributo `name`.** Sem ele, o campo não é enviado ao servidor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Botões sem `type`.** Dentro de um `form`, `button` sem tipo é `submit` e envia sem querer.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados sensíveis:** nunca envie senhas por `GET` (aparecem na URL e nos logs). Use `POST` e HTTPS. Peça só os dados realmente necessários, conforme a **LGPD**.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Formulários são o ponto onde o site vira negócio: cadastro, contato, compra, pedido de suporte. Cada campo desnecessário reduz a taxa de preenchimento, e cada mensagem de erro confusa gera abandono ou chamado no suporte. Por isso equipes de produto medem o **funil do formulário**: quantos começam, quantos terminam e onde desistem. Acessibilidade entra nessa conta também, e é exigência legal em vários contextos, como a Lei Brasileira de Inclusão. Um formulário simples, com rótulos claros, validação gentil e boa navegação por teclado, atende melhor a todos e costuma converter mais.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que acontece ao enviar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando o formulário é enviado, o navegador monta pares **nome=valor** de cada campo com `name`, codifica-os e envia ao endereço de `action` pelo método escolhido. Com `GET` eles vão na URL; com `POST`, no corpo da requisição. Aplicativos modernos costumam interceptar o evento `submit` com JavaScript, enviar os dados com `fetch` e atualizar a tela sem recarregar, mas a base continua a mesma: campos com nome, validação e um servidor que confere tudo.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Peça o mínimo de informação possível.',
                'Valide no navegador **e** no servidor.',
                'Dê retorno claro de sucesso e erro, sem depender só da cor.',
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
                ['Label', 'sempre, ligado por `for` e `id`'],
                ['Tipos', 'email, tel, number, date, etc. melhoram teclado e validação'],
                ['Validação', '`required`, `pattern`, `min`, `max`; servidor valida de novo'],
                ['`name`', 'sem ele o campo não é enviado'],
                ['Foco', 'nunca remover sem substituto'],
                ['POST x GET', 'dados sensíveis só por POST'],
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
                ['Por que label e não placeholder?', 'placeholder some e não é rótulo confiável'],
                ['Para que serve o `name`?', 'identifica o dado enviado ao servidor'],
                ['A validação do HTML basta?', 'não; o servidor deve validar também'],
                ['Qual atributo ajuda a preencher endereço automaticamente?', '`autocomplete`'],
                ['Como agrupar opções de rádio?', '`fieldset` com `legend`'],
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
                'Próxima aula: **Projeto: seu portfólio e como publicar**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
