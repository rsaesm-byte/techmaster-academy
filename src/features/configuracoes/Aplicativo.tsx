import { useState } from 'react';
import { BotaoAtualizar } from '@/app/BotaoAtualizar';
import {
  notificacoesSuportadas,
  pedirPermissaoNotificacao,
  permissaoNotificacao,
} from '@/app/notificacao';
import { APP_BUILD, formatarVersao } from '@/app/versao';

const TEXTO = {
  granted: 'Ativado: você será avisado quando houver versão nova e o app estiver em segundo plano.',
  denied: 'Bloqueado no navegador. Libere as notificações deste site nas configurações dele.',
  default: 'Desativado. Ative para ser avisado quando houver versão nova.',
  indisponivel: 'Este navegador não oferece notificações.',
} as const;

export function Aplicativo() {
  const [permissao, setPermissao] = useState(permissaoNotificacao());
  return (
    <section
      aria-labelledby="aplicativo-titulo"
      className="rounded-xl border border-border bg-surface p-6"
    >
      <h2 id="aplicativo-titulo" className="text-lg font-semibold">
        Aplicativo
      </h2>
      <p className="mt-1 text-sm text-muted">
        Versão instalada:{' '}
        {APP_BUILD === 'dev' ? 'desenvolvimento' : formatarVersao(APP_BUILD, true)}. Seu progresso e
        suas configurações não são apagados ao atualizar.
      </p>
      <div className="mt-3 flex flex-wrap items-start gap-4">
        <BotaoAtualizar />
        {notificacoesSuportadas() && permissao !== 'granted' && permissao !== 'denied' && (
          <button
            type="button"
            onClick={() => void pedirPermissaoNotificacao().then(setPermissao)}
            className="inline-flex min-h-11 items-center rounded-lg border border-border bg-surface px-4 text-sm font-semibold hover:bg-surface-2"
          >
            Ativar avisos de versão nova
          </button>
        )}
      </div>
      <p className="mt-2 text-sm text-muted" role="status">
        {TEXTO[permissao]}
      </p>
    </section>
  );
}
