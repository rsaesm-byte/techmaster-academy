# Abertura 3D e carrossel das abas (WebGL)

## Abertura (`src/features/intro/`)

- Toca **uma vez por sessão** (`sessionStorage: tm-intro-visto`), por cima do app, com ~5 s e botão **Pular abertura** (também Esc/Enter/Espaço).
- Cena em Three.js: rede de 240 nós que se monta numa esfera de dados, o logo "Camadas" em 3D com o ponto de dados descendo pelas três camadas, anéis com "servidores" em aramado e glifos de tecnologia orbitando (`</>`, SQL, TCP/IP, IA, git…).
- No fim, a rede se dissolve e o logo "Camadas" se forma por completo (placa escura com borda em gradiente, três camadas e o ponto de dados), com o título embaixo.
- **Clicar na marca "TechMaster Academy" do cabeçalho toca a abertura de novo**, mesmo com "reduzir movimento".
- Não toca (sozinha) com "reduzir movimento" (preferência do app ou do sistema), em automação (`navigator.webdriver`) ou se o WebGL falhar; nesses casos o app abre direto.
- Carregada sob demanda (chunk próprio), fora do pacote de entrada.

## Navegação em cubo (`src/features/nav3d/`)

- A faixa 3D do topo foi substituída por uma **bússola de quatro setas translúcidas** em volta de um mini-cubo (canto inferior direito). **Mouse:** parado sobre uma seta, a roda do mouse gira o cubo (esquerda/direita ou cima/baixo, conforme a seta). **Teclado:** com o mouse parado sobre a bússola, as setas do teclado também giram o cubo. **Celular:** dois dedos deslizando para a esquerda, direita, cima ou baixo. As quatro direções: esquerda/direita = aba anterior/próxima, **cima = Configurações**, **baixo = Onde parei**. Passar o mouse numa seta (ou deslizar o dedo/mouse sobre o conjunto naquela direção) mostra o **emblema 3D animado** do destino (`PreviaEmblema.tsx`); clicar, tocar ou soltar o gesto troca de aba com o efeito **cubo 3D** (`cubo.ts`, View Transitions API, como o desktop cube do Compiz/GNOME). A face de cima gira no eixo horizontal; as laterais, no vertical.
- Configurações e Onde parei ficam só no **menu lateral escondido** (aparece ao passar o mouse na borda esquerda ou tocar na alça; também abre por teclado) e nessas faces.
- Cada aba tem o seu emblema (`emblemas.ts`): Painel = barras que pulsam; Trilhas = camadas; Revisão = setas em ciclo; Meu progresso = degraus; Laboratórios = frasco; Glossário = livro; Configurações = engrenagens; Onde parei = bandeira.
- Sem suporte a View Transitions, com movimento reduzido ou em automação, a troca é direta; a prévia 3D segue as mesmas regras de desativação da abertura. As setas e o menu continuam acessíveis por teclado (`aria-label` com o destino).

## Testes e limites

- `e2e/webgl3d.spec.ts` força a abertura (`sessionStorage tm-intro-forcar`) e a prévia 3D das setas (`localStorage tm-nav3d`). `CAPTURAR_3D=1` regera `docs/evidencias/webgl/`.
- Não verificado: FPS em aparelhos reais, celular real, vídeo da animação. A renderização foi conferida em Chromium com renderização por software.

## Busca rápida

- **Ctrl+K / ⌘K** abre a busca rápida (`src/features/spotlight/`): aulas, termos, laboratórios e atalhos para as abas; setas, Enter e Esc. Carregada só no primeiro uso.
- No celular a busca fica no campo do topo (o gesto de dois dedos agora gira o cubo).
