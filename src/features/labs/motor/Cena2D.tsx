import type { LabDefinicao, Snapshot } from './tipos';

/** Visualização 2D da memória: a alternativa funcional ao 3D (WebGL indisponível ou preferência). */
export function Cena2D({
  snap,
  cena = 'memoria',
}: {
  snap: Snapshot;
  cena?: LabDefinicao['cena'];
}) {
  return (
    <div className="flex min-h-48 flex-col gap-3 rounded-2xl border border-border bg-bg p-4">
      <p className="m-0 text-sm text-muted">Memória (modelo conceitual, não são endereços reais)</p>
      {snap.variaveis.length === 0 ? (
        <p className="m-0 text-muted">
          Nenhum compartimento ainda. Execute um passo para criar o primeiro.
        </p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3 p-0">
          {snap.variaveis.map((v) => (
            <li
              key={v.nome}
              className={`flex flex-col items-center gap-1 rounded-xl border-2 p-3 ${
                v.alteradaAgora ? 'border-accent bg-accent-soft' : 'border-border bg-surface'
              }`}
            >
              <span className="font-mono text-sm text-muted">
                {v.tipo} {v.nome}
              </span>
              <span className="font-mono text-3xl font-bold">{v.valor}</span>
              {v.alteradaAgora && <span className="text-xs font-semibold">● escrito agora</span>}
            </li>
          ))}
        </ul>
      )}
      {cena === 'excecao' && snap.excecao && (
        <p
          role="alert"
          className={`m-0 rounded-xl border-2 p-3 font-mono text-sm font-bold ${snap.excecao.fase === 'capturada' ? 'border-success bg-accent-soft' : 'border-danger bg-primary-soft'}`}
        >
          ⚠ {snap.excecao.tipo}: {snap.excecao.mensagem} ({snap.excecao.fase})
        </p>
      )}
      {(cena === 'pilha' || cena === 'excecao') && (
        <div className="flex flex-col gap-2" aria-live="polite">
          <p className="m-0 text-sm text-muted">
            Pilha de chamadas (o quadro de cima é o que está executando)
          </p>
          <ol className="m-0 flex list-none flex-col-reverse gap-2 p-0">
            {(snap.pilha ?? []).map((q, i) => (
              <li
                key={i}
                className={`rounded-xl border-2 p-2 font-mono text-sm ${q.ativo ? 'border-accent bg-accent-soft' : 'border-border bg-surface'}`}
              >
                <strong>
                  {q.nome}({q.args})
                </strong>
                {q.vars.map((v) => (
                  <span key={v.nome} className="ml-3">
                    {v.nome} = {v.valor}
                  </span>
                ))}
                {q.retorno !== null && (
                  <span className="ml-3 font-bold text-success">return {q.retorno}</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}
      {cena === 'array' && (
        <div className="flex flex-col gap-3" aria-live="polite">
          {(snap.arrays ?? []).map((a) => (
            <div key={a.nome}>
              <p className="m-0 mb-1 font-mono text-sm text-muted">
                {a.nome}.length = {a.valores.length}
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label={`Array ${a.nome}`}>
                {a.valores.map((v, i) => (
                  <li
                    key={i}
                    className={`flex min-w-14 flex-col items-center rounded-lg border-2 px-3 py-1 font-mono ${
                      a.escrito === i
                        ? 'border-success bg-accent-soft'
                        : a.lidos.includes(i)
                          ? 'border-accent bg-primary-soft'
                          : 'border-border bg-surface'
                    }`}
                  >
                    <span className="text-xs text-muted">[{i}]</span>
                    <strong className="text-xl">{v}</strong>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {cena === 'heranca' && snap.chamada && (
        <p
          role="status"
          className="m-0 rounded-xl border-2 border-accent bg-accent-soft p-3 font-mono text-sm"
        >
          {snap.chamada.ref}.{snap.chamada.metodo}(): variável {snap.chamada.estatico}, objeto real{' '}
          {snap.chamada.real} → executa {snap.chamada.definidoEm}.{snap.chamada.metodo}()
        </p>
      )}
      {(cena === 'objetos' || cena === 'heranca') && (
        <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
          <section aria-label="Pilha (referências)" className="flex flex-col gap-2">
            <h3 className="m-0 text-sm font-semibold text-muted">Pilha: variáveis e referências</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {(snap.refs ?? []).map((r) => (
                <li
                  key={r.nome}
                  className={`rounded-xl border-2 p-2 font-mono text-sm ${r.alteradaAgora ? 'border-accent bg-accent-soft' : 'border-border bg-surface'}`}
                >
                  {r.classe} {r.nome} → {r.alvo === null ? 'null' : `objeto #${r.alvo}`}
                </li>
              ))}
              {snap.variaveis.map((v) => (
                <li
                  key={v.nome}
                  className={`rounded-xl border-2 p-2 font-mono text-sm ${v.alteradaAgora ? 'border-accent bg-accent-soft' : 'border-border bg-surface'}`}
                >
                  int {v.nome} = {v.valor}
                </li>
              ))}
            </ul>
          </section>
          <section aria-label="Heap (objetos)" className="flex flex-col gap-2">
            <h3 className="m-0 text-sm font-semibold text-muted">Heap: objetos</h3>
            {(snap.heap ?? []).length === 0 && (
              <p className="m-0 text-muted">Nenhum objeto ainda.</p>
            )}
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {(snap.heap ?? []).map((o) => (
                <li
                  key={o.id}
                  className={`rounded-xl border-2 p-2 font-mono text-sm ${o.inalcancavel ? 'border-dashed border-border bg-surface opacity-60' : o.criadoAgora ? 'border-accent bg-accent-soft' : 'border-border bg-surface'}`}
                >
                  <strong>
                    #{o.id} {(o.cadeia ?? [o.classe]).join(' ▸ ')}
                  </strong>
                  {o.inalcancavel && <span> — sem referência (elegível para o GC)</span>}
                  <ul className="m-0 list-none p-0">
                    {o.campos.map((c) => (
                      <li key={c.nome} className={c.alteradoAgora ? 'font-bold text-accent' : ''}>
                        {c.nome}:{' '}
                        {c.valor === null
                          ? 'null'
                          : typeof c.valor === 'string'
                            ? `"${c.valor}"`
                            : String(c.valor)}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
      {cena === 'condicional' && snap.decisao && (
        <div className="flex flex-col gap-2" aria-live="polite">
          <p
            className={`m-0 rounded-xl border-2 p-3 font-mono ${
              snap.decisao.resultado === null
                ? 'border-border'
                : snap.decisao.resultado
                  ? 'border-success bg-accent-soft'
                  : 'border-danger bg-primary-soft'
            }`}
          >
            Condição: {snap.decisao.condicao}
            {snap.decisao.resultado !== null && (
              <strong> → {snap.decisao.resultado ? 'verdadeiro' : 'falso'}</strong>
            )}
          </p>
          <ul className="m-0 flex list-none gap-3 p-0">
            {snap.decisao.rotulos.map((r, i) => (
              <li
                key={r}
                className={`flex-1 rounded-xl border-2 p-3 text-center font-mono text-sm ${
                  snap.decisao?.escolhido === i
                    ? 'border-success bg-accent-soft font-bold'
                    : 'border-border bg-surface text-muted'
                }`}
              >
                {r}
                <br />
                {snap.decisao?.escolhido === i ? '✔ executou' : 'não executou'}
              </li>
            ))}
          </ul>
        </div>
      )}
      {cena === 'esteira' && (
        <div className="flex flex-col gap-2" aria-live="polite">
          <p className="m-0 font-mono text-sm">
            {snap.laco ? `Laço: ${snap.laco.condicao}` : 'O laço ainda não começou.'} · voltas:{' '}
            <strong>{snap.iteracoes}</strong>
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Caixas movidas">
            {Array.from({ length: Math.min(snap.iteracoes, 12) }, (_, k) => (
              <li
                key={k}
                className="rounded-lg border-2 border-accent bg-accent-soft px-3 py-2 font-mono"
              >
                📦 {k}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
