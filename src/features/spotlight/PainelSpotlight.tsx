import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { catalogo } from '@/content';
import { buscar, construirIndice } from '@/engines/busca';

const indice = construirIndice(catalogo);

const ROTULO = { aula: 'Aula', termo: 'Glossário', laboratorio: 'Laboratório' } as const;

const ATALHOS = [
  { rota: '/', titulo: 'Painel', trecho: 'Sua visão geral' },
  { rota: '/escolas', titulo: 'Trilhas', trecho: 'A jornada do iniciante ao avançado' },
  {
    rota: '/onde-parei',
    titulo: 'Onde parei',
    trecho: 'Continue as aulas e disciplinas já começadas',
  },
  { rota: '/revisao', titulo: 'Revisão', trecho: 'Reveja o que está para esquecer' },
  { rota: '/progresso', titulo: 'Meu progresso', trecho: 'XP, nível e desafios' },
  { rota: '/labs', titulo: 'Laboratórios', trecho: 'Simulações para experimentar' },
  {
    rota: '/teoria',
    titulo: 'Biblioteca de teoria',
    trecho: 'Todas as páginas de teoria por disciplina',
  },
  { rota: '/glossario', titulo: 'Glossário', trecho: 'Termos explicados em palavras simples' },
  { rota: '/configuracoes', titulo: 'Configurações', trecho: 'Tema, movimento e sincronização' },
];

interface Linha {
  rota: string;
  titulo: string;
  subtitulo: string;
  trecho: string;
}

interface Props {
  aoFechar: () => void;
}

/** Painel de busca rápida (Ctrl+K / ⌘K): aulas, termos, laboratórios e atalhos para as abas. */
export default function PainelSpotlight({ aoFechar }: Props) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const entrada = useRef<HTMLInputElement>(null);
  const navegar = useNavigate();

  const linhas = useMemo<Linha[]>(() => {
    const t = q.trim();
    if (t.length < 2) {
      const f = t.toLowerCase();
      return ATALHOS.filter((a) => !f || a.titulo.toLowerCase().includes(f)).map((a) => ({
        rota: a.rota,
        titulo: a.titulo,
        subtitulo: 'Ir para',
        trecho: a.trecho,
      }));
    }
    return buscar(indice, t, 8).map((r) => ({
      rota: r.rota,
      titulo: r.titulo,
      subtitulo: `${ROTULO[r.tipo]} · ${r.subtitulo}`,
      trecho: r.trecho,
    }));
  }, [q]);

  useEffect(() => {
    entrada.current?.focus();
  }, []);

  const ir = (l: Linha | undefined) => {
    if (!l) return;
    aoFechar();
    void navegar(l.rota);
  };

  const aoTecla = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      aoFechar();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSel((s) => (linhas.length ? (s + 1) % linhas.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSel((s) => (linhas.length ? (s - 1 + linhas.length) % linhas.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      ir(linhas[sel]);
    } else if (e.key === 'Tab') {
      e.preventDefault(); // o foco fica na caixa de busca enquanto o painel está aberto
    }
  };

  const ativa = linhas[sel] ? `tm-spot-${sel}` : undefined;
  return (
    <div className="tm-spot-fundo" data-testid="spotlight">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Fechar busca"
        className="tm-spot-cobre"
        onClick={aoFechar}
      />
      <div role="dialog" aria-modal="true" aria-label="Busca rápida" className="tm-spot">
        <div className="tm-spot-topo">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            ref={entrada}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="tm-spot-lista"
            aria-activedescendant={ativa}
            aria-label="Buscar aulas, termos, laboratórios e abas"
            placeholder="Buscar aulas, termos, laboratórios…"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            className="tm-spot-entrada"
            onKeyDown={aoTecla}
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="tm-spot-tecla">Esc</kbd>
        </div>
        <ul id="tm-spot-lista" role="listbox" aria-label="Resultados" className="tm-spot-lista">
          {linhas.length === 0 && (
            <li role="presentation" className="tm-spot-vazio">
              Nada encontrado para “{q}”.
            </li>
          )}
          {linhas.map((l, i) => (
            // O teclado é tratado pela caixa de busca (combobox); o clique é só para o mouse.
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events
            <li
              key={`${l.rota}-${i}`}
              id={`tm-spot-${i}`}
              role="option"
              aria-selected={i === sel}
              className={`tm-spot-item${i === sel ? ' tm-spot-item-sel' : ''}`}
              onMouseMove={() => setSel(i)}
              onClick={() => ir(l)}
            >
              <span className="tm-spot-sub">{l.subtitulo}</span>
              <span className="tm-spot-titulo">{l.titulo}</span>
              <span className="tm-spot-trecho">{l.trecho}</span>
            </li>
          ))}
        </ul>
        <p className="tm-spot-rodape">↑↓ para escolher · Enter para abrir · Esc para fechar</p>
      </div>
    </div>
  );
}
