import { useMemo } from 'react';
import { catalogo } from '@/content';
import { adaptar } from './apresentacao';
import { RadialSubjectNavigator } from './RadialSubjectNavigator';

/** Seletor de matérias alimentado pelo catálogo real (SubjectPresentationAdapter). */
export default function Vitrine() {
  const itens = useMemo(() => adaptar(catalogo.disciplinas), []);
  return <RadialSubjectNavigator itens={itens} />;
}
