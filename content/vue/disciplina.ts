import type { DisciplinaEntrada } from '@/domain/conteudo';

export const vue: DisciplinaEntrada = {
  id: 'vue',
  escola: 'D',
  titulo: 'Vue.js',
  descricao:
    'Front-end reativo com Vue 3: componentes, diretivas, reatividade (ref, computed, watch), props e eventos, consumo de API e rotas. Lógica reimplementada em JavaScript puro nos desafios.',
  modulos: [
    {
      id: 'vue.m01',
      titulo: 'Vue.js na prática',
      descricao:
        'Da primeira interpolação a uma tela completa que consome uma API, com os quatro estados de interface.',
      aulas: ['vue.m01.a01', 'vue.m01.a02', 'vue.m01.a03', 'vue.m01.a04', 'vue.m01.a05'],
    },
  ],
};
