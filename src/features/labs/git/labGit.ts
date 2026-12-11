import { ancestrais, type SnapGit } from './gitModelo';

export const CODIGO_INICIAL_GIT = `git init
touch a.txt
git add a.txt
git commit -m "primeiro"
git switch -c feature
touch b.txt
git add b.txt
git commit -m "segundo"
git switch main
git merge feature`;

export const PREVISAO_GIT = 'Quantos commits o ramo main alcança no final?';

export const alcancadosPor = (s: SnapGit, nome: string): number =>
  ancestrais(s.commits, s.ramos.find((r) => r.nome === nome)?.commit ?? null).size;

export const esperadoGit = (s: SnapGit[]): string =>
  String(alcancadosPor(s[s.length - 1] as SnapGit, 'main'));

export const META_GIT =
  'Crie um ramo "feature" com um commit próprio, faça um commit diferente no main e junte os dois com merge. No final o main precisa ter um commit de merge (com dois pais) e estar de volta no HEAD.';

export const DICAS_GIT = [
  'Conceito: quando os dois ramos ganham commits diferentes depois de se separar, o merge não consegue só avançar a etiqueta (fast-forward).',
  'Direção: depois do primeiro commit, crie o ramo feature e commite nele; volte ao main, commite outra coisa e rode git merge feature.',
  'Exemplo parcial: git switch -c feature / touch b.txt / git add b.txt / git commit ... / git switch main / touch c.txt ...',
];

export function verificarGit(todos: SnapGit[]): { ok: boolean; feedback: string } {
  const f = todos[todos.length - 1] as SnapGit;
  const merge = f.commits.find((c) => c.pais.length === 2);
  if (!merge)
    return {
      ok: false,
      feedback:
        'Ainda não há commit de merge. Faça commits diferentes em main e em feature antes do git merge (senão o Git só avança a etiqueta).',
    };
  if (f.head !== 'main')
    return {
      ok: false,
      feedback: `O HEAD está em ${f.head}; volte para o main (git switch main) antes de fazer o merge.`,
    };
  const principal = f.ramos.find((r) => r.nome === 'main')?.commit;
  if (principal !== merge.id)
    return {
      ok: false,
      feedback: 'O commit de merge precisa ser a ponta do main: rode o merge estando no main.',
    };
  return {
    ok: true,
    feedback: `Correto: ${merge.id} tem dois pais e juntou as histórias. Como os ramos divergiram, houve um commit de merge em vez de fast-forward.`,
  };
}
