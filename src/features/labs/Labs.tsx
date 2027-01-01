import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useRepositorioOpcional } from '@/persistence/RepositorioProvider';
import { labsConcluidos } from './useDesafioLab';

/** Rota → id do laboratório com desafio salvo. */
const ID_DESAFIO: Record<string, string> = {
  '/lab/memoria': 'variaveis',
  '/lab/condicionais': 'condicionais',
  '/lab/repeticoes': 'repeticoes',
  '/lab/heranca': 'heranca',
  '/lab/interfaces': 'interfaces',
  '/lab/gc': 'gc',
  '/lab/excecoes': 'excecoes',
  '/lab/metodos': 'metodos',
  '/lab/recursao': 'recursao',
  '/lab/arrays': 'arrays',
  '/lab/objetos': 'objetos',
  '/lab/event-loop': 'eventloop',
  '/lab/http': 'http',
  '/lab/pilhas-filas': 'estruturas',
  '/lab/git': 'git',
  '/lab/injecao-sql': 'injecao',
  '/lab/hash-senhas': 'hash',
  '/lab/sub-redes': 'subredes',
  '/lab/active-directory': 'ad',
  '/lab/dns-https': 'dnshttps',
  '/lab/app-banco': 'appbanco',
  '/lab/busca-linear': 'buscalinear',
  '/lab/temperatura': 'temperatura',
  '/lab/contraste': 'contraste',
  '/lab/cosseno': 'cosseno',
  '/lab/riscos': 'riscos',
  '/lab/outliers': 'outliers',
  '/lab/fatias': 'fatias',
  '/lab/marcos': 'marcos',
  '/lab/caminho': 'caminho',
  '/lab/equilibrio': 'equilibrio',
  '/lab/integracao': 'integracao',
  '/lab/divisao': 'divisao',
  '/lab/pipeline': 'pipeline',
  '/lab/chunking': 'chunking',
  '/lab/rag': 'rag',
  '/lab/conflito': 'conflito',
  '/lab/regressao': 'regressao',
  '/lab/phishing': 'phishing',
  '/lab/ponteiros': 'ponteiros',
  '/lab/heap-cpp': 'heapcpp',
  '/lab/raii': 'raii',
};

const LABS = [
  {
    para: '/lab/memoria',
    nome: 'Variáveis e memória (3D)',
    descricao: 'Veja variáveis Java virarem compartimentos de memória, passo a passo, em 3D ou 2D.',
  },
  {
    para: '/lab/condicionais',
    nome: 'Condicionais (3D)',
    descricao: 'Veja o if/else testar uma condição e escolher só um caminho.',
  },
  {
    para: '/lab/repeticoes',
    nome: 'Repetições: o laço for (3D)',
    descricao: 'Um robô move uma caixa por volta do laço; ajuste a condição e conte as voltas.',
  },
  {
    para: '/lab/heranca',
    nome: 'Herança e polimorfismo (3D)',
    descricao:
      'extends, override e o método certo escolhido pelo objeto real, não pelo tipo da variável.',
  },
  {
    para: '/lab/gc',
    nome: 'Heap e elegibilidade para o GC (3D)',
    descricao: 'Objetos sem referência ficam elegíveis para coleta; a JVM decide quando liberar.',
  },
  {
    para: '/lab/interfaces',
    nome: 'Interfaces (3D)',
    descricao:
      'Um contrato (interface) cumprido por classes diferentes, usado por uma só variável.',
  },
  {
    para: '/lab/excecoes',
    nome: 'Exceções (3D)',
    descricao: 'try, catch e finally: veja a exceção subir pela pilha e ser capturada.',
  },
  {
    para: '/lab/metodos',
    nome: 'Métodos e pilha de chamadas (3D)',
    descricao: 'Veja cada chamada de método criar um quadro na pilha, com parâmetros e return.',
  },
  {
    para: '/lab/recursao',
    nome: 'Recursão (3D)',
    descricao: 'Fatorial passo a passo: a pilha cresce até o caso base e depois resolve de volta.',
  },
  {
    para: '/lab/arrays',
    nome: 'Arrays (3D)',
    descricao: 'Percorra um array posição por posição e descubra o erro de índice fora do limite.',
  },
  {
    para: '/lab/objetos',
    nome: 'Classes e objetos (3D)',
    descricao:
      'Veja referências (setas) e objetos no heap: new, cópia de referência e == entre objetos.',
  },
  {
    para: '/lab/event-loop',
    nome: 'Event loop (JavaScript)',
    descricao: 'Pilha, Web APIs, microtarefas e tarefas: veja por que a promessa vence o timer.',
  },
  {
    para: '/lab/http',
    nome: 'HTTP: pedido e resposta',
    descricao: 'Monte uma requisição, veja o servidor decidir e entenda os códigos 2xx e 4xx.',
  },
  {
    para: '/lab/pilhas-filas',
    nome: 'Pilhas e filas',
    descricao: 'LIFO contra FIFO: veja quem sai primeiro e o que acontece com a estrutura vazia.',
  },
  {
    para: '/lab/git',
    nome: 'Git: commits e ramos',
    descricao:
      'Do staging ao merge: veja o grafo de commits, os ramos e a diferença entre fast-forward e merge.',
  },
  {
    para: '/lab/pipeline',
    nome: 'Carga de dados e upsert',
    descricao:
      'Rode a carga de um lote mais de uma vez e veja o destino duplicar ou não, com e sem upsert.',
  },
  {
    para: '/lab/chunking',
    nome: 'Dividir o texto (chunking)',
    descricao:
      'Ajuste tamanho e sobreposição dos pedaços e veja quando a divisão corta um fato ao meio.',
  },
  {
    para: '/lab/rag',
    nome: 'Recuperar trechos (RAG)',
    descricao:
      'Pergunte a uma base fictícia, escolha o k e veja o prompt montado e quando o trecho certo fica de fora.',
  },
  {
    para: '/lab/conflito',
    nome: 'Resolver um conflito de merge',
    descricao:
      'Veja o que o Git aceita sozinho, o que vira conflito com marcadores e resolva mantendo a sua versão ou a deles.',
  },
  {
    para: '/lab/injecao-sql',
    nome: 'Injeção de SQL (defesa)',
    descricao:
      'Veja a consulta concatenada ser enganada e a parametrizada resistir, com dados fictícios.',
  },
  {
    para: '/lab/temperatura',
    nome: 'Como o modelo escolhe a próxima palavra',
    descricao: 'Mexa na temperatura e no top-k e veja as probabilidades e o sorteio mudarem.',
  },
  {
    para: '/lab/regressao',
    nome: 'Treinar uma reta (gradiente descendente)',
    descricao:
      'Dê passos de gradiente descendente, compare com a reta exata e veja a taxa de aprendizagem fazer o treino convergir ou explodir.',
  },
  {
    para: '/lab/divisao',
    nome: 'Divisão e resto (C#)',
    descricao: 'Veja o que / e % devolvem em C# com inteiros, negativos e divisão por zero.',
  },
  {
    para: '/lab/integracao',
    nome: 'ERP integrado contra planilhas',
    descricao:
      'Registre uma venda e compare estoque e contas a receber com sistema integrado e com planilhas.',
  },
  {
    para: '/lab/equilibrio',
    nome: 'Ponto de equilíbrio',
    descricao:
      'Mude preço e custos e veja quantas unidades é preciso vender para não ter prejuízo.',
  },
  {
    para: '/lab/caminho',
    nome: 'Caminho crítico',
    descricao: 'Mude a duração das tarefas e veja prazo, folgas e caminho crítico reagirem.',
  },
  {
    para: '/lab/marcos',
    nome: 'Progresso ponderado',
    descricao:
      'Marque marcos de um projeto e compare o progresso ponderado com a contagem simples.',
  },
  {
    para: '/lab/fatias',
    nome: 'Fatiamento de listas (Python)',
    descricao: 'Escolha início, fim e passo e veja quais posições entram na fatia.',
  },
  {
    para: '/lab/outliers',
    nome: 'Média, mediana e outliers',
    descricao: 'Edite uma lista de valores e veja média, mediana, quartis e atípicos mudarem.',
  },
  {
    para: '/lab/riscos',
    nome: 'Matriz de riscos',
    descricao: 'Escolha probabilidade e impacto e veja o nível do risco e o tratamento.',
  },
  {
    para: '/lab/cosseno',
    nome: 'Vetores e cosseno',
    descricao: 'Gire e estique duas setas e veja o produto escalar e o cosseno mudarem.',
  },
  {
    para: '/lab/contraste',
    nome: 'Contraste de cores (WCAG)',
    descricao: 'Ajuste texto e fundo e veja a razão de contraste e os níveis AA e AAA.',
  },
  {
    para: '/lab/busca-linear',
    nome: 'Busca linear passo a passo',
    descricao:
      'Troque o vetor e o alvo, preveja as comparações e veja o pior caso e o alvo ausente.',
  },
  {
    para: '/lab/app-banco',
    nome: 'Da tela ao banco: SQL passo a passo',
    descricao:
      'Tela → API → consulta → banco: veja JOIN, WHERE e GROUP BY transformarem as tabelas.',
  },
  {
    para: '/lab/dns-https',
    nome: 'DNS, TCP e HTTPS: da URL à página',
    descricao:
      'Mensagem por mensagem: DNS, TCP, TLS e HTTP, e um incidente de DNS para diagnosticar.',
  },
  {
    para: '/lab/active-directory',
    nome: 'Active Directory: OUs e políticas',
    descricao: 'Mova máquinas entre OUs e veja as políticas (GPOs) herdadas mudarem.',
  },
  {
    para: '/lab/sub-redes',
    nome: 'Sub-redes (CIDR)',
    descricao: 'Divida uma rede emprestando bits e veja quantos equipamentos cabem em cada parte.',
  },
  {
    para: '/lab/hash-senhas',
    nome: 'Senhas, hash e sal',
    descricao:
      'Efeito avalanche, banco vazado e ataque de dicionário: o que o sal resolve e o que não resolve.',
  },
  {
    para: '/lab/phishing',
    nome: 'Phishing: caça aos sinais',
    descricao: 'Leia e-mails fictícios, marque o que é suspeito e veja o destino real dos links.',
  },
  {
    para: '/lab/ponteiros',
    nome: 'Ponteiros em C++',
    descricao:
      'Endereços, &, * e nullptr: veja ponteiros guardando o endereço de outras variáveis.',
  },
  {
    para: '/lab/heap-cpp',
    nome: 'Memória dinâmica: new e delete (C++)',
    descricao: 'Heap, vazamento, ponteiro pendurado e delete duplo, passo a passo.',
  },
  {
    para: '/lab/raii',
    nome: 'RAII e unique_ptr (C++)',
    descricao:
      'A memória é liberada sozinha ao sair do escopo; compare com o ponteiro comum que vaza.',
  },
  {
    para: '/simulado/ctfl',
    nome: 'Simulado CTFL 4.0 (prova de treino)',
    descricao:
      '40 questões em 60 minutos, com 65% para aprovar e resultado por capítulo, no formato do exame.',
  },
  {
    para: '/lab/box-model',
    nome: 'Box model (CSS)',
    descricao: 'Conteúdo, padding, borda e margem: mexa nas camadas e calcule a largura total.',
  },
  {
    para: '/lab/flexbox',
    nome: 'Flexbox (CSS)',
    descricao:
      'justify-content, align-items e direção: alinhe e centralize itens numa prévia real.',
  },
  {
    para: '/lab/grid',
    nome: 'Grid (CSS)',
    descricao: 'Colunas, linhas e gap: monte grades e veja as linhas nascerem sozinhas.',
  },
  {
    para: '/lab/algoritmos',
    nome: 'Visualizador de Algoritmos',
    descricao: 'Execute Portugol linha por linha e veja a memória mudar.',
  },
  {
    para: '/lab/robo',
    nome: 'Robô do tabuleiro',
    descricao: 'Monte algoritmos com comandos exatos e leve o robô até a bandeira.',
  },
  {
    para: '/lab/laco',
    nome: 'O laço que desenha',
    descricao: 'Veja milhares de repetições formarem um desenho (WebGL).',
  },
  {
    para: '/lab/ordenacao',
    nome: 'Busca e ordenação',
    descricao: 'Compare bolha, seleção, inserção e as buscas linear e binária, passo a passo.',
  },
  {
    para: '/lab/binario',
    nome: 'Binário',
    descricao: 'Ligue bits, some em binário e veja letras virarem bytes.',
  },
  {
    para: '/lab/portas',
    nome: 'Portas lógicas',
    descricao: 'AND, OR, XOR... monte um somador e veja como o hardware soma.',
  },
  {
    para: '/lab/sistemas',
    nome: 'Sistemas, redes e segurança',
    descricao: 'Processos, permissões, IP e sub-redes, DNS e HTTP, força de senha.',
  },
  {
    para: '/lab/dados',
    nome: 'Dados: cache, RAID e criptografia',
    descricao: 'Unidades, memória cache, RAID, compressão e cifra de César.',
  },
  {
    para: '/lab/cpu',
    nome: 'CPU e memória',
    descricao: 'Programe em assembly e veja registradores e memória a cada passo.',
  },
  {
    para: '/lab/terminal',
    nome: 'Terminal',
    descricao: 'Navegue por pastas e crie arquivos num terminal simulado e seguro.',
  },
  {
    para: '/lab/web',
    nome: 'Editor Web',
    descricao: 'HTML, CSS e JavaScript com prévia ao vivo, isolada e segura.',
  },
];

export default function Labs() {
  const repo = useRepositorioOpcional();
  const [feitos, setFeitos] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (!repo) return;
    let ativo = true;
    void labsConcluidos(repo, Object.values(ID_DESAFIO)).then((s) => {
      if (ativo) setFeitos(s);
    });
    return () => {
      ativo = false;
    };
  }, [repo]);
  return (
    <div className="flex flex-col gap-6">
      <h1 className="m-0 text-3xl font-bold tracking-tight">Laboratórios</h1>
      <p className="m-0 max-w-[70ch] text-muted">
        Espaços para experimentar sem medo de errar. Tudo roda no seu navegador, com dados
        fictícios.
      </p>
      <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
        {LABS.map((l) => (
          <li key={l.para}>
            <Link
              to={l.para}
              className="flex h-full flex-col gap-2 rounded-2xl border border-border bg-surface p-5 no-underline hover:border-primary"
            >
              <span className="text-lg font-semibold text-text">
                {l.nome}
                {feitos.has(ID_DESAFIO[l.para] ?? '') && (
                  <span
                    className="ml-2 text-sm font-bold text-success"
                    aria-label="desafio concluído"
                  >
                    ✓ desafio
                  </span>
                )}
              </span>
              <span className="text-muted">{l.descricao}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
