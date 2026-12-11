/**
 * Simulação didática de Git (não é o Git de verdade).
 * Comandos: git init, touch <arq>, git add <arq|.>, git commit -m "msg",
 * git branch <nome>, git switch <nome>, git switch -c <nome>, git merge <nome>,
 * git status, git log. Não modela conflitos nem edição de arquivos.
 */

export interface CommitG {
  id: string;
  msg: string;
  pais: string[];
  /** Ramo em que o commit foi criado (só para desenhar). */
  ramo: string;
  arquivos: string[];
}

export interface RamoG {
  nome: string;
  commit: string | null;
}

export interface SnapGit {
  passo: number;
  linha: number;
  iniciado: boolean;
  commits: CommitG[];
  ramos: RamoG[];
  head: string;
  /** Arquivos criados mas ainda não adicionados. */
  novos: string[];
  /** Arquivos na área de staging. */
  staged: string[];
  saida: string[];
  explicacao: string;
  /** Id do commit criado neste passo, se houver. */
  criado: string | null;
}

export interface ErroGit {
  linha: number;
  mensagem: string;
  tipo: 'sintaxe' | 'semantico' | 'limite';
}

export type ResultadoGit =
  { ok: true; snapshots: SnapGit[] } | { ok: false; erro: ErroGit; snapshots: SnapGit[] };

class Falha extends Error {
  constructor(
    public tipo: ErroGit['tipo'],
    msg: string,
  ) {
    super(msg);
  }
}

export const MAX_COMMITS = 12;
const NOME = '[A-Za-z0-9_][A-Za-z0-9_./-]{0,23}';

/** Ids dos commits alcançáveis a partir de um commit (inclui ele). */
export function ancestrais(commits: CommitG[], id: string | null): Set<string> {
  const r = new Set<string>();
  const pilha = id ? [id] : [];
  while (pilha.length) {
    const c = pilha.pop() as string;
    if (r.has(c)) continue;
    r.add(c);
    pilha.push(...(commits.find((x) => x.id === c)?.pais ?? []));
  }
  return r;
}

export function executarGit(fonte: string): ResultadoGit {
  const linhas = fonte.split('\n');
  const commits: CommitG[] = [];
  const ramos: RamoG[] = [];
  let head = 'main';
  let iniciado = false;
  let novos: string[] = [];
  let staged: string[] = [];
  const saida: string[] = [];
  const snaps: SnapGit[] = [];
  let passo = 0;
  let contador = 0;

  const foto = (linha: number, explicacao: string, criado: string | null = null) =>
    snaps.push({
      passo,
      linha,
      iniciado,
      commits: commits.map((c) => ({ ...c, pais: [...c.pais], arquivos: [...c.arquivos] })),
      ramos: ramos.map((r) => ({ ...r })),
      head,
      novos: [...novos],
      staged: [...staged],
      saida: [...saida],
      explicacao,
      criado,
    });
  foto(0, 'Pasta vazia: ainda não existe repositório Git.');

  const ramo = (nome: string) => ramos.find((r) => r.nome === nome);
  const ponta = () => ramo(head)?.commit ?? null;
  const commit = (id: string | null) => commits.find((c) => c.id === id);
  const exigirRepo = () => {
    if (!iniciado)
      throw new Falha(
        'semantico',
        'fatal: not a git repository. Rode "git init" antes dos outros comandos git.',
      );
  };
  const novoCommit = (msg: string, pais: string[], arquivos: string[]) => {
    if (commits.length >= MAX_COMMITS)
      throw new Falha('limite', `Limite de ${MAX_COMMITS} commits nesta simulação.`);
    const id = `c${++contador}`;
    commits.push({ id, msg, pais, ramo: head, arquivos });
    (ramo(head) as RamoG).commit = id;
    return id;
  };

  for (let i = 0; i < linhas.length; i++) {
    const n = i + 1;
    const l = (linhas[i] as string).trim();
    if (l === '' || l.startsWith('#')) continue;
    try {
      passo++;
      let m: RegExpExecArray | null;
      if (l === 'git init') {
        if (iniciado) throw new Falha('semantico', 'O repositório já foi iniciado.');
        iniciado = true;
        ramos.push({ nome: 'main', commit: null });
        foto(
          n,
          'git init cria o repositório (a pasta oculta .git) e o ramo main, ainda sem commits.',
        );
        continue;
      }
      if ((m = new RegExp(`^touch\\s+(${NOME})$`).exec(l))) {
        const arq = m[1] as string;
        const existe =
          novos.includes(arq) ||
          staged.includes(arq) ||
          (commit(ponta())?.arquivos ?? []).includes(arq);
        if (existe)
          throw new Falha(
            'limite',
            `O arquivo ${arq} já existe (esta simulação só cria arquivos novos).`,
          );
        novos.push(arq);
        foto(
          n,
          `Você criou ${arq} na pasta. Para o Git ele ainda é "não rastreado": nada foi guardado.`,
        );
        continue;
      }
      if ((m = /^git add\s+(\S+)$/.exec(l))) {
        exigirRepo();
        const alvo = m[1] as string;
        if (alvo === '.') {
          if (novos.length === 0)
            throw new Falha('semantico', 'Não há arquivos novos para adicionar.');
          staged.push(...novos);
          novos = [];
        } else {
          if (!novos.includes(alvo))
            throw new Falha(
              'semantico',
              `pathspec '${alvo}' did not match any files (crie-o com touch).`,
            );
          novos = novos.filter((x) => x !== alvo);
          staged.push(alvo);
        }
        foto(n, 'git add separa as mudanças na área de staging: é a "caixa" do próximo commit.');
        continue;
      }
      if ((m = /^git commit -m "([^"]{1,40})"$/.exec(l))) {
        exigirRepo();
        if (staged.length === 0)
          throw new Falha(
            'semantico',
            'nothing to commit: nada na área de staging. Use git add antes.',
          );
        const base = commit(ponta())?.arquivos ?? [];
        const id = novoCommit(m[1] as string, ponta() ? [ponta() as string] : [], [
          ...base,
          ...staged,
        ]);
        staged = [];
        foto(
          n,
          `git commit guarda uma foto do projeto (${id}) e o ramo ${head} passa a apontar para ela.`,
          id,
        );
        continue;
      }
      if ((m = new RegExp(`^git branch\\s+(${NOME})$`).exec(l))) {
        exigirRepo();
        const nome = m[1] as string;
        if (!ponta())
          throw new Falha('semantico', 'Faça pelo menos um commit antes de criar um ramo.');
        if (ramo(nome)) throw new Falha('semantico', `O ramo ${nome} já existe.`);
        ramos.push({ nome, commit: ponta() });
        foto(
          n,
          `git branch cria o ramo ${nome}: só uma nova etiqueta apontando para o mesmo commit. Você continua em ${head}.`,
        );
        continue;
      }
      if ((m = new RegExp(`^git switch\\s+(-c\\s+)?(${NOME})$`).exec(l))) {
        exigirRepo();
        const criar = !!m[1];
        const nome = m[2] as string;
        if (criar) {
          if (!ponta())
            throw new Falha('semantico', 'Faça pelo menos um commit antes de criar um ramo.');
          if (ramo(nome)) throw new Falha('semantico', `O ramo ${nome} já existe.`);
          ramos.push({ nome, commit: ponta() });
          head = nome;
          foto(
            n,
            `git switch -c cria o ramo ${nome} e já muda para ele: o HEAD agora aponta para ${nome}.`,
          );
        } else {
          if (!ramo(nome))
            throw new Falha('semantico', `invalid reference: o ramo ${nome} não existe.`);
          head = nome;
          foto(n, `git switch muda o HEAD para ${nome}: os próximos commits vão para esse ramo.`);
        }
        continue;
      }
      if ((m = new RegExp(`^git merge\\s+(${NOME})$`).exec(l))) {
        exigirRepo();
        const nome = m[1] as string;
        const alvo = ramo(nome);
        if (!alvo)
          throw new Falha(
            'semantico',
            `merge: ${nome} - not something we can merge (ramo inexistente).`,
          );
        if (nome === head)
          throw new Falha('semantico', 'Não dá para fazer merge de um ramo nele mesmo.');
        const meu = ponta();
        if (!alvo.commit || ancestrais(commits, meu).has(alvo.commit)) {
          foto(n, `Already up to date: ${head} já contém tudo de ${nome}.`);
          continue;
        }
        if (!meu || ancestrais(commits, alvo.commit).has(meu)) {
          (ramo(head) as RamoG).commit = alvo.commit;
          foto(
            n,
            `Fast-forward: ${head} estava atrás de ${nome} na mesma linha, então só avançou a etiqueta. Nenhum commit novo.`,
          );
          continue;
        }
        const arq = [
          ...new Set([...(commit(meu)?.arquivos ?? []), ...(commit(alvo.commit)?.arquivos ?? [])]),
        ];
        const id = novoCommit(`Merge ${nome}`, [meu as string, alvo.commit], arq);
        foto(
          n,
          `Os ramos divergiram, então o Git criou um commit de merge (${id}) com dois pais, juntando as duas histórias.`,
          id,
        );
        continue;
      }
      if (l === 'git status') {
        exigirRepo();
        saida.push(
          `No ramo ${head}${staged.length ? ` | staging: ${staged.join(', ')}` : ''}${novos.length ? ` | não rastreados: ${novos.join(', ')}` : ''}${!staged.length && !novos.length ? ' | nada a commitar' : ''}`,
        );
        foto(n, 'git status mostra em que ramo você está e o que está no staging ou fora do Git.');
        continue;
      }
      if (l === 'git log') {
        exigirRepo();
        const vistos = [...ancestrais(commits, ponta())];
        const lista = commits.filter((c) => vistos.includes(c.id)).reverse();
        saida.push(...(lista.length ? lista.map((c) => `${c.id} ${c.msg}`) : ['(sem commits)']));
        foto(
          n,
          'git log lista os commits alcançáveis a partir do HEAD, do mais novo para o mais antigo.',
        );
        continue;
      }
      if (/^git\s/.test(l))
        throw new Falha(
          'limite',
          'Este laboratório só entende init, add, commit, branch, switch, merge, status e log.',
        );
      throw new Falha(
        'sintaxe',
        'Não entendi. Exemplos: git init, touch a.txt, git add a.txt, git commit -m "primeiro".',
      );
    } catch (e) {
      if (e instanceof Falha)
        return {
          ok: false,
          erro: { linha: n, mensagem: e.message, tipo: e.tipo },
          snapshots: snaps,
        };
      throw e;
    }
  }
  return { ok: true, snapshots: snaps };
}
