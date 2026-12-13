# Abertura 3D e carrossel das abas (WebGL)

## Abertura (`src/features/intro/`)

- Toca **uma vez por sessão** (`sessionStorage: tm-intro-visto`), por cima do app, com ~5 s e botão **Pular abertura** (também Esc/Enter/Espaço).
- Cena em Three.js: rede de 240 nós que se monta numa esfera de dados, o logo "Camadas" em 3D com o ponto de dados descendo pelas três camadas, anéis com "servidores" em aramado e glifos de tecnologia orbitando (`</>`, SQL, TCP/IP, IA, git…).
- No fim, a rede se dissolve e o logo "Camadas" se forma por completo (placa escura com borda em gradiente, três camadas e o ponto de dados), com o título embaixo.
- **Clicar na marca "TechMaster Academy" do cabeçalho toca a abertura de novo**, mesmo com "reduzir movimento".
- Não toca (sozinha) com "reduzir movimento" (preferência do app ou do sistema), em automação (`navigator.webdriver`) ou se o WebGL falhar; nesses casos o app abre direto.
- Carregada sob demanda (chunk próprio), fora do pacote de entrada.

## Carrossel das abas (`src/features/nav3d/`)

- Faixa WebGL acima do conteúdo (desktop e celular) com as abas do menu num anel 3D: arraste, gire a roda do mouse ou toque num cartão para trocar de aba; ela também acompanha o menu lateral.
- Cada aba tem o seu **emblema 3D animado** (`emblemas.ts`): Painel = barras que pulsam; Trilhas = camadas com o ponto de dados descendo; Revisão = setas em ciclo; Meu progresso = degraus que sobem em laço; Laboratórios = frasco com bolhas; Glossário = livro que abre e vira a página; Configurações = engrenagens encaixadas. A aba aberta anima mais rápido e cresce um pouco.
- Anima só enquanto a faixa está visível e a aba do navegador está em primeiro plano.
- É decorativa e `aria-hidden`: o menu `<nav>` continua sendo a navegação acessível (teclado e leitor de tela).
- Refaz as texturas ao trocar claro/escuro.
- Mesmas regras de desativação da abertura.

## Testes e limites

- `e2e/webgl3d.spec.ts` força a abertura (`sessionStorage tm-intro-forcar`) e a faixa (`localStorage tm-nav3d`). `CAPTURAR_3D=1` regera `docs/evidencias/webgl/`.
- Não verificado: FPS em aparelhos reais, celular real, vídeo da animação. A renderização foi conferida em Chromium com renderização por software.

## Holofote e busca rápida

- No carrossel, a aba sob o mouse cresce e fica mais clara; as demais escurecem (`NavCarrossel3D.tsx`). Captura: `docs/evidencias/webgl/holofote.png`.
- **Ctrl+K / ⌘K** abre a busca rápida (`src/features/spotlight/`): aulas, termos, laboratórios e atalhos para as abas; setas, Enter e Esc. Carregada só no primeiro uso.
- No celular: **dois dedos deslizando de baixo para cima** abrem a busca rápida (o campo de busca do topo continua disponível). Ao deslizar o carrossel, a aba do centro ganha zoom e brilho e as bordas escurecem em vinheta.
- A faixa é compacta em repouso e **cresce por cima do conteúdo** (sem empurrá-lo) quando o mouse entra ou o dedo toca; recolhe sozinha depois. No toque, o primeiro contato só abre a faixa e o toque seguinte escolhe a aba, para não errar o alvo enquanto ela cresce. Capturas: `faixa-recolhida.png` e `faixa-aberta.png`.
