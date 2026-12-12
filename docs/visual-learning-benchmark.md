# Benchmark de aprendizagem visual

Referências indicadas no Prompt Master 1.0 (12/12/2026). **Inspiração funcional**: nada de código, texto, ativos, marca ou layout foi copiado. Tudo aqui é original.

## O que foi realmente inspecionado

| Referência                                                                                                                      | Inspecionada?                                                             | O que se aproveitou (de forma original)                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Well Structured Queries                                                                                                         | Sim, a página de uma lição (texto)                                        | Passos numerados e clicáveis, narração curta no presente e na 2ª pessoa, atalhos ← → R P, "preveja antes de avançar", zoom/pan do canvas |
| AI Atlas, Protocol Explorer, Design to Scale, See It. Know It., LearnInfra, SeeItFlow, PlayLogic                                | **Não** abertas nesta sessão; só descrições do documento de especificação | Cena + narração, inspeção de pacotes e campos, comparação de estados, falha e recuperação, passos sincronizados com texto                |
| Learn Visually, Docker Playground, VisualCS, Python Tutor, Learn Git Branching, Electronics 101, Algo Lab, XplainStack, Strigus | **Não** abertas nesta sessão                                              | Terminal simulado com feedback, rastreio de código, grafo de commits (já existe no lab de Git)                                           |

Itens marcados "Não" são lacuna declarada: a adaptação veio da descrição do documento, não de uso real do site. Licenças: nenhum material de terceiros foi incorporado.

## Mecanismos pedagógicos adotados

1. **Cena por passos** com etiqueta, título e narração curta (`PainelPassos`, já nos labs).
2. **Previsão antes do resultado**, com feedback explicativo (cartão de previsão do player).
3. **Inspector**: estado de cada equipamento e campos de cada pacote, acessível por clique ou teclado.
4. **Descrição textual equivalente** de todas as mensagens da cena (acessibilidade e leitura sem o desenho).
5. **Incidente**: reproduzir, coletar evidência, diagnosticar, corrigir e validar (inspirado em aprendizagem por falha).
6. **Honestidade didática**: cada simulação declara o que foi simplificado.

## Limites conhecidos

- Zoom/pan do canvas (presente em Well Structured Queries) ainda não existe no player de simulações.
- Velocidade de reprodução: 3 níveis (lento/normal/rápido, 2,6 s / 1,6 s / 0,8 s por passo), e não uma escala contínua 0,5×–2×.
- Narração por voz: não implementada; só texto e transcrição.
