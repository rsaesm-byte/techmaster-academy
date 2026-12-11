import { LabJava } from './LabJava';

const LABS = {
  variaveis: {
    titulo: 'Variáveis e memória',
    texto: 'Escreva o código, preveja o resultado e acompanhe cada linha mudando a memória.',
  },
  condicionais: {
    titulo: 'Condicionais: escolhendo um caminho',
    texto: 'Veja a condição virar verdadeiro ou falso e só um dos caminhos executar.',
  },
  repeticoes: {
    titulo: 'Repetições: o laço for',
    texto: 'Acompanhe cada volta do laço: teste da condição, corpo e passo.',
  },
  metodos: {
    titulo: 'Métodos: a pilha de chamadas',
    texto:
      'Cada chamada cria um quadro na pilha com as próprias variáveis. Acompanhe a pilha crescer e encolher.',
  },
  heranca: {
    titulo: 'Herança e polimorfismo',
    texto:
      'Veja o tipo da variável e o tipo real do objeto, e o método certo ser escolhido na hora de executar.',
  },
  gc: {
    titulo: 'Heap e elegibilidade para o GC',
    texto:
      'Veja quais objetos ficam sem nenhuma referência (elegíveis para o coletor de lixo) e por que a JVM decide quando liberar.',
  },
  interfaces: {
    titulo: 'Interfaces: contratos',
    texto:
      'Uma interface lista o que uma classe precisa saber fazer. Veja classes diferentes cumprirem o mesmo contrato.',
  },
  excecoes: {
    titulo: 'Exceções: try, catch e finally',
    texto:
      'Veja a exceção ser lançada, subir pela pilha e ser capturada. O finally sempre executa.',
  },
  recursao: {
    titulo: 'Recursão: um método chamando a si mesmo',
    texto: 'Veja a pilha crescer a cada chamada recursiva e os return resolvendo tudo na volta.',
  },
  arrays: {
    titulo: 'Arrays: posições numeradas',
    texto:
      'Veja cada posição do array ser lida e escrita enquanto o laço anda, e o que acontece quando o índice passa do fim.',
  },
  objetos: {
    titulo: 'Classes e objetos: referências e heap',
    texto:
      'Veja variáveis de objeto virarem setas para objetos no heap e o que acontece quando duas setas apontam para o mesmo objeto.',
  },
} as const;

export default function LabMemoria({ labId = 'variaveis' }: { labId?: keyof typeof LABS }) {
  const l = LABS[labId];
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="m-0 text-sm text-muted">Laboratório</p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">{l.titulo}</h1>
        <p className="mt-2 mb-0 max-w-[70ch] text-muted">{l.texto}</p>
      </div>
      <LabJava labId={labId} />
    </div>
  );
}
