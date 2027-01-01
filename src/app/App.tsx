import { LogoIcone } from '@/ui/Logo';
import { lazy, Suspense, type ReactNode } from 'react';
import { HashRouter, Route, Routes } from 'react-router';
import { AppShell } from '@/app/AppShell';
import { Abertura } from '@/features/intro/Abertura';
import { ThemeProvider } from '@/app/ThemeProvider';
import { Configuracoes } from '@/features/configuracoes/Configuracoes';
import { PlayerAulaRota } from '@/features/aula/PlayerAula';
import { Painel } from '@/features/dashboard/Painel';
import { NaoEncontrada } from '@/features/NaoEncontrada';
import { DexieProgressRepository } from '@/persistence/dexie';
import type { ProgressRepository } from '@/persistence/ProgressRepository';
import { RepositorioProvider } from '@/persistence/RepositorioProvider';
import { comSincronizacao, iniciarSincronizacao } from '@/sync/sincronizador';

const TeoriaAula = lazy(() => import('@/features/teoria/TeoriaAula'));
const Escolas = lazy(() => import('@/features/catalogo/Escolas'));
const StatusPadrao = lazy(() => import('@/features/padrao/StatusPadrao'));
const Grupo = lazy(() => import('@/features/grupos/Grupo'));
const Trilha = lazy(() => import('@/features/trilha/Trilha'));
const BoasVindas = lazy(() => import('@/features/boasvindas/BoasVindas'));
const BibliotecaTeoria = lazy(() => import('@/features/teoria/BibliotecaTeoria'));
const Glossario = lazy(() => import('@/features/glossario/Glossario'));
const Busca = lazy(() => import('@/features/busca/Busca'));
const MeuProgresso = lazy(() => import('@/features/progresso/MeuProgresso'));
const OndeParei = lazy(() => import('@/features/progresso/OndeParei'));
const Revisao = lazy(() => import('@/features/revisao/Revisao'));
const Labs = lazy(() => import('@/features/labs/Labs'));
const LabWeb = lazy(() => import('@/features/labs/web/LabWeb'));
const LabCssPagina = lazy(() => import('@/features/labs/css/LabCssPagina'));
const LabEventLoopPagina = lazy(() => import('@/features/labs/eventloop/LabEventLoopPagina'));
const LabHttpPagina = lazy(() => import('@/features/labs/http/LabHttpPagina'));
const LabInjecaoPagina = lazy(() => import('@/features/labs/injecao/LabInjecaoPagina'));
const LabTemperaturaPagina = lazy(() => import('@/features/labs/temperatura/LabTemperaturaPagina'));
const LabRiscosPagina = lazy(() => import('@/features/labs/riscos/LabRiscosPagina'));
const LabFatiasPagina = lazy(() => import('@/features/labs/fatias/LabFatiasPagina'));
const LabMarcosPagina = lazy(() => import('@/features/labs/marcos/LabMarcosPagina'));
const LabCaminhoPagina = lazy(() => import('@/features/labs/caminho/LabCaminhoPagina'));
const LabEquilibrioPagina = lazy(() => import('@/features/labs/equilibrio/LabEquilibrioPagina'));
const LabIntegracaoPagina = lazy(() => import('@/features/labs/integracao/LabIntegracaoPagina'));
const LabPipelinePagina = lazy(() => import('@/features/labs/pipeline/LabPipelinePagina'));
const LabChunkingPagina = lazy(() => import('@/features/labs/chunking/LabChunkingPagina'));
const LabRagPagina = lazy(() => import('@/features/labs/rag/LabRagPagina'));
const LabConflitoPagina = lazy(() => import('@/features/labs/conflito/LabConflitoPagina'));
const LabRegressaoPagina = lazy(() => import('@/features/labs/regressao/LabRegressaoPagina'));
const LabDivisaoPagina = lazy(() => import('@/features/labs/divisao/LabDivisaoPagina'));
const LabOutliersPagina = lazy(() => import('@/features/labs/outliers/LabOutliersPagina'));
const LabCossenoPagina = lazy(() => import('@/features/labs/cosseno/LabCossenoPagina'));
const LabContrastePagina = lazy(() => import('@/features/labs/contraste/LabContrastePagina'));
const LabBuscaLinearPagina = lazy(() => import('@/features/labs/buscalinear/LabBuscaLinearPagina'));
const LabAppBancoPagina = lazy(() => import('@/features/simulations/components/LabAppBancoPagina'));
const LabDnsHttpsPagina = lazy(() => import('@/features/simulations/components/LabDnsHttpsPagina'));
const LabAdPagina = lazy(() => import('@/features/labs/ad/LabAdPagina'));
const LabSubredesPagina = lazy(() => import('@/features/labs/subredes/LabSubredesPagina'));
const LabHashPagina = lazy(() => import('@/features/labs/hash/LabHashPagina'));
const LabPhishingPagina = lazy(() => import('@/features/labs/phishing/LabPhishingPagina'));
const LabPonteirosPagina = lazy(() => import('@/features/labs/ponteiros/LabPonteirosPagina'));
const LabHeapPagina = lazy(() => import('@/features/labs/ponteiros/LabHeapPagina'));
const LabRaiiPagina = lazy(() => import('@/features/labs/ponteiros/LabRaiiPagina'));
const LabSimuladoCtflPagina = lazy(() => import('@/features/labs/simulado/LabSimuladoCtflPagina'));
const LabGitPagina = lazy(() => import('@/features/labs/git/LabGitPagina'));
const LabEstruturasPagina = lazy(() => import('@/features/labs/estruturas/LabEstruturasPagina'));
const LabMemoria = lazy(() => import('@/features/labs/motor/LabMemoria'));
const LabAlgoritmos = lazy(() => import('@/features/labs/algoritmos/LabAlgoritmos'));
const LabRobo = lazy(() =>
  import('@/features/labs/LabSimples').then((m) => ({ default: m.LabRobo })),
);
const LabOrdenacao = lazy(() =>
  import('@/features/labs/LabSimples').then((m) => ({ default: m.LabOrdenacao })),
);
const LabBinario = lazy(() =>
  import('@/features/labs/LabSimples').then((m) => ({ default: m.LabBinario })),
);
const LabPortas = lazy(() =>
  import('@/features/labs/LabSimples').then((m) => ({ default: m.LabPortas })),
);
const LabCpu = lazy(() =>
  import('@/features/labs/LabSimples').then((m) => ({ default: m.LabCpu })),
);
const LabTerminal = lazy(() =>
  import('@/features/labs/LabSimples').then((m) => ({ default: m.LabTerminal })),
);
const LabSistemas = lazy(() =>
  import('@/features/labs/LabSimples').then((m) => ({ default: m.LabSistemas })),
);
const LabDados = lazy(() =>
  import('@/features/labs/LabSimples').then((m) => ({ default: m.LabDados })),
);
const LabLaco = lazy(() =>
  import('@/features/labs/LabSimples').then((m) => ({ default: m.LabLaco })),
);

const carregando = (
  <div role="status" className="flex flex-col items-center gap-3 py-16 text-muted">
    <LogoIcone tamanho={72} />
    <p className="m-0">Carregando…</p>
  </div>
);
const preguicoso = (el: ReactNode) => <Suspense fallback={carregando}>{el}</Suspense>;

let repositorioPadrao: ProgressRepository | undefined;
function obterRepositorioPadrao() {
  if (!repositorioPadrao) {
    const base = new DexieProgressRepository();
    // O sincronizador lê e grava direto no banco; as telas usam a versão que avisa a nuvem.
    iniciarSincronizacao(base);
    repositorioPadrao = comSincronizacao(base);
  }
  return repositorioPadrao;
}

/**
 * Rotas com hash (/#/configuracoes): o GitHub Pages só entrega arquivos,
 * e com hash o navegador nunca pede ao servidor uma página que não existe.
 */
export function App({ repositorio }: { repositorio?: ProgressRepository }) {
  return (
    <RepositorioProvider repositorio={repositorio ?? obterRepositorioPadrao()}>
      <ThemeProvider>
        <Abertura />
        <HashRouter>
          <Routes>
            <Route element={<AppShell />}>
              <Route index element={<Painel />} />
              <Route path="configuracoes" element={<Configuracoes />} />
              <Route path="aula/:aulaId" element={<PlayerAulaRota />} />
              <Route path="aula/:aulaId/teoria" element={preguicoso(<TeoriaAula />)} />
              <Route path="boas-vindas" element={preguicoso(<BoasVindas />)} />
              <Route path="escolas" element={preguicoso(<Escolas />)} />
              <Route path="padrao" element={preguicoso(<StatusPadrao />)} />
              <Route path="grupo/:grupoId" element={preguicoso(<Grupo />)} />
              <Route path="trilha/:disciplinaId" element={preguicoso(<Trilha />)} />
              <Route path="teoria" element={preguicoso(<BibliotecaTeoria />)} />
              <Route path="glossario" element={preguicoso(<Glossario />)} />
              <Route path="busca" element={preguicoso(<Busca />)} />
              <Route path="progresso" element={preguicoso(<MeuProgresso />)} />
              <Route path="onde-parei" element={preguicoso(<OndeParei />)} />
              <Route path="revisao" element={preguicoso(<Revisao />)} />
              <Route path="labs" element={preguicoso(<Labs />)} />
              <Route path="lab/event-loop" element={preguicoso(<LabEventLoopPagina />)} />
              <Route path="lab/http" element={preguicoso(<LabHttpPagina />)} />
              <Route path="lab/injecao-sql" element={preguicoso(<LabInjecaoPagina />)} />
              <Route path="lab/temperatura" element={preguicoso(<LabTemperaturaPagina />)} />
              <Route path="lab/riscos" element={preguicoso(<LabRiscosPagina />)} />
              <Route path="lab/fatias" element={preguicoso(<LabFatiasPagina />)} />
              <Route path="lab/marcos" element={preguicoso(<LabMarcosPagina />)} />
              <Route path="lab/caminho" element={preguicoso(<LabCaminhoPagina />)} />
              <Route path="lab/equilibrio" element={preguicoso(<LabEquilibrioPagina />)} />
              <Route path="lab/integracao" element={preguicoso(<LabIntegracaoPagina />)} />
              <Route path="lab/pipeline" element={preguicoso(<LabPipelinePagina />)} />
              <Route path="lab/chunking" element={preguicoso(<LabChunkingPagina />)} />
              <Route path="lab/rag" element={preguicoso(<LabRagPagina />)} />
              <Route path="lab/conflito" element={preguicoso(<LabConflitoPagina />)} />
              <Route path="lab/regressao" element={preguicoso(<LabRegressaoPagina />)} />
              <Route path="lab/divisao" element={preguicoso(<LabDivisaoPagina />)} />
              <Route path="lab/outliers" element={preguicoso(<LabOutliersPagina />)} />
              <Route path="lab/cosseno" element={preguicoso(<LabCossenoPagina />)} />
              <Route path="lab/contraste" element={preguicoso(<LabContrastePagina />)} />
              <Route path="lab/busca-linear" element={preguicoso(<LabBuscaLinearPagina />)} />
              <Route path="lab/app-banco" element={preguicoso(<LabAppBancoPagina />)} />
              <Route path="lab/dns-https" element={preguicoso(<LabDnsHttpsPagina />)} />
              <Route path="lab/active-directory" element={preguicoso(<LabAdPagina />)} />
              <Route path="lab/sub-redes" element={preguicoso(<LabSubredesPagina />)} />
              <Route path="lab/hash-senhas" element={preguicoso(<LabHashPagina />)} />
              <Route path="lab/phishing" element={preguicoso(<LabPhishingPagina />)} />
              <Route path="lab/ponteiros" element={preguicoso(<LabPonteirosPagina />)} />
              <Route path="lab/heap-cpp" element={preguicoso(<LabHeapPagina />)} />
              <Route path="lab/raii" element={preguicoso(<LabRaiiPagina />)} />
              <Route path="simulado/ctfl" element={preguicoso(<LabSimuladoCtflPagina />)} />
              <Route path="lab/git" element={preguicoso(<LabGitPagina />)} />
              <Route path="lab/pilhas-filas" element={preguicoso(<LabEstruturasPagina />)} />
              <Route path="lab/memoria" element={preguicoso(<LabMemoria />)} />
              <Route path="lab/box-model" element={preguicoso(<LabCssPagina labId="boxmodel" />)} />
              <Route path="lab/flexbox" element={preguicoso(<LabCssPagina labId="flexbox" />)} />
              <Route path="lab/grid" element={preguicoso(<LabCssPagina labId="grid" />)} />
              <Route
                path="lab/interfaces"
                element={preguicoso(<LabMemoria labId="interfaces" />)}
              />
              <Route path="lab/gc" element={preguicoso(<LabMemoria labId="gc" />)} />
              <Route path="lab/heranca" element={preguicoso(<LabMemoria labId="heranca" />)} />
              <Route path="lab/excecoes" element={preguicoso(<LabMemoria labId="excecoes" />)} />
              <Route path="lab/metodos" element={preguicoso(<LabMemoria labId="metodos" />)} />
              <Route path="lab/recursao" element={preguicoso(<LabMemoria labId="recursao" />)} />
              <Route path="lab/arrays" element={preguicoso(<LabMemoria labId="arrays" />)} />
              <Route path="lab/objetos" element={preguicoso(<LabMemoria labId="objetos" />)} />
              <Route
                path="lab/condicionais"
                element={preguicoso(<LabMemoria labId="condicionais" />)}
              />
              <Route
                path="lab/repeticoes"
                element={preguicoso(<LabMemoria labId="repeticoes" />)}
              />
              <Route path="lab/algoritmos" element={preguicoso(<LabAlgoritmos />)} />
              <Route path="lab/web" element={preguicoso(<LabWeb />)} />
              <Route path="lab/robo" element={preguicoso(<LabRobo />)} />
              <Route path="lab/ordenacao" element={preguicoso(<LabOrdenacao />)} />
              <Route path="lab/binario" element={preguicoso(<LabBinario />)} />
              <Route path="lab/portas" element={preguicoso(<LabPortas />)} />
              <Route path="lab/sistemas" element={preguicoso(<LabSistemas />)} />
              <Route path="lab/dados" element={preguicoso(<LabDados />)} />
              <Route path="lab/cpu" element={preguicoso(<LabCpu />)} />
              <Route path="lab/terminal" element={preguicoso(<LabTerminal />)} />
              <Route path="lab/laco" element={preguicoso(<LabLaco />)} />
              <Route path="*" element={<NaoEncontrada />} />
            </Route>
          </Routes>
        </HashRouter>
      </ThemeProvider>
    </RepositorioProvider>
  );
}
