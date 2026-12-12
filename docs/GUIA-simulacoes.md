# Guia de autoria: simulação por cenas

1. Crie `src/features/simulations/content/minhaAula.ts` e exporte `validarSimulacao({...})`.
2. Descreva **entidades** (id, nome, tipo, posição 0–640 × 0–300, `estado` inicial) e **conexões** (`logica: true` para caminhos que atravessam outros equipamentos).
3. Escreva as **cenas**. Cada uma tem `etapa` (≤14 letras), `titulo`, `explicacao` (curta, presente, 2ª pessoa), `foco`, `eventos`, `mudancas` (aplicadas ao entrar) e, de preferência, uma `previsao`.
4. Preencha `objetivos` (observáveis) e `simplificacoes` (o que difere do sistema real). Os dois são obrigatórios.
5. Registre a rota em `App.tsx`, a entrada em `Labs.tsx` e, se houver desafio, o nome em `desafios.ts`.
6. Teste: um `*.test.ts` ao lado confirma ordem das cenas, estado e dados fictícios.

## Exemplo mínimo

```ts
export const SIM = validarSimulacao({
  id: 'exemplo',
  versao: 1,
  titulo: 'Exemplo',
  objetivos: ['Explicar o pedido e a resposta.'],
  simplificacoes: ['Só um servidor, sem cache.'],
  entidades: [
    { id: 'cliente', nome: 'Cliente', tipo: 'navegador', x: 80, y: 150 },
    { id: 'servidor', nome: 'Servidor', tipo: 'servidor', x: 560, y: 150 },
  ],
  conexoes: [{ id: 'c-s', de: 'cliente', para: 'servidor' }],
  cenas: [
    {
      id: 'pedido',
      etapa: 'Pedido',
      titulo: 'O cliente pede',
      explicacao: 'O cliente envia GET /.',
      foco: ['cliente'],
      eventos: [
        {
          id: 'get',
          conexao: 'c-s',
          rotulo: 'GET /',
          tipo: 'requisicao',
          campos: { método: 'GET' },
        },
      ],
      mudancas: { servidor: { atendendo: 'sim' } },
    },
  ],
});
```

Use apenas dados fictícios: domínio `.test` e IPs 192.0.2.0/24, 198.51.100.0/24 e 203.0.113.0/24.
