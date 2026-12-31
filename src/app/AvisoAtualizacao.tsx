import { useEffect, useState, useSyncExternalStore } from 'react';
import { iniciarChecagens, lerPendente, ouvirPendente, dispensar } from '@/app/avisoStore';
import {
  notificacoesSuportadas,
  notificarProgresso,
  pedirPermissaoNotificacao,
  permissaoNotificacao,
} from '@/app/notificacao';
import { verificarAtualizacao } from '@/app/offline';
import { sincronizar, useEstadoSync } from '@/sync/sincronizador';
import { APP_BUILD, adiarAviso, formatarVersao, type Adiamento } from '@/app/versao';

type Passo = 'espera' | 'rodando' | 'ok' | 'pulado' | 'erro';

const pausa = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Cartão animado "Nova versão pronta": atualizar agora (com progresso) ou lembrar depois. */
export function AvisoAtualizacao() {
  const versao = useSyncExternalStore(ouvirPendente, lerPendente, () => null);
  const [atualizando, setAtualizando] = useState(false);
  const sync = useEstadoSync();
  const [passos, setPassos] = useState<Record<'local' | 'nuvem' | 'baixar', Passo>>({
    local: 'espera',
    nuvem: 'espera',
    baixar: 'espera',
  });
  const [visivel, setVisivel] = useState(false);
  const [pronto, setPronto] = useState(false);
  const [permissao, setPermissao] = useState(permissaoNotificacao());

  useEffect(() => iniciarChecagens(), []);
  useEffect(() => {
    if (!versao) return;
    const id = requestAnimationFrame(() => setVisivel(true));
    return () => cancelAnimationFrame(id);
  }, [versao]);

  if (!versao) return null;

  async function atualizar() {
    setAtualizando(true);
    setPassos({ local: 'rodando', nuvem: 'espera', baixar: 'espera' });
    void notificarProgresso(10);
    // O progresso fica no navegador (IndexedDB) e é gravado na hora; a pausa deixa isso visível.
    await pausa(450);
    // Se a sincronização entre aparelhos estiver ligada, envia o progresso antes de reiniciar.
    if (sync.tipo === 'desligado') {
      setPassos({ local: 'ok', nuvem: 'pulado', baixar: 'rodando' });
      void notificarProgresso(65);
    } else {
      setPassos({ local: 'ok', nuvem: 'rodando', baixar: 'espera' });
      let nuvem: Passo = 'ok';
      try {
        await sincronizar();
      } catch {
        nuvem = 'erro';
      }
      setPassos({ local: 'ok', nuvem, baixar: 'rodando' });
      void notificarProgresso(65);
    }
    const resultado = await verificarAtualizacao();
    setPassos((p) => ({ ...p, baixar: 'ok' }));
    setPronto(true);
    void notificarProgresso(100);
    await pausa(550);
    // 'aplicando' recarrega sozinho; nos outros casos (cache do Pages atrasado) recarregamos.
    if (resultado !== 'aplicando') window.location.reload();
  }

  function depois(tipo: Adiamento) {
    if (versao && versao !== '?') adiarAviso(versao, tipo);
    setVisivel(false);
    window.setTimeout(dispensar, 320);
  }

  const feitos = Object.values(passos).filter(
    (p) => p === 'ok' || p === 'pulado' || p === 'erro',
  ).length;
  const rodando = Object.values(passos).filter((p) => p === 'rodando').length;
  const progresso = pronto ? 100 : Math.min(95, ((feitos + rodando * 0.5) / 3) * 100);
  const marca = (p: Passo) => (p === 'ok' ? '✓' : p === 'erro' ? '!' : '');

  return (
    <div
      role="alertdialog"
      aria-label="Nova versão disponível"
      className={`upd-card ${visivel ? 'in' : ''} ${pronto ? 'done' : ''}`}
    >
      <div className="uc-glow" aria-hidden="true" />
      <div className="uc-top">
        <span className="uc-ic" aria-hidden="true">
          <svg viewBox="0 0 64 64">
            <defs>
              <linearGradient id="ucg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#7cf" />
                <stop offset=".5" stopColor="#a78bfa" />
                <stop offset="1" stopColor="#f472b6" />
              </linearGradient>
            </defs>
            <circle
              className="uc-ring"
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="url(#ucg)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="120 56"
            />
            <g className="uc-rk">
              <path d="M32 12c7 5 10 13 9 22l-4 6h-10l-4-6c-1-9 2-17 9-22z" fill="#fff" />
              <circle cx="32" cy="27" r="4" fill="#7c5cff" />
              <path d="M23 34l-5 7 7-1M41 34l5 7-7-1" fill="#c7d2fe" />
              <path className="uc-fl" d="M28 41q4 10 8 0" fill="#fb923c" />
            </g>
          </svg>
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
              {versao === '?' ? (
                'Há melhorias esperando por você.'
              ) : (
                <>
                  Você está na versão de <b>{formatarVersao(APP_BUILD)}</b>; a nova é de{' '}
                  <b>{formatarVersao(versao)}</b>.
                </>
              )}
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
          {notificacoesSuportadas() && permissao !== 'granted' && permissao !== 'denied' && (
            <button
              type="button"
              className="uc-notif"
              onClick={() => void pedirPermissaoNotificacao().then(setPermissao)}
            >
              🔔 Avisar quando sair versão nova
            </button>
          )}
          {permissao === 'granted' && (
            <p className="uc-notif-ok" role="status">
              🔔 Avisos de versão nova ligados
            </p>
          )}
        </>
      ) : (
        <div className="uc-steps" role="status">
          <div className={`uc-st ${passos.local}`}>
            <i aria-hidden="true">{marca(passos.local)}</i>Salvando seu progresso neste aparelho
          </div>
          <div className={`uc-st ${passos.nuvem}`}>
            <i aria-hidden="true">{marca(passos.nuvem)}</i>Sincronizando entre aparelhos
          </div>
          <div className={`uc-st ${passos.baixar}`}>
            <i aria-hidden="true">{marca(passos.baixar)}</i>Baixando a versão nova
          </div>
          <div
            className="uc-bar"
            role="progressbar"
            aria-label="Progresso da atualização"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progresso)}
          >
            <span style={{ width: `${Math.max(6, progresso)}%` }} />
          </div>
          <p className="uc-pct">{Math.round(progresso)}%</p>
        </div>
      )}
    </div>
  );
}
