# Seletor radial de matérias (Cinematic Radial Subject Navigator)

Apresentação imersiva da tela inicial: uma roda de imagens segmentadas gira e, a cada avanço, revela a
próxima matéria, com fundo, título, descrição e botão sincronizados. A rotação **seleciona**; o botão
"Acessar matéria" **abre** (rota `/trilha/:id`). Código em `src/features/radial/`.

## Como uma nova disciplina entra

Nada a fazer no seletor. Basta criar a disciplina em `content/<id>/disciplina.ts` e registrá-la em
`content/index.ts`, como sempre. Ela passa a aparecer na roda, no contador e no botão automaticamente:

```
catalogo.disciplinas → adaptar() → SubjectPresentation[] → RadialSubjectNavigator
```

- **Título, descrição e rota** vêm da disciplina (`/trilha/<id>`).
- **Fundo:** sem imagem própria, é usada a arte temática gerada (SVG) da escola da disciplina. A direção
  de arte por escola é um dado (`MOTIVO_POR_ESCOLA` em `apresentacao.ts`); escola sem entrada usa o
  motivo "institucional". Não há `switch` por nome de disciplina nem lista de slides.
- Para usar uma imagem própria numa matéria, preencha `hero.src` (WebP/AVIF em `public/`) no adaptador;
  se a imagem falhar ao carregar, volta para a arte temática sem quebrar o layout.

## Contrato (`SubjectPresentation`)

| Campo                  | Significado                                                                   |
| ---------------------- | ----------------------------------------------------------------------------- |
| `id`                   | Identificador estável (id da disciplina)                                      |
| `title`, `description` | Texto exibido (descrição resumida a ~170 caracteres)                          |
| `route`                | Rota real da matéria                                                          |
| `eyebrow`              | Rótulo pequeno ("Escola I · Redes")                                           |
| `hero`                 | `{ src?, alt, poster?, motivo, semente }` — imagem opcional e fallback gerado |
| `matiz`                | Matiz (0–360) da paleta da matéria                                            |
| `order?`, `enabled?`   | Ordem e visibilidade; `enabled: false` tira a matéria da roda                 |
| `focalPoint?`          | Posição do recorte da imagem (ex.: `"70% 50%"`)                               |

## Como funciona o movimento

- `motor.ts`: **índice lógico** (infinito, pode ser negativo) separado do **ângulo acumulado**. `wrap`
  normaliza com segurança. Passar da última para a primeira continua no mesmo sentido, sem voltar o círculo.
- A roda tem **12 segmentos fixos** (janela reciclável) para qualquer tamanho de catálogo. Ao girar,
  só o segmento do lado escondido troca de item.
- `RadialSubjectNavigator.tsx` monta **uma timeline** (Web Animations API, ~1,1 s): giro da roda,
  máscara circular que revela o novo fundo e texto antigo subindo/novo entrando por baixo (invertido ao
  voltar). Os tempos estão em `tempos.ts`.
- Entradas durante a transição: um comando fica em fila (o último); os demais são descartados.
- Controles: botões, setas do teclado (com foco dentro do seletor) e swipe horizontal no celular
  (limiar 56 px; rolagem vertical preservada). Autoplay não foi implementado (opcional).
- Reduzir movimento (sistema ou Configurações): sem rotação nem deslocamento; troca por fade de ~160 ms.
- Acessibilidade: o texto da matéria que sai/entra fica `aria-hidden` e `inert`; após a transição um
  `role="status"` anuncia "Matéria N de M: título"; a roda é decorativa (`aria-hidden`).
- A seleção é lembrada na sessão (`sessionStorage`) e restaurada ao voltar da matéria.

## Testes e evidências

- Unitários: `motor.test.ts` (0, 1, 2, 3, 20, 100 matérias; segmento escondido; reconciliação por id;
  matéria fictícia só em fixture) e `RadialSubjectNavigator.test.tsx` (giro infinito, teclado, lista
  que muda, 100 matérias).
- E2E: `e2e/radial.spec.ts` (desktop e celular).
- Capturas (anterior, meio da rotação, seguinte): `RADIAL_CAPTURAS=1 npx playwright test e2e/radial.spec.ts`
  grava em `docs/evidencias/radial/`.

## Limitações conhecidas

- Os fundos são **arte vetorial original gerada por código**, não fotografias: o ambiente de
  desenvolvimento não tem acesso a bancos de imagens e não se usam fotos de terceiros. Para fotos
  reais, basta fornecer arquivos próprios e preencher `hero.src`.
- Arraste radial com o mouse não foi implementado (só botões, teclado e swipe).
- Não houve teste em celular físico nem medição de FPS; apenas emulação de celular no Chrome.
- O seletor tem teto de orçamento próprio (`vitrine`, 30 KB gzip) em `scripts/orcamento.mjs`.

## Cenas únicas por matéria

Cada disciplina do catálogo tem uma ilustração SVG original em `src/features/radial/cenas.tsx` (registro `CENAS`, indexado pelo `id` da disciplina). O registro também define o `matiz` da matéria. Disciplina sem cena cai na arte genérica da escola (`arte.tsx`) e continua funcionando.

Para uma matéria nova: adicione uma entrada em `CENAS` (viewBox 160×90, foco visual entre x≈55 e x≈150; a esquerda fica calma para o texto). O teste `apresentacao.test.ts` falha se algum id do catálogo ficar sem cena.

Animações ambiente (`radial.css`): classes `r-fluxo`, `r-pulso`, `r-flutua`, `r-gira`, `r-pisca`, `r-varre`. Só rodam no fundo principal (`viva`), pausam fora da tela (`data-fora-da-tela`) e desligam com `prefers-reduced-motion`/`.reduzir-movimento`. Segmentos da roda ficam estáticos.

A ordem e o rótulo de nível (Iniciante, Intermediário, Avançado) vêm de `src/content/jornada.ts`, a mesma fonte da página Trilhas.
