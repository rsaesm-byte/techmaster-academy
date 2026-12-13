# Abertura 3D e carrossel das abas (WebGL)

## Abertura (`src/features/intro/`)

- Toca **uma vez por sessão** (`sessionStorage: tm-intro-visto`), por cima do app, com ~5 s e botão **Pular abertura** (também Esc/Enter/Espaço).
- Cena em Three.js: rede de 240 nós que se monta numa esfera de dados, o logo "Camadas" em 3D com o ponto de dados descendo pelas três camadas, anéis com "servidores" em aramado e glifos de tecnologia orbitando (`</>`, SQL, TCP/IP, IA, git…).
- Não toca com "reduzir movimento" (preferência do app ou do sistema), em automação (`navigator.webdriver`) ou se o WebGL falhar; nesses casos o app abre direto.
- Carregada sob demanda (chunk próprio), fora do pacote de entrada.

## Carrossel das abas (`src/features/nav3d/`)

- Faixa WebGL acima do conteúdo (telas largas) com as abas do menu num anel 3D: arraste, gire a roda do mouse ou toque num cartão para trocar de aba; ela também acompanha o menu lateral.
- É decorativa e `aria-hidden`: o menu `<nav>` continua sendo a navegação acessível (teclado e leitor de tela).
- Desenha sob demanda (para de renderizar quando o anel assenta) e refaz as texturas ao trocar claro/escuro.
- Mesmas regras de desativação da abertura.

## Testes e limites

- `e2e/webgl3d.spec.ts` força a abertura (`sessionStorage tm-intro-forcar`) e a faixa (`localStorage tm-nav3d`). `CAPTURAR_3D=1` regera `docs/evidencias/webgl/`.
- Não verificado: FPS em aparelhos reais, celular real, vídeo da animação. A renderização foi conferida em Chromium com renderização por software.
