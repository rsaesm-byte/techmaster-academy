import { useCallback, useEffect, useState } from 'react';
import type { Tentativa } from '@/domain/progresso';
import type { ProgressRepository } from '@/persistence/ProgressRepository';
import { useRepositorioOpcional } from '@/persistence/RepositorioProvider';

/** Os desafios dos laboratórios são guardados como tentativas da "aula" `lab:<id>`. */
export const chaveLab = (labId: string) => `lab:${labId}`;
const QUESTAO = 'desafio';

export async function labsConcluidos(
  repo: ProgressRepository,
  ids: string[],
): Promise<Set<string>> {
  const r = new Set<string>();
  await Promise.all(
    ids.map(async (id) => {
      const t = await repo.listarTentativas(chaveLab(id));
      if (t.some((x) => x.questaoId === QUESTAO && x.correta)) r.add(id);
    }),
  );
  return r;
}

/** Lembra se o desafio do laboratório já foi vencido (salvo no progresso do aluno). */
export function useDesafioLab(labId: string) {
  const repo = useRepositorioOpcional();
  const [concluido, setConcluido] = useState(false);

  useEffect(() => {
    if (!repo) return;
    let ativo = true;
    void labsConcluidos(repo, [labId]).then((s) => {
      if (ativo && s.has(labId)) setConcluido(true);
    });
    return () => {
      ativo = false;
    };
  }, [repo, labId]);

  const marcar = useCallback(() => {
    if (concluido) return;
    setConcluido(true);
    if (!repo) return;
    const t: Tentativa = {
      id: crypto.randomUUID(),
      aulaId: chaveLab(labId),
      questaoId: QUESTAO,
      correta: true,
      resposta: null,
      pistasUsadas: 0,
      respostaRevelada: false,
      tempoMs: 0,
      em: new Date().toISOString(),
    };
    void repo.registrarTentativa(t);
  }, [repo, labId, concluido]);

  return { concluido, marcar };
}
