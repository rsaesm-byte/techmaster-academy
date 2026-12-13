import { forwardRef } from 'react';
import { Link } from 'react-router';
import type { SubjectPresentation } from './apresentacao';

interface Props {
  item: SubjectPresentation;
  /** Bloco fora de cena (saindo ou entrando): escondido de leitores de tela e do teclado. */
  inerte?: boolean;
}

/** Bloco de texto de uma matéria. Durante a troca existem dois, empilhados na mesma célula. */
export const SubjectTextBlock = forwardRef<HTMLDivElement, Props>(function SubjectTextBlock(
  { item, inerte = false },
  ref,
) {
  return (
    <div
      ref={ref}
      data-texto={item.id}
      aria-hidden={inerte || undefined}
      inert={inerte || undefined}
      className="col-start-1 row-start-1 flex flex-col gap-3"
    >
      <p className="m-0 text-xs font-semibold tracking-widest text-white/80 uppercase">
        {item.eyebrow}
      </p>
      <h2 className="m-0 text-3xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
        {item.title}
      </h2>
      <div aria-hidden="true" className="h-0.5 w-20 bg-white/80" />
      <p className="m-0 max-w-[42ch] text-sm leading-relaxed text-white/90 sm:text-base">
        {item.description}
      </p>
      <Link
        to={item.route}
        className="mt-2 inline-flex min-h-11 w-fit items-center rounded-lg border-2 border-white bg-white/10 px-5 text-sm font-bold tracking-wide text-white uppercase backdrop-blur-sm hover:bg-white hover:text-slate-900 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Acessar matéria
        <span className="sr-only">: {item.title}</span>
      </Link>
    </div>
  );
});

/** Área com recorte vertical, onde os dois blocos se cruzam. */
export function SubjectTextTransition({ children }: { children: React.ReactNode }) {
  return <div className="grid overflow-hidden py-2">{children}</div>;
}
