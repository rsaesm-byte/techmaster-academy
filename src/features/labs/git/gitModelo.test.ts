import { describe, expect, it } from 'vitest';
import { executarGit, ancestrais, type SnapGit } from './gitModelo';
import { CODIGO_INICIAL_GIT, alcancadosPor, esperadoGit, verificarGit } from './labGit';

const ultimo = (r: { snapshots: SnapGit[] }) => r.snapshots[r.snapshots.length - 1] as SnapGit;
const BASE = 'git init\ntouch a.txt\ngit add a.txt\ngit commit -m "base"\n';

describe('modelo de Git', () => {
  it('código inicial faz fast-forward e main alcança 2 commits', () => {
    const r = executarGit(CODIGO_INICIAL_GIT);
    expect(r.ok).toBe(true);
    expect(esperadoGit(r.snapshots)).toBe('2');
    expect(ultimo(r).commits.some((c) => c.pais.length === 2)).toBe(false);
  });
  it('ramos divergentes geram commit de merge com dois pais', () => {
    const r = executarGit(
      `${BASE}git switch -c f\ntouch b.txt\ngit add b.txt\ngit commit -m "b"\ngit switch main\ntouch c.txt\ngit add c.txt\ngit commit -m "c"\ngit merge f`,
    );
    expect(r.ok).toBe(true);
    const f = ultimo(r);
    expect(f.commits).toHaveLength(4);
    expect(f.commits[3]!.pais).toHaveLength(2);
    expect(f.commits[3]!.arquivos.sort()).toEqual(['a.txt', 'b.txt', 'c.txt']);
    expect(alcancadosPor(f, 'main')).toBe(4);
    expect(verificarGit(r.snapshots).ok).toBe(true);
  });
  it('fast-forward não passa no desafio', () => {
    const r = executarGit(CODIGO_INICIAL_GIT);
    expect(verificarGit(r.snapshots).ok).toBe(false);
  });
  it('erros didáticos', () => {
    expect(executarGit('git commit -m "x"')).toMatchObject({ ok: false, erro: { linha: 1 } });
    expect(executarGit('git init\ngit commit -m "x"')).toMatchObject({ ok: false });
    expect(executarGit('git init\ngit switch x')).toMatchObject({ ok: false });
    expect(executarGit(`${BASE}git merge main`)).toMatchObject({ ok: false });
    expect(executarGit('git init\ngit add x')).toMatchObject({ ok: false });
    expect(executarGit('git push')).toMatchObject({ ok: false, erro: { tipo: 'limite' } });
    expect(executarGit('banana')).toMatchObject({ ok: false, erro: { tipo: 'sintaxe' } });
  });
  it('status e log escrevem no console; merge repetido é "up to date"', () => {
    const r = executarGit(`${BASE}git branch t\ngit merge t\ngit status\ngit log`);
    expect(r.ok).toBe(true);
    expect(ultimo(r).saida.join('|')).toContain('c1 base');
    expect(ancestrais(ultimo(r).commits, 'c1').size).toBe(1);
  });
  it('limita commits', () => {
    let s = 'git init\n';
    for (let i = 0; i < 13; i++) s += `touch f${i}\ngit add .\ngit commit -m "m"\n`;
    expect(executarGit(s)).toMatchObject({ ok: false, erro: { tipo: 'limite' } });
  });
});
