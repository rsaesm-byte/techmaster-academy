# Matriz de aceite: simulações (piloto DNS/TCP/HTTPS)

Estado em 2026-12-12. "Não executado" significa que **não foi feito**; não é aprovação.

| Critério                                                        | Status                | Evidência / pendência                                                                                        |
| --------------------------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------ |
| Rotas, conteúdo, progresso e backups antigos continuam          | Executado             | `npm run check` e E2E completo                                                                               |
| Contrato de dados validado (Zod, ids, referências)              | Executado             | `engine.test.ts`                                                                                             |
| Player: avançar, voltar, pausar, repetir, reiniciar, velocidade | Executado (parcial)   | Painel de passos + atalhos testados; velocidade em 3 níveis, não escala contínua 0,5×–2×                     |
| Inspector e texto acompanham o mesmo estado                     | Executado             | E2E: SYN-ACK → campos `ack`                                                                                  |
| Ação que altera o estado e falha diagnosticável                 | Executado             | Incidente de DNS (evidência → causa → correção → validação)                                                  |
| Avaliação observa domínio, não tempo assistido                  | Executado             | `avaliarIncidente` exige evidência, causa, correção e teste                                                  |
| 360 px sem rolagem horizontal da página                         | Executado             | E2E                                                                                                          |
| Tablet e desktop                                                | Parcial               | Playwright desktop e Pixel 7; tablet não testado                                                             |
| Teclado, foco, rótulos, descrição equivalente, reduced motion   | Parcial               | Teclado/rótulos/descrição implementados e testados; contraste e axe específicos da página **não executados** |
| Fallback sem WebGL                                              | N/A                   | Player é SVG, sem WebGL                                                                                      |
| Orçamento de JS                                                 | Executado             | `npm run budget`                                                                                             |
| Offline (PWA) da nova rota                                      | Não executado         | Rota é parte do bundle; teste offline específico não feito                                                   |
| Dispositivo móvel real, medição de FPS                          | **Não executado**     | Pendente                                                                                                     |
| Pilotos B (busca linear no Portugol) e C (aplicação → banco)    | **Não executados**    | Próximas fases                                                                                               |
| Zoom/pan do canvas, narração por voz                            | **Não implementados** | Dívida declarada                                                                                             |
