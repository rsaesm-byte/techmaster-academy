import { useState } from 'react';
import type { Aula, Etapa, Modo } from '@/domain/conteudo';
import { DiagnosticoResultado } from '@/features/aula/DiagnosticoResultado';
import type { Tentativa } from '@/domain/progresso';
import { Diagrama } from '@/features/aula/Diagrama';
import { Flashcards } from '@/features/aula/Flashcards';
import { Demo } from '@/features/labs/Demo';
import { QuestaoCard, type NovaTentativa } from '@/features/exercicios/QuestaoCard';
import { BlocoCodigo } from '@/ui/BlocoCodigo';
import { TextoRico } from '@/ui/TextoRico';

interface Intro {
  fazer: string;
  porque: string;
  dica: string;
}

const INTRO_EXERCICIO: Record<'guiado' | 'independente' | 'desafio', Intro> = {
  guiado: {
    fazer: 'Responder com ajuda: cada questão tem pistas que aparecem uma de cada vez.',
    porque: 'Aplicar o que acabou de ver, com apoio, é o jeito mais seguro de fixar.',
    dica: 'Use as pistas sem culpa. Depois de errar, leia o feedback: ele explica o porquê.',
  },
  independente: {
    fazer: 'Resolver sozinho, sem olhar a explicação. As pistas só entram se você travar.',
    porque: 'Se você consegue sem ajuda, aprendeu de verdade (e não só reconheceu).',
    dica: 'Tente primeiro. Errar aqui é normal e é onde mais se aprende.',
  },
  desafio: {
    fazer: 'Montar a solução de um problema parecido com os da vida real.',
    porque: 'Juntar vários passos é o que você faz no trabalho.',
    dica: 'Divida em partes pequenas e resolva uma por vez.',
  },
};

const INTRO_DIAGNOSTICO: Intro = {
  fazer: 'Responder algumas perguntas para mostrar o que você já sabe sobre o tema.',
  porque: 'A plataforma usa o resultado para sugerir o ritmo ideal da aula.',
  dica: 'Sem nota e sem pressão. Se não souber, tente o melhor palpite.',
};

const INTRO_RECUPERACAO: Intro = {
  fazer: 'Responder de memória, sem voltar às etapas anteriores.',
  porque: 'Puxar a informação da memória é o que fortalece a lembrança.',
  dica: 'Esforço para lembrar é bom sinal. Errou? Releia só o ponto que faltou.',
};

/** Cartão de abertura: o que fazer, por que ajuda e como se sair bem. */
function IntroEtapa({ intro, objetivo }: { intro: Intro; objetivo: string }) {
  const linha = (rotulo: string, texto: string) => (
    <p className="m-0">
      <strong>{rotulo} </strong>
      {texto}
    </p>
  );
  return (
    <div className="flex flex-col gap-1.5 rounded-2xl border border-border bg-surface-2 px-5 py-4 text-[15px]">
      {linha('O que você vai fazer:', intro.fazer)}
      {linha('O que está sendo treinado:', objetivo)}
      {linha('Por que isso ajuda:', intro.porque)}
      {linha('Como se sair bem:', intro.dica)}
    </div>
  );
}

/** Botão "Ainda não entendi": mostra, só para quem pedir, a explicação extra da etapa. */
function MaisInfo({ texto, rotulo }: { texto: string | undefined; rotulo: string }) {
  const [aberto, setAberto] = useState(false);
  if (!texto) return null;
  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        aria-expanded={aberto}
        onClick={() => setAberto((a) => !a)}
        className="min-h-11 self-start rounded-lg border border-primary px-4 font-semibold text-primary hover:bg-primary-soft"
      >
        {aberto ? 'Esconder explicação extra' : rotulo}
      </button>
      {aberto && (
        <div className="rounded-2xl border border-border bg-primary-soft p-5">
          <TextoRico texto={texto} />
        </div>
      )}
    </div>
  );
}

/** Mostra o conteúdo de uma etapa conforme o tipo dela. */
export function EtapaView({
  etapa,
  modo,
  tentativas,
  aoRegistrar,
  aula,
  irPara,
  escolherModo,
}: {
  etapa: Etapa;
  modo: Modo;
  tentativas: readonly Tentativa[];
  aoRegistrar: (t: NovaTentativa) => void | Promise<void>;
  aula: Aula;
  irPara: (i: number) => void;
  escolherModo: (m: Modo) => void;
}) {
  const jaAcertou = (id: string) => tentativas.some((t) => t.questaoId === id && t.correta);
  const questoes = (lista: Extract<Etapa, { questoes: unknown }>['questoes']) => (
    <div className="flex flex-col gap-5">
      {lista.map((q, i) => (
        <QuestaoCard
          key={q.id}
          questao={q}
          aulaId={aula.id}
          numero={lista.length > 1 ? i + 1 : undefined}
          jaAcertou={jaAcertou(q.id)}
          aoRegistrar={aoRegistrar}
        />
      ))}
    </div>
  );

  switch (etapa.tipo) {
    case 'demo':
      return (
        <>
          <div className="flex gap-3 rounded-2xl border border-border bg-primary-soft px-5 py-4">
            <span aria-hidden="true" className="text-xl">
              ▶
            </span>
            <TextoRico texto={etapa.instrucoes} />
          </div>
          <Demo simulacao={etapa.simulacao} />
        </>
      );
    case 'diagnostico':
      return (
        <>
          <IntroEtapa intro={INTRO_DIAGNOSTICO} objetivo={aula.objetivo} />
          {questoes(etapa.questoes)}
          <DiagnosticoResultado
            aula={aula}
            tentativas={tentativas}
            irPara={irPara}
            modo={modo}
            escolherModo={escolherModo}
          />
        </>
      );
    case 'explicacao':
      return (
        <div className="flex flex-col gap-4">
          <TextoRico texto={etapa.porModo?.[modo] ?? etapa.texto} className="text-[17px]" />
          <MaisInfo
            texto={etapa.maisInfo}
            rotulo={
              etapa.nivel === 'simples'
                ? 'Ainda não entendi: explicar melhor, com contexto'
                : 'Quero mais detalhes: como funciona por dentro'
            }
          />
        </div>
      );
    case 'analogia':
      return (
        <aside
          aria-label="Analogia"
          className="flex flex-col gap-3 rounded-2xl border border-border bg-accent-soft p-5"
        >
          <TextoRico texto={etapa.texto} className="text-[17px]" />
          <p className="m-0 text-[15px] text-muted">
            <strong className="text-text">Onde a analogia falha: </strong>
            {etapa.limites}
          </p>
        </aside>
      );
    case 'diagrama':
      return <Diagrama etapa={etapa} />;
    case 'exemplo':
      return (
        <div className="flex flex-col gap-4">
          <BlocoCodigo codigo={etapa.codigo} destaque={etapa.comentarios.map((c) => c.linha)} />
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {etapa.comentarios.map((c) => (
              <li key={c.linha} className="flex gap-3">
                <span className="w-20 shrink-0 font-mono text-sm font-semibold whitespace-nowrap text-primary">
                  linha {c.linha}
                </span>
                <span>{c.texto}</span>
              </li>
            ))}
          </ul>
          <MaisInfo texto={etapa.maisInfo} rotulo="Ver mais exemplos práticos, passo a passo" />
        </div>
      );
    case 'exercicio':
      return (
        <>
          <IntroEtapa intro={INTRO_EXERCICIO[etapa.modo]} objetivo={aula.objetivo} />
          {questoes(etapa.questoes)}
        </>
      );
    case 'recuperacao':
      return (
        <>
          <IntroEtapa intro={INTRO_RECUPERACAO} objetivo={aula.objetivo} />
          {questoes(etapa.questoes)}
        </>
      );
    case 'resumo':
      return (
        <ul className="m-0 flex flex-col gap-2 pl-5 text-[17px]">
          {etapa.pontos.map((p, i) => (
            <li key={i}>
              <TextoRico texto={p} />
            </li>
          ))}
        </ul>
      );
    case 'flashcards':
      return <Flashcards etapa={etapa} />;
    case 'conexoes':
      return (
        <div className="flex flex-col gap-4">
          <ul className="m-0 flex flex-col gap-2 pl-5">
            {etapa.disciplinas.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
          <div className="rounded-2xl border border-dashed border-border p-5">
            <p className="m-0 font-semibold">No trabalho</p>
            <p className="mt-1 mb-0">{etapa.aplicacaoProfissional}</p>
          </div>
        </div>
      );
  }
}
