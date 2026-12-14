import type { Questao } from '@/domain/conteudo';

interface Guia {
  /** Uma frase: o que a pergunta está pedindo. */
  oQueFazer: string;
  /** Passos curtos para quem não sabe por onde começar. */
  passos: readonly string[];
}

const GUIA_RESPOSTA_CURTA: Guia = {
  oQueFazer:
    'Leia a situação e digite a resposta curta, em poucas palavras ou um valor. Não é para escrever código.',
  passos: [
    'Leia a situação com calma e descubra o que o enunciado pergunta.',
    'Responda só o essencial: uma palavra, um termo ou um número.',
    'Errou? O feedback explica o porquê, e as respostas aceitas ignoram maiúsculas e acentos extras.',
  ],
};

const GUIAS: Record<Questao['tipo'], Guia> = {
  'multipla-escolha': {
    oQueFazer: 'Escolha UMA alternativa: a que responde exatamente ao que o enunciado pergunta.',
    passos: [
      'Leia o enunciado até o fim e, antes de olhar as opções, tente responder de cabeça.',
      'Elimine as alternativas que você tem certeza de que estão erradas.',
      'Desconfie de palavras como "sempre" e "nunca": raramente são verdade.',
      'Errou? O feedback explica o porquê. Ler isso ensina mais do que acertar de primeira.',
    ],
  },
  'prever-saida': {
    oQueFazer:
      'Leia o código e escreva o que ele mostraria na tela. Não precisa rodar: o treino é simular de cabeça.',
    passos: [
      'Siga o código linha por linha, de cima para baixo, anotando o valor de cada variável.',
      'Digite só o resultado final, exatamente como apareceria (espaços e maiúsculas contam).',
      'Se o código tem repetição ou condição, execute cada volta/decisão no papel.',
    ],
  },
  ordenacao: {
    oQueFazer: 'Coloque os passos na ordem certa usando as setas ▲ ▼ de cada linha.',
    passos: [
      'Pergunte-se: o que precisa acontecer primeiro para o próximo passo fazer sentido?',
      'Comece achando o primeiro e o último passo, depois ajuste o meio.',
      'Use as setas para mover um item por vez até a lista contar a história completa.',
    ],
  },
  associacao: {
    oQueFazer: 'Ligue cada item da esquerda ao seu par certo, escolhendo na lista ao lado.',
    passos: [
      'Comece pelos pares que você tem certeza.',
      'Cada opção da direita serve para um único item: o que sobrar ajuda nos mais difíceis.',
      'Todos os itens precisam ser preenchidos para o botão Verificar liberar.',
    ],
  },
  'completar-codigo': {
    oQueFazer: 'Preencha cada lacuna (___) com a palavra, comando ou valor que falta.',
    passos: [
      'Leia o trecho inteiro primeiro: o contexto da linha de cima e de baixo revela o que falta.',
      'Digite uma resposta por caixa, sem espaços extras.',
      'Em dúvida entre duas opções? A pista mostra o caminho sem entregar a resposta.',
    ],
  },
  'identificar-erro': {
    oQueFazer: 'Existe uma linha errada no trecho. Encontre e marque qual é.',
    passos: [
      'Leia linha por linha perguntando: "isso faz o que o enunciado promete?".',
      'Procure erros comuns: letra trocada, sinal errado, valor fora de ordem, passo esquecido.',
      'Marque só uma linha: a que, se corrigida, faz o resto funcionar.',
    ],
  },
  'programa-portugol': {
    oQueFazer: 'Escreva o programa pedido no editor. Ele será testado com vários casos.',
    passos: [
      'Escreva primeiro, em português, o que o programa deve fazer (entrada, cálculo, saída).',
      'Depois transforme cada frase em uma linha de código.',
      'Rode os testes: cada caso mostra a entrada e o resultado esperado. Compare com o seu.',
    ],
  },
  'programa-js': {
    oQueFazer:
      'Complete a função no editor. Os testes chamam sua função com valores diferentes e comparam o resultado.',
    passos: [
      'Leia o que a função recebe (parâmetros) e o que deve devolver (return).',
      'Resolva primeiro para um exemplo à mão e depois escreva o código que repete esse raciocínio.',
      'Se um teste falhar, veja a entrada e o esperado: eles dizem exatamente onde seu código diverge.',
    ],
  },
  'consulta-sql': {
    oQueFazer: 'Escreva a consulta SQL que devolve exatamente os dados pedidos no enunciado.',
    passos: [
      'Descubra de qual tabela vêm os dados (FROM) e quais colunas pedem (SELECT).',
      'Depois veja se há filtro (WHERE), ordem (ORDER BY) ou agrupamento (GROUP BY).',
      'Compare o resultado da sua consulta com o esperado, linha a linha.',
    ],
  },
  'resposta-aberta': {
    oQueFazer:
      'Explique com suas palavras, sem consultar. Depois compare com a resposta-modelo e se autoavalie.',
    passos: [
      'Escreva como se explicasse para um colega: frases simples valem mais que termos difíceis.',
      'Compare com o modelo e marque honestamente o que você cobriu.',
      'O que faltou vira seu estudo: releia a explicação daquele ponto.',
    ],
  },
};

/**
 * Explica, em linguagem simples, o que a pergunta pede e como começar a resolver.
 * Um resumo sempre visível + passos recolhidos, para não poluir quem já domina.
 */
export function ComoResponder({
  tipo,
  respostaCurta = false,
}: {
  tipo: Questao['tipo'];
  respostaCurta?: boolean;
}) {
  const guia = tipo === 'prever-saida' && respostaCurta ? GUIA_RESPOSTA_CURTA : GUIAS[tipo];
  return (
    <div className="rounded-xl bg-primary-soft px-4 py-3 text-[15px]">
      <p className="m-0">
        <strong>O que fazer: </strong>
        {guia.oQueFazer}
      </p>
      <details className="mt-2">
        <summary className="min-h-6 cursor-pointer font-semibold text-primary">
          Não sei por onde começar
        </summary>
        <ol className="mt-2 mb-0 flex flex-col gap-1 pl-5">
          {guia.passos.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
      </details>
    </div>
  );
}
