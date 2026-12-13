import { memo } from 'react';
import { ArteTema } from './arte';
import type { SubjectPresentation } from './apresentacao';
import { janela, PASSO } from './motor';

const R_EXT = 470;
const R_INT = 250;
const FOLGA = 1.6; // graus de espaço entre segmentos

const rad = (g: number) => (g * Math.PI) / 180;
const ponto = (r: number, g: number) =>
  `${(r * Math.cos(rad(g))).toFixed(2)},${(r * Math.sin(rad(g))).toFixed(2)}`;

/** Setor circular entre dois raios, centrado no oeste (180°). */
const SETOR = (() => {
  const a1 = 180 - PASSO / 2 + FOLGA / 2;
  const a2 = 180 + PASSO / 2 - FOLGA / 2;
  return `M${ponto(R_INT, a1)} L${ponto(R_EXT, a1)} A${R_EXT},${R_EXT} 0 0 1 ${ponto(R_EXT, a2)} L${ponto(R_INT, a2)} A${R_INT},${R_INT} 0 0 0 ${ponto(R_INT, a1)}Z`;
})();

interface Props {
  itens: readonly SubjectPresentation[];
  /** Índice lógico alvo: define o item de cada segmento (só o segmento escondido muda ao girar). */
  logico: number;
}

/**
 * Anel segmentado. O pai gira o elemento inteiro (transform); aqui só se desenha.
 * Cada segmento fica numa posição fixa da roda e mostra o item que a janela reciclável indicar.
 */
export const RadialImageWheel = memo(function RadialImageWheel({ itens, logico }: Props) {
  const slots = janela(logico, itens.length);
  return (
    <svg viewBox="-500 -500 1000 1000" className="size-full" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="radial-setor">
          <path d={SETOR} />
        </clipPath>
      </defs>
      {slots.map((s) => {
        const item = s.indice === null ? undefined : itens[s.indice];
        const ativo = s.deslocamento === 0;
        return (
          <g
            key={s.slot}
            transform={`rotate(${s.slot * PASSO})`}
            data-slot={s.slot}
            data-item={item?.id ?? ''}
          >
            <g clipPath="url(#radial-setor)">
              {item ? (
                <svg
                  x={-R_EXT}
                  y={-125}
                  width={R_EXT - R_INT}
                  height={250}
                  viewBox="0 0 160 90"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <ArteTema
                    motivo={item.hero.motivo}
                    semente={item.hero.semente}
                    matiz={item.matiz}
                    mini
                  />
                </svg>
              ) : null}
              <path d={SETOR} fill="#000" fillOpacity={ativo ? 0 : 0.38} />
            </g>
            <path
              d={SETOR}
              fill="none"
              stroke={ativo ? 'white' : 'white'}
              strokeOpacity={ativo ? 0.95 : 0.28}
              strokeWidth={ativo ? 5 : 2}
            />
          </g>
        );
      })}
      <circle r={R_INT - 10} fill="none" stroke="white" strokeOpacity="0.18" strokeWidth="2" />
      <circle r={R_EXT + 14} fill="none" stroke="white" strokeOpacity="0.14" strokeWidth="2" />
    </svg>
  );
});
