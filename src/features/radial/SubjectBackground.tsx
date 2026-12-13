import { forwardRef, useState } from 'react';
import { ArteTema } from './arte';
import type { SubjectPresentation } from './apresentacao';

interface Props {
  item: SubjectPresentation;
  /** Camada que será revelada por máscara (fica por cima). */
  revelar?: boolean;
}

/** Fundo da matéria: imagem própria (se existir e carregar) ou a arte temática gerada. */
export const SubjectBackground = forwardRef<HTMLDivElement, Props>(function SubjectBackground(
  { item, revelar = false },
  ref,
) {
  const [falhou, setFalhou] = useState(false);
  const usaImagem = Boolean(item.hero.src) && !falhou;
  return (
    <div
      ref={ref}
      data-fundo={item.id}
      className="absolute inset-0"
      style={revelar ? { clipPath: 'circle(0px at 100% 50%)', zIndex: 1 } : undefined}
    >
      {usaImagem ? (
        <img
          src={item.hero.src}
          alt=""
          decoding="async"
          draggable={false}
          onError={() => setFalhou(true)}
          className="size-full object-cover"
          style={{ objectPosition: item.focalPoint ?? '50% 50%' }}
        />
      ) : (
        <ArteTema
          motivo={item.hero.motivo}
          semente={item.hero.semente}
          matiz={item.matiz}
          className="size-full"
          viva
        />
      )}
    </div>
  );
});
