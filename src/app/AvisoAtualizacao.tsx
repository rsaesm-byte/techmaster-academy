import { useEffect, useState, useSyncExternalStore } from 'react';
import { iniciarChecagens, lerPendente, ouvirPendente, dispensar } from '@/app/avisoStore';
import { verificarAtualizacao } from '@/app/offline';
import { APP_BUILD, adiarAviso, formatarVersao, type Adiamento } from '@/app/versao';

type Passo = 'espera' | 'rodando' | 'ok';

const pausa = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Cartão animado "Nova versão pronta": atualizar agora (com progresso) ou lembrar depois. */
export function AvisoAtualizacao() {
  const versao = useSyncExternalStore(ouvirPendente, lerPendente, () => null);
  const [atualizando, setAtualizando] = useState(false);
  const [passos, setPassos] = useState<Record<'local' | 'baixar', Passo>>({
    local: 'espera',
    baixar: 'espera',
  });
  const [visivel, setVisivel] = useState(false);
  const [pronto, setPronto] = useState(false);

  useEffect(() => iniciarChecagens(), []);
  useEffect(() => {
    if (!versao) return;
    const id = requestAnimationFrame(() => setVisivel(true));
    return () => cancelAnimationFrame(id);
  }, [versao]);

  if (!versao) return null;

  async function atualizar() {
    setAtualizando(true);
    setPassos({ local: 'rodando', baixar: 'espera' });
    // O progresso fica no navegador (IndexedDB) e é gravado na hora; a pausa deixa isso visível.
    await pausa(450);
    setPassos({ local: 'ok', baixar: 'rodando' });
    const resultado = await verificarAtualizacao();
    setPassos({ local: 'ok', baixar: 'ok' });
    setPronto(true);
    await pausa(550);
    // 'aplicando' recarrega sozinho; nos outros casos (cache do Pages atrasado) recarregamos.
    if (resultado !== 'aplicando') window.location.reload();
  }

  function depois(tipo: Adiamento) {
    if (versao && versao !== '?') adiarAviso(versao, tipo);
    setVisivel(false);
    window.setTimeout(dispensar, 320);
  }

  const progresso = (passos.local === 'ok' ? 50 : 0) + (passos.baixar === 'ok' ? 50 : 0);
  const marca = (p: Passo) => (p === 'ok' ? '✓' : p === 'rodando' ? '…' : '');

  return (
    <div
      role="alertdialog"
      aria-label="Nova versão disponível"
      className={`upd-card ${visivel ? 'in' : ''} ${pronto ? 'done' : ''}`}
    >
      <div className="uc-glow" aria-hidden="true" />
      <div className="uc-top">
        <span className="uc-ic" aria-hidden="true">
          🚀
        </span>
        <div className="uc-t">
          <b>
            {atualizando
              ? pronto
                ? 'Pronto! Reiniciando…'
                : 'Atualizando…'
              : 'Nova versão pronta ✨'}
          </b>
          {!atualizando && (
            <small>
              {versao === '?'
                ? 'Há melhorias esperando por você.'
                : `Você está na versão de ${formatarVersao(APP_BUILD)}; a nova é de ${formatarVersao(versao)}.`}
            </small>
          )}
        </div>
        {!atualizando && (
          <button
            type="button"
            className="uc-x"
            aria-label="Fechar e lembrar depois"
            onClick={() => depois('4h')}
          >
            ✕
          </button>
        )}
      </div>
      {!atualizando ? (
        <>
          <ul className="uc-list">
            <li>🛟 Seu progresso, notas e configurações não são apagados</li>
            <li>📴 O modo offline continua funcionando</li>
            <li>⚡ Leva só alguns segundos</li>
          </ul>
          <div className="uc-act">
            <button type="button" className="uc-go" onClick={() => void atualizar()}>
              <span>Atualizar agora</span>
            </button>
            <div className="uc-later">
              <span>Lembrar em</span>
              <button type="button" onClick={() => depois('1h')}>
                1 h
              </button>
              <button type="button" onClick={() => depois('4h')}>
                4 h
              </button>
              <button type="button" onClick={() => depois('amanha')}>
                amanhã
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="uc-steps" role="status">
          <div className={`uc-st ${passos.local}`}>
            <i aria-hidden="true">{marca(passos.local)}</i>Salvando seu progresso neste aparelho
          </div>
          <div className={`uc-st ${passos.baixar}`}>
            <i aria-hidden="true">{marca(passos.baixar)}</i>Baixando a versão nova
          </div>
          <div className="uc-bar" aria-hidden="true">
            <span style={{ width: `${Math.max(6, progresso)}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}
