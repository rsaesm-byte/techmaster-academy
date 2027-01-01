/// <reference types="vitest/config" />
import { readFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

// O GitHub Pages serve o site em https://<usuario>.github.io/<repositorio>/.
// Por isso o "base" precisa ser o nome do repositório. Em dev local fica "/".
const REPO_BASE = '/techmaster-academy/';

// Content Security Policy: diz ao navegador de onde o site pode carregar código.
// O GitHub Pages não deixa configurar cabeçalhos HTTP, então usamos a tag <meta>.
// Só entra no build: o servidor de desenvolvimento do Vite precisa de scripts inline.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://api.github.com https://gist.githubusercontent.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

/**
 * Gera o service worker (modo offline) no build, com a lista EXATA dos arquivos do site.
 * A versão do cache é um hash dessa lista: cada deploy novo substitui o cache antigo.
 */
function serviceWorkerPlugin(): Plugin {
  return {
    name: 'techmaster-sw',
    apply: 'build',
    generateBundle(_opcoes, bundle) {
      // A teoria (assets/teoria-*) não entra na instalação offline: é guardada quando a pessoa a abre.
      const arquivos = Object.keys(bundle).filter(
        (f) => !f.endsWith('.map') && !f.startsWith('assets/teoria-'),
      );
      const publicos = [
        './',
        'favicon.svg',
        'theme-boot.js',
        'lab-runner.html',
        'manifest.webmanifest',
        'icones/icon-192-v2.png',
        'icones/icon-512-v2.png',
        'icones/icon-maskable-512-v2.png',
        'icones/apple-touch-icon-v2.png',
        'icones/icone-v2.svg',
      ];
      const lista = [...publicos, ...arquivos];
      let h = 0;
      for (const c of lista.join('|')) h = (Math.imul(31, h) + c.charCodeAt(0)) | 0;
      const versao = (h >>> 0).toString(36);
      const fonte = readFileSync(fileURLToPath(new URL('./src/sw/sw.js', import.meta.url)), 'utf8')
        .replace('__VERSAO__', versao)
        .replace('__ARQUIVOS__', JSON.stringify(lista));
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: fonte });
    },
  };
}

/** Identificador do build (AAAAMMDD.HHMM, UTC): o app o compara com o versao.json publicado. */
function identificarBuild(): string {
  const d = new Date().toISOString();
  return `${d.slice(0, 10).replaceAll('-', '')}.${d.slice(11, 16).replace(':', '')}`;
}
const BUILD = identificarBuild();

function versaoPlugin(): Plugin {
  return {
    name: 'techmaster-versao',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'versao.json',
        source: JSON.stringify({ versao: BUILD }),
      });
    },
  };
}

function cspPlugin(): Plugin {
  return {
    name: 'techmaster-csp',
    apply: 'build',
    transformIndexHtml: (html) =>
      html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`,
      ),
  };
}

export default defineConfig(({ command }) => ({
  base: command === 'build' ? REPO_BASE : '/',
  define: { __APP_BUILD__: JSON.stringify(command === 'build' ? BUILD : 'dev') },
  plugins: [react(), tailwindcss(), cspPlugin(), serviceWorkerPlugin(), versaoPlugin()],
  resolve: {
    alias: {
      '@content': fileURLToPath(new URL('./content', import.meta.url)),
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // Nunca embutir arquivos como data: URI — a CSP (font-src 'self') bloquearia.
    assetsInlineLimit: 0,
    // O conteúdo das aulas vai para pedaços próprios (um por disciplina): o código do app
    // não cresce a cada aula nova e o navegador reaproveita o cache do que não mudou.
    rolldownOptions: {
      output: {
        // Cada página de teoria vira um pedaço próprio (teoria-*), baixado só ao abrir a teoria.
        chunkFileNames: (chunk) =>
          /[\\/]content[\\/]teoria[\\/]/.test(chunk.facadeModuleId ?? '')
            ? 'assets/teoria-[name]-[hash].js'
            : 'assets/[name]-[hash].js',
        codeSplitting: {
          groups: [
            { name: 'cena3d-three', test: /node_modules[\\/]three[\\/]/ },
            { name: 'aulas-logica', test: /[\\/]content[\\/]logica[\\/]/ },
            { name: 'aulas-fundamentos-a', test: /[\\/]content[\\/]fundamentos[\\/][ab]\d\d-/ },
            { name: 'aulas-fundamentos-b', test: /[\\/]content[\\/]fundamentos[\\/][cd]\d\d-/ },
            { name: 'aulas-fundamentos', test: /[\\/]content[\\/]fundamentos[\\/]/ },
            { name: 'aulas-javascript', test: /[\\/]content[\\/]javascript[\\/]/ },
            { name: 'aulas-sql', test: /[\\/]content[\\/]sql[\\/]/ },
            { name: 'aulas-redes', test: /[\\/]content[\\/]redes[\\/]/ },
            { name: 'aulas-ciberseguranca', test: /[\\/]content[\\/]ciberseguranca[\\/]/ },
            { name: 'aulas-web-b', test: /[\\/]content[\\/]web[\\/][bcd]\d\d-/ },
            { name: 'aulas-web', test: /[\\/]content[\\/]web[\\/]/ },
            { name: 'aulas-ux', test: /[\\/]content[\\/]ux[\\/]/ },
            { name: 'aulas-ia-b', test: /[\\/]content[\\/]ia[\\/][bcd]\d\d-/ },
            { name: 'aulas-ia', test: /[\\/]content[\\/]ia[\\/]/ },
            { name: 'aulas-infra', test: /[\\/]content[\\/]infra[\\/]/ },
            { name: 'aulas-engsoft', test: /[\\/]content[\\/]engsoft[\\/]/ },
            { name: 'aulas-poo', test: /[\\/]content[\\/]poo[\\/]/ },
            { name: 'aulas-so', test: /[\\/]content[\\/]so[\\/]/ },
            { name: 'aulas-governanca', test: /[\\/]content[\\/]governanca[\\/]/ },
            { name: 'aulas-glossario', test: /[\\/]content[\\/]glossario\.ts$/ },
            { name: 'aulas-carreira', test: /[\\/]content[\\/]carreira[\\/]/ },
            { name: 'aulas-github', test: /[\\/]content[\\/]github[\\/]/ },
            { name: 'aulas-fastapi-api', test: /[\\/]content[\\/]fastapi-api[\\/]/ },
            { name: 'aulas-vue', test: /[\\/]content[\\/]vue[\\/]/ },
            { name: 'aulas-aspnet-legado', test: /[\\/]content[\\/]aspnet-legado[\\/]/ },
            { name: 'aulas-claude', test: /[\\/]content[\\/]claude[\\/]/ },
            { name: 'aulas-flutter', test: /[\\/]content[\\/]flutter[\\/]/ },
            { name: 'aulas-nodejs', test: /[\\/]content[\\/]nodejs[\\/]/ },
            { name: 'aulas-sql-server', test: /[\\/]content[\\/]sql-server[\\/]/ },
            { name: 'aulas-engenharia-dados', test: /[\\/]content[\\/]engenharia-dados[\\/]/ },
            { name: 'aulas-llm-rag', test: /[\\/]content[\\/]llm-rag[\\/]/ },
            { name: 'aulas-ml-python', test: /[\\/]content[\\/]ml-python[\\/]/ },
            { name: 'aulas-python-dados', test: /[\\/]content[\\/]python-dados[\\/]/ },
            { name: 'aulas-analise-dados', test: /[\\/]content[\\/]analise-dados[\\/]/ },
            { name: 'aulas-integrador', test: /[\\/]content[\\/]integrador[\\/]/ },
            { name: 'aulas-projetos', test: /[\\/]content[\\/]projetos[\\/]/ },
            { name: 'aulas-sio', test: /[\\/]content[\\/]sio[\\/]/ },
            { name: 'aulas-matematica', test: /[\\/]content[\\/]matematica[\\/]/ },
            { name: 'aulas-ctfl', test: /[\\/]content[\\/]ctfl[\\/]/ },
            { name: 'aulas-testes', test: /[\\/]content[\\/]testes[\\/]/ },
            { name: 'aulas-apis-micro', test: /[\\/]content[\\/]apis-micro[\\/]/ },
            { name: 'aulas-requisitos', test: /[\\/]content[\\/]requisitos[\\/]/ },
            { name: 'aulas-devops', test: /[\\/]content[\\/]devops[\\/]/ },
            { name: 'aulas-sociedade', test: /[\\/]content[\\/]sociedade[\\/]/ },
            { name: 'aulas-grupos', test: /[\\/]content[\\/]grupos[\\/]/ },
            { name: 'aulas-graduacao', test: /[\\/]content[\\/]graduacao[\\/]/ },
            { name: 'aulas-estruturas', test: /[\\/]content[\\/]estruturas[\\/]/ },
            { name: 'aulas-bancos', test: /[\\/]content[\\/]bancos[\\/]/ },
            { name: 'aulas-prompt-a', test: /[\\/]content[\\/]prompt[\\/][ab]\d\d-/ },
            { name: 'aulas-prompt-b', test: /[\\/]content[\\/]prompt[\\/]/ },
            { name: 'aulas-servcorp-b', test: /[\\/]content[\\/]servcorp[\\/][cd]\d\d-/ },
            { name: 'aulas-servcorp', test: /[\\/]content[\\/]servcorp[\\/]/ },
            { name: 'aulas-redescorp-b', test: /[\\/]content[\\/]redescorp[\\/][cd]\d\d-/ },
            { name: 'aulas-redescorp', test: /[\\/]content[\\/]redescorp[\\/]/ },
            { name: 'aulas-suporte-b', test: /[\\/]content[\\/]suporte[\\/][cd]\d\d-/ },
            { name: 'aulas-suporte', test: /[\\/]content[\\/]suporte[\\/]/ },
            { name: 'aulas-cpp-b', test: /[\\/]content[\\/]cpp[\\/][cd]\d\d-/ },
            { name: 'aulas-cpp', test: /[\\/]content[\\/]cpp[\\/]/ },
            { name: 'aulas-csharp-b', test: /[\\/]content[\\/]csharp[\\/][cd]\d\d-/ },
            { name: 'aulas-csharp', test: /[\\/]content[\\/]csharp[\\/]/ },
            { name: 'aulas-java-b', test: /[\\/]content[\\/]java[\\/][cd]\d\d-/ },
            { name: 'aulas-java', test: /[\\/]content[\\/]java[\\/]/ },
            { name: 'aulas-python-b', test: /[\\/]content[\\/]python[\\/][cd]\d\d-/ },
            { name: 'aulas-python', test: /[\\/]content[\\/]python[\\/]/ },
          ],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    exclude: ['**/node_modules/**', '**/dist/**', 'e2e/**'],
  },
}));
