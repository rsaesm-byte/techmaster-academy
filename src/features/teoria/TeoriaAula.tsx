import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { catalogo } from '@/content';
import { carregarTeoria } from '@/content/teoria';
import type { BlocoTeoria, SecaoTeoria, Teoria, VarianteDestaque } from '@/domain/teoria';
import { AbasCarrossel } from '@/features/catalogo/AbasCarrossel';
import { NaoEncontrada } from '@/features/NaoEncontrada';
import { BlocoCodigo } from '@/ui/BlocoCodigo';
import { TextoRico } from '@/ui/TextoRico';
import { formatarLinha } from '@/ui/formatarLinha';

const DESTAQUES: Record<VarianteDestaque, { icone: string; rotulo: string }> = {
  ideia: { icone: '💡', rotulo: 'Ideia central' },
  atencao: { icone: '⚠️', rotulo: 'Atenção' },
  dica: { icone: '✅', rotulo: 'Dica prática' },
  exemplo: { icone: '🧪', rotulo: 'Exemplo' },
  erro: { icone: '❌', rotulo: 'Erro comum' },
  curiosidade: { icone: '✨', rotulo: 'Curiosidade' },
};

function palavras(t: Teoria): number {
  return JSON.stringify(t.abas).split(/\s+/).length;
}

function Bloco({ b }: { b: BlocoTeoria }) {
  switch (b.tipo) {
    case 'texto':
      return <TextoRico texto={b.texto} className="max-w-[72ch] leading-7" />;
    case 'lista': {
      const Tag = b.ordenada ? 'ol' : 'ul';
      return (
        <Tag className="m-0 flex max-w-[72ch] flex-col gap-1.5 pl-6 leading-7">
          {b.itens.map((i, k) => (
            <li key={k}>{formatarLinha(i)}</li>
          ))}
        </Tag>
      );
    }
    case 'destaque': {
      const d = DESTAQUES[b.variante];
      return (
        <aside className="teo-destaque" data-variante={b.variante}>
          <p className="teo-destaque-rotulo">
            <span aria-hidden="true">{d.icone}</span> {b.titulo ?? d.rotulo}
          </p>
          <TextoRico texto={b.texto} className="leading-7" />
        </aside>
      );
    }
    case 'tabela':
      return (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="teo-tabela">
            {b.legenda && <caption>{b.legenda}</caption>}
            <thead>
              <tr>
                {b.cabecalho.map((c, i) => (
                  <th key={i} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.linhas.map((l, i) => (
                <tr key={i}>
                  {l.map((c, j) => (
                    <td key={j}>{formatarLinha(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'codigo':
      return (
        <div className="flex flex-col gap-1">
          <BlocoCodigo codigo={{ linguagem: b.linguagem, fonte: b.fonte }} />
          {b.legenda && <p className="m-0 text-sm text-muted">{formatarLinha(b.legenda)}</p>}
        </div>
      );
    case 'passos':
      return (
        <ol className="teo-passos">
          {b.itens.map((p, i) => (
            <li key={i}>
              <span className="teo-passo-n" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <p className="m-0 font-semibold">{p.titulo}</p>
                <TextoRico texto={p.texto} className="leading-7" />
              </div>
            </li>
          ))}
        </ol>
      );
    case 'conceitos':
      return (
        <dl className="teo-conceitos">
          {b.itens.map((c, i) => (
            <div key={i} className="teo-conceito">
              <dt>{c.termo}</dt>
              <dd>{formatarLinha(c.texto)}</dd>
            </div>
          ))}
        </dl>
      );
  }
}

function Secao({ s, n }: { s: SecaoTeoria; n: number }) {
  return (
    <section className="teo-secao" aria-labelledby={`sec-${n}`}>
      <h3 id={`sec-${n}`} className="teo-secao-titulo">
        <span className="teo-secao-n" aria-hidden="true">
          {n}
        </span>
        {s.titulo}
      </h3>
      <div className="flex flex-col gap-4">
        {s.blocos.map((b, i) => (
          <Bloco key={i} b={b} />
        ))}
      </div>
    </section>
  );
}

export default function TeoriaAulaRota() {
  const { aulaId = '' } = useParams();
  const aula = catalogo.aulas.get(aulaId);
  const [teoria, setTeoria] = useState<Teoria | null | undefined>(undefined);
  const [params, setParams] = useSearchParams();

  useEffect(() => {
    let vivo = true;
    void carregarTeoria(aulaId).then((t) => vivo && setTeoria(t));
    return () => {
      vivo = false;
    };
  }, [aulaId]);

  if (!aula || teoria === null) return <NaoEncontrada />;
  if (teoria === undefined) return <p role="status">Carregando a teoria…</p>;

  const local = catalogo.localizar(aula.id);
  const idAba = params.get('aba');
  const indice = Math.max(
    0,
    teoria.abas.findIndex((a) => a.id === idAba),
  );
  const aba = teoria.abas[indice];
  if (!aba) return <NaoEncontrada />;
  const proxima = teoria.abas[indice + 1];
  const anterior = teoria.abas[indice - 1];
  const minutos = Math.max(1, Math.round(palavras(teoria) / 190));

  function ir(id: string) {
    setParams({ aba: id }, { replace: true });
    window.scrollTo?.({ top: 0 });
  }

  return (
    <div className="teo flex flex-col gap-6" data-cor={aba.cor}>
      <header className="teo-capa">
        <p className="m-0 text-sm font-semibold text-muted">
          📖 TEORIA COMPLETA · {local?.disciplina.titulo} · {local?.modulo.titulo}
        </p>
        <h1 className="m-0 text-3xl font-bold tracking-tight">{aula.titulo}</h1>
        <p className="m-0 max-w-[70ch] text-lg text-muted">{teoria.resumo}</p>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="teo-chip">⏱ cerca de {minutos} min de leitura</span>
          <span className="teo-chip">🗂 {teoria.abas.length} partes</span>
          <Link to={`/aula/${aula.id}`} className="teo-chip teo-chip-link">
            ← Ir para a aula e os exercícios
          </Link>
        </div>
      </header>

      <AbasCarrossel
        abas={teoria.abas.map((a, i) => ({
          id: a.id,
          rotulo: `${a.icone} ${a.titulo}`,
          detalhe: `parte ${i + 1} de ${teoria.abas.length}`,
        }))}
        ativa={aba.id}
        onMudar={ir}
        rotulo="Partes da teoria"
      >
        <div className="flex flex-col gap-8" key={aba.id}>
          <h2 className="teo-aba-titulo">
            <span aria-hidden="true">{aba.icone}</span> {aba.titulo}
          </h2>
          {aba.secoes.map((s, i) => (
            <Secao key={i} s={s} n={i + 1} />
          ))}
          <nav aria-label="Navegar entre as partes" className="flex flex-wrap gap-3">
            {proxima ? (
              <button
                type="button"
                onClick={() => ir(proxima.id)}
                className="min-h-12 rounded-lg bg-primary px-5 font-semibold text-on-primary"
              >
                Próxima parte: {proxima.titulo} →
              </button>
            ) : (
              <Link
                to={`/aula/${aula.id}`}
                className="inline-flex min-h-12 items-center rounded-lg bg-primary px-5 font-semibold text-on-primary"
              >
                Fazer a aula e os exercícios →
              </Link>
            )}
            {anterior && (
              <button
                type="button"
                onClick={() => ir(anterior.id)}
                className="min-h-12 rounded-lg border border-border px-5 font-medium hover:bg-surface-2"
              >
                ← Parte anterior
              </button>
            )}
          </nav>
        </div>
      </AbasCarrossel>
    </div>
  );
}
