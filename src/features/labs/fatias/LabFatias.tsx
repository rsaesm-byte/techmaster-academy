import { useId, useState } from 'react';
import { useDesafioLab } from '../useDesafioLab';
import {
  type Alvo,
  avaliarFatia,
  DICAS_FATIAS,
  fatiar,
  lerInteiro,
  LISTA,
  META_FATIAS,
} from './fatiasModelo';

const NOMES: Record<Alvo, string> = {
  inverter: 'inversa',
  pares: 'posições pares',
  ultimos: 'três últimos',
};

export function LabFatias() {
  const { concluido, marcar } = useDesafioLab('fatias');
  const id = useId();
  const [campos, setCampos] = useState({ inicio: '', fim: '', passo: '' });
  const [guardados, setGuardados] = useState<Record<Alvo, boolean>>({
    inverter: false,
    pares: false,
    ultimos: false,
  });
  const [veredito, setVeredito] = useState<{ ok: boolean; feedback: string } | null>(null);
  const [dicas, setDicas] = useState(0);

  const ini = lerInteiro(campos.inicio);
  const fim = lerInteiro(campos.fim);
  const pas = lerInteiro(campos.passo);
  const invalido = ini === 'invalido' || fim === 'invalido' || pas === 'invalido';
  const num = (x: number | null | 'invalido') => (x === 'invalido' ? null : x);
  const f = invalido
    ? { indices: [], valores: [], erro: 'Use só números inteiros (ou deixe em branco).' }
    : fatiar(LISTA, num(ini), num(fim), num(pas));
  const expressao = `lista[${campos.inicio.trim()}:${campos.fim.trim()}${campos.passo.trim() ? ':' + campos.passo.trim() : ''}]`;

  function guardar(alvo: Alvo) {
    const r = avaliarFatia(alvo, f);
    setVeredito(r);
    if (!r.ok) return;
    const novo = { ...guardados, [alvo]: true };
    setGuardados(novo);
    if (novo.inverter && novo.pares && novo.ultimos) marcar();
  }
  function mudar(campo: 'inicio' | 'fim' | 'passo', valor: string) {
    setCampos((c) => ({ ...c, [campo]: valor }));
    setVeredito(null);
  }

  return (
    <section aria-label="Fatiamento de listas" className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-3">
        {(['inicio', 'fim', 'passo'] as const).map((c) => (
          <div key={c} className="flex flex-col gap-1">
            <label htmlFor={`${id}-${c}`} className="font-bold">
              {c === 'inicio' ? 'Início' : c === 'fim' ? 'Fim' : 'Passo'}
            </label>
            <input
              id={`${id}-${c}`}
              value={campos[c]}
              onChange={(e) => mudar(c, e.target.value)}
              inputMode="numeric"
              placeholder="vazio"
              className="min-h-11 w-24 rounded-lg border border-border bg-bg px-3"
            />
          </div>
        ))}
      </div>

      <p className="m-0 font-mono text-lg">{expressao}</p>

      <ul aria-label="Lista com posições" className="m-0 flex list-none gap-1 p-0">
        {LISTA.map((v, i) => {
          const dentro = f.indices.includes(i);
          return (
            <li
              key={v}
              aria-label={`${v}, posição ${i}, negativa ${i - LISTA.length}${dentro ? ', na fatia' : ''}`}
              className={`flex min-w-11 flex-col items-center rounded-lg border p-1 ${dentro ? 'border-primary border-4 bg-primary-soft font-bold' : 'border-border'}`}
            >
              <span className="text-xs text-muted">{i}</span>
              <span className="text-xl">{v}</span>
              <span className="text-xs text-muted">{i - LISTA.length}</span>
            </li>
          );
        })}
      </ul>

      <div role="status" className="rounded-xl border border-border bg-surface p-3">
        {f.erro ? (
          <p className="m-0 text-danger">{f.erro}</p>
        ) : (
          <p className="m-0 font-bold">
            Resultado: [{f.valores.map((x) => `'${x}'`).join(', ')}]
            {f.indices.length ? ` · posições ${f.indices.join(', ')}` : ' · fatia vazia'}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-4">
        <p className="m-0 font-bold">
          Desafio {concluido && <span className="text-success">✓ concluído</span>}
        </p>
        <p className="m-0">{META_FATIAS}</p>
        <p className="m-0 text-sm">
          {(Object.keys(NOMES) as Alvo[])
            .map((k) => `${NOMES[k]}: ${guardados[k] ? '✓' : 'pendente'}`)
            .join(' · ')}
        </p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(NOMES) as Alvo[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => guardar(k)}
              className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-on-primary"
            >
              Guardar como {NOMES[k]}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setDicas((d) => Math.min(3, d + 1))}
            disabled={dicas >= 3}
            className="min-h-11 rounded-lg border border-border bg-bg px-4 disabled:opacity-50"
          >
            Pedir dica {dicas < 3 ? `(${dicas + 1} de 3)` : ''}
          </button>
        </div>
        {veredito && (
          <p
            role="status"
            className={`m-0 rounded-lg border p-2 ${veredito.ok ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft'}`}
          >
            {veredito.ok ? '✓ ' : '✗ '}
            {veredito.feedback}
          </p>
        )}
        {dicas > 0 && (
          <ol className="m-0 pl-5">
            {DICAS_FATIAS.slice(0, dicas).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default LabFatias;
