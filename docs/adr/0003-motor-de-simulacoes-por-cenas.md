# 0003 — Motor de simulações por cenas (dados + player genérico)

Status: aceito · Data: 2026-12-12

## Contexto

Cada laboratório existente (Git, injeção de SQL, ponteiros…) tem modelo, interface e página próprios. Para cobrir todas as matérias com cenas visuais, uma aula nova precisa ser **dados**, não código novo.

## Decisão

`src/features/simulations/` com:

- `engine/schema.ts`: schema Zod (`Simulacao` → entidades, conexões, cenas, eventos, previsões) + `validarSimulacao`, que checa ids únicos e referências.
- `engine/engine.ts`: funções puras. `estadoEm(sim, i)` = estado inicial + mudanças das cenas até `i`. Voltar/repetir é recalcular; não há timers nem estado escondido. `passosDaSimulacao` converte cenas em `PassoInfo` para reaproveitar o `PainelPassos` (trilha, autoplay, atalhos).
- `components/PlayerSimulacao.tsx`: renderer **SVG + React** (topologia, pacotes animados por CSS, inspector, previsão, lista textual de eventos).
- `content/`: aulas como dados validados em tempo de carga e por testes.

## Alternativas descartadas

- React Flow: pesado e desnecessário para topologias fixas.
- Three.js: reservado a casos em que perspectiva física ajuda (já existe `cena3d`, sob demanda).
- Máquina de estados por aula (código): é o que já temos nos labs e não escala para todas as matérias.

## Consequências

- Nova aula = novo arquivo em `content/` + uma rota. Contrato versionado (`versao`).
- Progresso reutiliza `useDesafioLab` (sem mudança de schema do Dexie; entra no backup e na sincronização).
- Offline/PWA e CSP inalterados (nenhuma dependência nova, sem rede em execução).
- Orçamento: os chunks do player entram na linha "laboratórios" do `scripts/orcamento.mjs`.
- Dívida: animação por movimento linear/curva simples; sem zoom/pan; velocidades discretas.

## Segurança

Terminal e incidente são funções puras sobre texto; nenhum comando real é executado. Domínios `.test` e IPs de documentação (RFC 5737).
