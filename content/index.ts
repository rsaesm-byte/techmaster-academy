/**
 * Registro de todo o conteúdo. Para publicar uma aula nova:
 * 1. crie o arquivo em content/<disciplina>/<modulo>/
 * 2. importe e adicione em `aulas` abaixo
 * 3. coloque o id dela no módulo, em content/<disciplina>/disciplina.ts
 * O teste "conteúdo válido" (npm test) confere tudo.
 */
import { glossario } from './glossario';
import { fundamentos } from './fundamentos/disciplina';
import { f01 } from './fundamentos/a01-bits';
import { f02 } from './fundamentos/a02-texto-hex';
import { f03 } from './fundamentos/a03-portas';
import { f04 } from './fundamentos/a04-cpu-memoria';
import { f05 } from './fundamentos/a05-terminal';
import { f06 } from './fundamentos/b01-sistema-operacional';
import { f07 } from './fundamentos/b02-permissoes';
import { f08 } from './fundamentos/b03-redes-ip';
import { f09 } from './fundamentos/b04-dns-http';
import { f10 } from './fundamentos/b05-senhas';
import { f11 } from './fundamentos/c01-unidades';
import { f12 } from './fundamentos/c02-cache';
import { f13 } from './fundamentos/c03-armazenamento-raid';
import { f14 } from './fundamentos/c04-compressao';
import { f15 } from './fundamentos/c05-criptografia';
import { f16 } from './fundamentos/d01-virtualizacao';
import { f17 } from './fundamentos/d02-conteineres';
import { f18 } from './fundamentos/d03-nuvem';
import { f19 } from './fundamentos/d04-git';
import { f20 } from './fundamentos/d05-bancos-dados';
import { sql } from './sql/disciplina';
import { redes } from './redes/disciplina';
import { r01 } from './redes/a01-camadas';
import { r02 } from './redes/a02-subredes';
import { r03 } from './redes/a03-roteamento';
import { r04 } from './redes/a04-transporte';
import { r05 } from './redes/a05-dhcp-nat-firewall';
import { r06 } from './redes/c01-diagnostico';
import { r07 } from './redes/c02-wifi';
import { r08 } from './redes/c03-tls';
import { r09 } from './redes/c04-vpn';
import { r10 } from './redes/c05-projeto';
import { ctfl } from './ctfl/disciplina';
import { ct1 } from './ctfl/a01-fundamentos';
import { ct2 } from './ctfl/a02-processo';
import { ct3 } from './ctfl/a03-ciclo';
import { ct4 } from './ctfl/a04-estaticos';
import { ct5 } from './ctfl/a05-caixa-preta';
import { ct6 } from './ctfl/a06-branca-experiencia';
import { ct7 } from './ctfl/a07-gerenciamento';
import { ct8 } from './ctfl/a08-ferramentas-prova';
import { testes } from './testes/disciplina';
import { t01 } from './testes/a01-fundamentos';
import { t02 } from './testes/a02-niveis-tipos';
import { t03 } from './testes/a03-casos-tecnicas';
import { t04 } from './testes/a04-automacao';
import { t05 } from './testes/a05-defeitos-devops';
import { apisMicro } from './apis-micro/disciplina';
import { api1 } from './apis-micro/a01-rest-http';
import { api2 } from './apis-micro/a02-projeto-api';
import { api3 } from './apis-micro/a03-seguranca-api';
import { api4 } from './apis-micro/a04-microsservicos';
import { api5 } from './apis-micro/a05-gateway-resiliencia';
import { requisitos } from './requisitos/disciplina';
import { rq1 } from './requisitos/a01-o-que-sao';
import { rq2 } from './requisitos/a02-elicitacao';
import { rq3 } from './requisitos/a03-bons-requisitos';
import { rq4 } from './requisitos/a04-historias';
import { rq5 } from './requisitos/a05-priorizacao';
import { devops } from './devops/disciplina';
import { dv1 } from './devops/a01-cultura-devops';
import { dv2 } from './devops/a02-integracao-continua';
import { dv3 } from './devops/a03-entrega-continua';
import { dv4 } from './devops/a04-conteineres-iac';
import { dv5 } from './devops/a05-monitoramento-devsecops';
import { sociedade } from './sociedade/disciplina';
import { sd1 } from './sociedade/a01-tecnologia-sociedade';
import { sd2 } from './sociedade/a02-sustentabilidade-ods';
import { sd3 } from './sociedade/a03-ti-verde';
import { sd4 } from './sociedade/a04-etica-lgpd';
import { sd5 } from './sociedade/a05-acessibilidade-trabalho';
import { ciberseguranca } from './ciberseguranca/disciplina';
import { c01 } from './ciberseguranca/a01-triade-cia';
import { c02 } from './ciberseguranca/a02-senhas-hash';
import { c03 } from './ciberseguranca/a03-phishing';
import { c04 } from './ciberseguranca/a04-injecao-sql';
import { c05 } from './ciberseguranca/a05-boas-praticas';
import { web } from './web/disciplina';
import { w01 } from './web/a01-html';
import { w02 } from './web/a02-css';
import { w03 } from './web/a03-layout';
import { w04 } from './web/a04-formularios';
import { w05 } from './web/a05-projeto';
import { cs01 } from './web/b01-seletores-especificidade';
import { cs02 } from './web/b02-caixa-unidades';
import { cs03 } from './web/b03-cores-tipografia';
import { cs04 } from './web/b04-posicionamento';
import { cs05 } from './web/b05-pseudo';
import { cs06 } from './web/c01-flexbox';
import { cs07 } from './web/c02-grid';
import { cs08 } from './web/c03-responsivo';
import { cs09 } from './web/c04-variaveis-temas';
import { cs10 } from './web/c05-animacoes';
import { cs11 } from './web/d01-arquitetura';
import { cs12 } from './web/d02-acessibilidade';
import { cs13 } from './web/d03-css-moderno';
import { cs14 } from './web/d04-desempenho';
import { cs15 } from './web/d05-projeto-final';
import { bancos } from './bancos/disciplina';
import { poo } from './poo/disciplina';
import { so } from './so/disciplina';
import { so01 } from './so/a01-processos';
import { so02 } from './so/a02-escalonamento';
import { so03 } from './so/a03-memoria-virtual';
import { so04 } from './so/a04-deadlock';
import { so05 } from './so/a05-sistema-arquivos';
import { governanca } from './governanca/disciplina';
import { gv01 } from './governanca/a01-itil';
import { gv02 } from './governanca/a02-cobit-iso';
import { gv03 } from './governanca/a03-lgpd';
import { gv04 } from './governanca/a04-riscos';
import { gv05 } from './governanca/a05-sla';
import { carreira } from './carreira/disciplina';
import { integrador } from './integrador/disciplina';
import { analiseDados } from './analise-dados/disciplina';
import { ad01 } from './analise-dados/a01-ciclo';
import { ad02 } from './analise-dados/a02-limpeza';
import { ad03 } from './analise-dados/a03-estatistica';
import { ad04 } from './analise-dados/a04-agrupar';
import { ad05 } from './analise-dados/a05-visualizar';
import { pythonDados } from './python-dados/disciplina';
import { pd01 } from './python-dados/a01-tabelas';
import { pd02 } from './python-dados/a02-numpy';
import { pd03 } from './python-dados/a03-pandas';
import { pd04 } from './python-dados/a04-groupby-merge';
import { pd05 } from './python-dados/a05-limpeza';
import { vue } from './vue/disciplina';
import { sqlServer } from './sql-server/disciplina';
import { aspnetLegado } from './aspnet-legado/disciplina';
import { an01 } from './aspnet-legado/a01-web-forms';
import { an02 } from './aspnet-legado/a02-mvc-rotas';
import { an03 } from './aspnet-legado/a03-estado-config';
import { an04 } from './aspnet-legado/a04-dados-ado';
import { an05 } from './aspnet-legado/a05-migracao';
import { nodejs } from './nodejs/disciplina';
import { nd01 } from './nodejs/a01-fundamentos';
import { nd02 } from './nodejs/a02-eventloop';
import { nd03 } from './nodejs/a03-http-express';
import { nd04 } from './nodejs/a04-api-rest';
import { nd05 } from './nodejs/a05-producao';
import { flutter } from './flutter/disciplina';
import { fl01 } from './flutter/a01-dart';
import { fl02 } from './flutter/a02-widgets';
import { fl03 } from './flutter/a03-layout';
import { fl04 } from './flutter/a04-estado';
import { fl05 } from './flutter/a05-dados-api';
import { claude } from './claude/disciplina';
import { cl01 } from './claude/a01-familia';
import { cl02 } from './claude/a02-prompt-claude';
import { cl03 } from './claude/a03-raciocinio-contexto';
import { cl04 } from './claude/a04-apps';
import { cl05 } from './claude/b01-api';
import { cl06 } from './claude/b02-ferramentas-mcp';
import { cl07 } from './claude/b03-agentes-code';
import { cl08 } from './claude/b04-boas-praticas';
import { cl09 } from './claude/c01-direcao-visual';
import { cl10 } from './claude/c02-animacoes-css';
import { cl11 } from './claude/c03-efeitos-identidade';
import { cl12 } from './claude/c04-movimento-js-3d';
import { cl13 } from './claude/c05-transicoes-telas';
import { cl14 } from './claude/c06-qualidade-tendencias';
import { cl15 } from './claude/c07-tipografia-expressiva';
import { cl16 } from './claude/c08-cor-atmosfera';
import { cl17 } from './claude/c09-layouts-estilos';
import { cl18 } from './claude/c10-interacao-cursor-rolagem';
import { cl19 } from './claude/c11-3d-shaders-imersivo';
import { cl20 } from './claude/c12-biblioteca-prompts-visuais';
import { ss01 } from './sql-server/a01-visao-geral-tipos';
import { ss02 } from './sql-server/a02-consultas-tsql';
import { ss03 } from './sql-server/a03-transacoes-isolamento';
import { ss04 } from './sql-server/a04-views-procedures';
import { ss05 } from './sql-server/a05-indices-desempenho';
import { vu01 } from './vue/a01-o-que-e-vue';
import { vu02 } from './vue/a02-diretivas';
import { vu03 } from './vue/a03-reatividade';
import { vu04 } from './vue/a04-componentes';
import { vu05 } from './vue/a05-api-rotas';
import { engenhariaDados } from './engenharia-dados/disciplina';
import { en01 } from './engenharia-dados/a01-etl';
import { en02 } from './engenharia-dados/a02-qualidade';
import { en03 } from './engenharia-dados/a03-particionamento';
import { en04 } from './engenharia-dados/a04-incremental';
import { en05 } from './engenharia-dados/a05-orquestracao';
import { llmRag } from './llm-rag/disciplina';
import { lr01 } from './llm-rag/a01-tokens-contexto';
import { lr02 } from './llm-rag/a02-embeddings';
import { lr03 } from './llm-rag/a03-chunking';
import { lr04 } from './llm-rag/a04-recuperacao';
import { lr05 } from './llm-rag/a05-prompt-fontes';
import { mlPython } from './ml-python/disciplina';
import { ml01 } from './ml-python/a01-regressao';
import { ml02 } from './ml-python/a02-gradiente';
import { ml03 } from './ml-python/a03-treino-teste';
import { ml04 } from './ml-python/a04-metricas';
import { ml05 } from './ml-python/a05-kmeans';
import { fastapiApi } from './fastapi-api/disciplina';
import { ap01 } from './fastapi-api/a01-rotas';
import { ap02 } from './fastapi-api/a02-parametros';
import { ap03 } from './fastapi-api/a03-validacao';
import { ap04 } from './fastapi-api/a04-status';
import { ap05 } from './fastapi-api/a05-testes';
import { github } from './github/disciplina';
import { gh01 } from './github/a01-git-por-dentro';
import { gh02 } from './github/a02-remoto';
import { gh03 } from './github/a03-pull-requests';
import { gh04 } from './github/a04-issues-conflitos';
import { gh05 } from './github/b01-actions';
import { gh06 } from './github/b02-seguranca';
import { gh07 } from './github/b03-releases';
import { gh08 } from './github/b04-pages-portfolio';
import { ig01 } from './integrador/a01-escopo';
import { ig02 } from './integrador/a02-historias';
import { ig03 } from './integrador/a03-construcao';
import { ig04 } from './integrador/a04-qualidade';
import { ig05 } from './integrador/a05-apresentacao';
import { cr01 } from './carreira/a01-modelo';
import { cr02 } from './carreira/a02-equilibrio';
import { cr03 } from './carreira/a03-mvp';
import { cr04 } from './carreira/a04-etica';
import { cr05 } from './carreira/a05-carreira';
import { projetos } from './projetos/disciplina';
import { pj01 } from './projetos/a01-escopo';
import { pj02 } from './projetos/a02-cronograma';
import { pj03 } from './projetos/a03-estimativas';
import { pj04 } from './projetos/a04-valor-agregado';
import { pj05 } from './projetos/a05-agil';
import { sio } from './sio/disciplina';
import { sio01 } from './sio/a01-tipos';
import { sio02 } from './sio/a02-erp';
import { sio03 } from './sio/a03-crm';
import { sio04 } from './sio/a04-bi';
import { sio05 } from './sio/a05-processos';
import { matematica } from './matematica/disciplina';
import { mt01 } from './matematica/a01-estatistica';
import { mt02 } from './matematica/a02-probabilidade';
import { mt03 } from './matematica/a03-vetores';
import { mt04 } from './matematica/a04-matrizes';
import { mt05 } from './matematica/a05-gradiente';
import { estruturas } from './estruturas/disciplina';
import { ed01 } from './estruturas/a01-complexidade';
import { ed02 } from './estruturas/a02-pilha-fila';
import { ed03 } from './estruturas/a03-lista-ligada';
import { ed04 } from './estruturas/a04-arvore-busca';
import { ed05 } from './estruturas/a05-tabela-hash';
import { engsoft } from './engsoft/disciplina';
import { infra } from './infra/disciplina';
import { ia } from './ia/disciplina';
import { promptEng } from './prompt/disciplina';
import { pe01 } from './prompt/a01-como-a-ia-le';
import { pe02 } from './prompt/a02-anatomia';
import { pe03 } from './prompt/a03-clareza';
import { pe04 } from './prompt/a04-exemplos';
import { pe05 } from './prompt/a05-formato';
import { pe06 } from './prompt/b01-raciocinio';
import { pe07 } from './prompt/b02-encadeamento';
import { pe08 } from './prompt/b03-sistema-papeis';
import { pe09 } from './prompt/b04-iteracao';
import { pe10 } from './prompt/b05-delimitadores';
import { pe11 } from './prompt/c01-saida-estruturada';
import { pe12 } from './prompt/c02-contexto-rag';
import { pe13 } from './prompt/c03-ferramentas';
import { pe14 } from './prompt/c04-parametros';
import { pe15 } from './prompt/c05-codigo';
import { pe16 } from './prompt/d01-avaliacao';
import { pe17 } from './prompt/d02-seguranca';
import { pe18 } from './prompt/d03-alucinacao-vies';
import { pe19 } from './prompt/d04-producao';
import { pe20 } from './prompt/d05-projeto-final';
import { ux } from './ux/disciplina';
import { ux01 } from './ux/a01-ux-pesquisa';
import { ux02 } from './ux/a02-usabilidade';
import { ux03 } from './ux/a03-cor-acessibilidade';
import { ux04 } from './ux/a04-layout-design-system';
import { ux05 } from './ux/a05-prototipo-teste';
import { ia01 } from './ia/a01-ia-e-ml';
import { ia02 } from './ia/a02-knn';
import { ia03 } from './ia/a03-avaliacao';
import { ia04 } from './ia/a04-redes-neurais';
import { ia05 } from './ia/a05-generativa';
import { ia06 } from './ia/b01-assistentes';
import { ia07 } from './ia/b02-escolhendo-modo';
import { ia08 } from './ia/b03-arquivos-imagens';
import { ia09 } from './ia/b04-pesquisa-estudo';
import { ia10 } from './ia/b05-memoria-projetos';
import { ia11 } from './ia/c01-escrita';
import { ia12 } from './ia/c02-dados';
import { ia13 } from './ia/c03-programacao';
import { ia14 } from './ia/c04-automacao';
import { ia15 } from './ia/c05-assistentes-personalizados';
import { ia16 } from './ia/d01-llms-por-dentro';
import { ia17 } from './ia/d02-ft-rag-agentes';
import { ia18 } from './ia/d03-privacidade-lgpd';
import { ia19 } from './ia/d04-etica-impacto';
import { ia20 } from './ia/d05-projeto-final';
import { inf01 } from './infra/a01-servidores';
import { inf02 } from './infra/a02-linux-logs';
import { inf03 } from './infra/a03-conteineres';
import { inf04 } from './infra/a04-nuvem';
import { inf05 } from './infra/a05-monitoramento';
import { es01 } from './engsoft/a01-agil';
import { es02 } from './engsoft/a02-git';
import { es03 } from './engsoft/a03-testes';
import { es04 } from './engsoft/a04-requisitos';
import { es05 } from './engsoft/a05-qualidade';
import { es06 } from './engsoft/b01-casos-de-uso';
import { es07 } from './engsoft/b02-diagrama-classes';
import { es08 } from './engsoft/b03-arquitetura';
import { es09 } from './engsoft/b04-scrum';
import { es10 } from './engsoft/b05-estimativas-riscos';
import { o01 } from './poo/a01-classes';
import { o02 } from './poo/a02-encapsulamento';
import { o03 } from './poo/a03-heranca';
import { o04 } from './poo/a04-polimorfismo';
import { o05 } from './poo/a05-composicao';
import { b01 } from './bancos/a01-modelagem';
import { b02 } from './bancos/a02-normalizacao';
import { b03 } from './bancos/a03-chaves';
import { b04 } from './bancos/a04-indices';
import { b05 } from './bancos/a05-transacoes';
import { bd06 } from './bancos/b01-er-avancado';
import { bd07 } from './bancos/b02-modelo-relacional';
import { bd08 } from './bancos/b03-mapeamento';
import { bd09 } from './bancos/b04-algebra-relacional';
import { bd10 } from './bancos/b05-nosql';
import { s01, s02, s03, s04, s05 } from './sql/aulas';
import { s06, s07, s08, s09, s10 } from './sql/aulas2';
import { python } from './python/disciplina';
import { p01 } from './python/a01-variaveis';
import { p02 } from './python/a02-condicionais';
import { p03 } from './python/a03-listas-lacos';
import { p04 } from './python/a04-funcoes';
import { p05 } from './python/a05-dicionarios';
import { p06 } from './python/b01-textos';
import { p07 } from './python/b02-tuplas-conjuntos';
import { p08 } from './python/b03-arquivos';
import { p09 } from './python/b04-excecoes';
import { p10 } from './python/b05-modulos';
import { py11 } from './python/c01-funcoes-avancadas';
import { py12 } from './python/c02-compreensoes-geradores';
import { py13 } from './python/c03-classes';
import { py14 } from './python/c04-heranca-dataclasses';
import { py15 } from './python/c05-biblioteca-padrao';
import { py16 } from './python/d01-decoradores';
import { py17 } from './python/d02-testes-tipagem';
import { py18 } from './python/d03-concorrencia';
import { py19 } from './python/d04-dados-apis';
import { py20 } from './python/d05-projeto-final';
import { java } from './java/disciplina';
import { jv01 } from './java/a01-primeiro-programa';
import { jv02 } from './java/a02-variaveis-operadores';
import { jv03 } from './java/a03-condicionais';
import { jv04 } from './java/a04-lacos-arrays';
import { jv05 } from './java/a05-metodos';
import { jv06 } from './java/b01-classes-objetos';
import { jv07 } from './java/b02-encapsulamento';
import { jv08 } from './java/b03-heranca-polimorfismo';
import { jv09 } from './java/b04-interfaces-abstratas';
import { jv10 } from './java/b05-enums-records';
import { jv11 } from './java/c01-excecoes';
import { jv12 } from './java/c02-colecoes';
import { jv13 } from './java/c03-generics';
import { jv14 } from './java/c04-lambdas-streams';
import { jv15 } from './java/c05-strings-datas-optional';
import { jv16 } from './java/d01-maven-testes';
import { jv17 } from './java/d02-concorrencia';
import { jv18 } from './java/d03-jvm-memoria';
import { jv19 } from './java/d04-spring-rest';
import { jv20 } from './java/d05-projeto-final';
import { csharp } from './csharp/disciplina';
import { cz01 } from './csharp/a01-primeiro-programa';
import { cz02 } from './csharp/a02-variaveis-operadores';
import { cz03 } from './csharp/a03-condicionais';
import { cz04 } from './csharp/a04-lacos-arrays';
import { cz05 } from './csharp/a05-metodos';
import { cz06 } from './csharp/b01-classes-propriedades';
import { cz07 } from './csharp/b02-heranca-polimorfismo';
import { cz08 } from './csharp/b03-interfaces-abstratas';
import { cz09 } from './csharp/b04-structs-enums-records';
import { cz10 } from './csharp/b05-namespaces-organizacao';
import { cz11 } from './csharp/c01-excecoes';
import { cz12 } from './csharp/c02-colecoes-linq';
import { cz13 } from './csharp/c03-generics';
import { cz14 } from './csharp/c04-async-await';
import { cz15 } from './csharp/c05-delegates-eventos-lambdas';
import { cz16 } from './csharp/d01-nuget-xunit';
import { cz17 } from './csharp/d02-aspnet-web-api';
import { cz18 } from './csharp/d03-entity-framework';
import { cz19 } from './csharp/d04-injecao-dependencia';
import { cz20 } from './csharp/d05-projeto-final';
import { cpp } from './cpp/disciplina';
import { cx01 } from './cpp/a01-primeiro-programa';
import { cx02 } from './cpp/a02-variaveis-operadores';
import { cx03 } from './cpp/a03-condicionais';
import { cx04 } from './cpp/a04-lacos-vetores';
import { cx05 } from './cpp/a05-funcoes-referencias';
import { cx06 } from './cpp/b01-ponteiros-memoria';
import { cx07 } from './cpp/b02-classes-construtores';
import { cx08 } from './cpp/b03-raii-memoria-dinamica';
import { cx09 } from './cpp/b04-heranca-virtual';
import { cx10 } from './cpp/b05-sobrecarga-operadores';
import { cx11 } from './cpp/c01-templates';
import { cx12 } from './cpp/c02-stl-contineres';
import { cx13 } from './cpp/c03-iteradores-lambdas';
import { cx14 } from './cpp/c04-ponteiros-inteligentes';
import { cx15 } from './cpp/c05-semantica-movimento';
import { cx16 } from './cpp/d01-excecoes';
import { cx17 } from './cpp/d02-concorrencia';
import { cx18 } from './cpp/d03-cmake-organizacao';
import { cx19 } from './cpp/d04-testes-sanitizers';
import { cx20 } from './cpp/d05-projeto-final';
import { suporte } from './suporte/disciplina';
import { sd01 } from './suporte/a01-ciclo-do-chamado';
import { sd02 } from './suporte/a02-triagem-priorizacao';
import { sd03 } from './suporte/a03-metodo-diagnostico';
import { sd04 } from './suporte/a04-comunicacao-documentacao';
import { sd05 } from './suporte/a05-ferramentas-windows';
import { sd06 } from './suporte/b01-active-directory-pratica';
import { sd07 } from './suporte/b02-contas-acesso-mfa';
import { sd08 } from './suporte/b03-gpo-dispositivos';
import { sd09 } from './suporte/b04-notebooks-formatacao';
import { sd10 } from './suporte/b05-certificados';
import { sd11 } from './suporte/c01-office-versoes';
import { sd12 } from './suporte/c02-microsoft365-exchange';
import { sd13 } from './suporte/c03-email-pop-imap-smtp';
import { sd14 } from './suporte/c04-citrix-vdi';
import { sd15 } from './suporte/c05-acesso-remoto-sistemas';
import { sd16 } from './suporte/d01-impressao-perifericos';
import { sd17 } from './suporte/d02-desempenho-falhas';
import { sd18 } from './suporte/d03-conectividade-camadas';
import { sd19 } from './suporte/d04-seguranca-atendimento';
import { sd20 } from './suporte/d05-projeto-final-casebook';
import { redescorp } from './redescorp/disciplina';
import { rc01 } from './redescorp/a01-cabeamento-par-trancado';
import { rc02 } from './redescorp/a02-fibra-optica-sfp';
import { rc03 } from './redescorp/a03-switches-vlans-stp';
import { rc04 } from './redescorp/a04-diagnostico-fisico-switch';
import { rc05 } from './redescorp/a05-resumo-camada-fisica';
import { rc06 } from './redescorp/b01-ipv4-cidr';
import { rc07 } from './redescorp/b02-vlan-trunk';
import { rc08 } from './redescorp/b03-roteamento-wan';
import { rc09 } from './redescorp/b04-dhcp';
import { rc10 } from './redescorp/b05-dns';
import { rc11 } from './redescorp/c01-wifi-corporativo';
import { rc12 } from './redescorp/c02-802-1x-radius-nac';
import { rc13 } from './redescorp/c03-firewall-proxy-nat';
import { rc14 } from './redescorp/c04-vpn';
import { rc15 } from './redescorp/c05-segmentacao-zero-trust';
import { rc16 } from './redescorp/d01-osi-diagnostico';
import { rc17 } from './redescorp/d02-ferramentas-captura';
import { rc18 } from './redescorp/d03-monitoramento-snmp';
import { rc19 } from './redescorp/d04-redundancia-operadora';
import { rc20 } from './redescorp/d05-projeto-final-runbook';
import { servcorp } from './servcorp/disciplina';
import { sv01 } from './servcorp/a01-windows-server-funcoes';
import { sv02 } from './servcorp/a02-ad-replicacao-fsmo';
import { sv03 } from './servcorp/a03-gpo-avancado';
import { sv04 } from './servcorp/a04-arquivos-ntfs-dfs';
import { sv05 } from './servcorp/a05-powershell-admin';
import { sv06 } from './servcorp/b01-virtualizacao';
import { sv07 } from './servcorp/b02-vdi-fslogix';
import { sv08 } from './servcorp/b03-storage-raid';
import { sv09 } from './servcorp/b04-backup-rto-rpo';
import { sv10 } from './servcorp/b05-linux-suporte';
import { sv11 } from './servcorp/c01-pki-adcs';
import { sv12 } from './servcorp/c02-sso-mfa-entra';
import { sv13 } from './servcorp/c03-hardening-patch';
import { sv14 } from './servcorp/c04-edr-siem-eventos';
import { sv15 } from './servcorp/c05-privilegio-pam-auditoria';
import { sv16 } from './servcorp/d01-monitoramento-servidores';
import { sv17 } from './servcorp/d02-incidentes-problemas-rca';
import { sv18 } from './servcorp/d03-mudancas-cmdb';
import { sv19 } from './servcorp/d04-resposta-incidentes-seguranca';
import { sv20 } from './servcorp/d05-projeto-final-continuidade';
import { javascript } from './javascript/disciplina';
import { j01 } from './javascript/a01-variaveis';
import { j02 } from './javascript/a02-condicionais';
import { j03 } from './javascript/a03-lacos-arrays';
import { j04 } from './javascript/a04-funcoes';
import { j05 } from './javascript/a05-objetos-arrays';
import { j06 } from './javascript/b01-json';
import { j07 } from './javascript/b02-desestruturacao';
import { j08 } from './javascript/b03-dom';
import { j09 } from './javascript/b04-erros';
import { j10 } from './javascript/b05-assincrono';
import { j11 } from './javascript/c01-estado';
import { j12 } from './javascript/c02-lista-tarefas';
import { j13 } from './javascript/c03-persistencia';
import { j14 } from './javascript/c04-api';
import { j15 } from './javascript/c05-testes';
import { logica } from './logica/disciplina';
import { aula01 } from './logica/m01/a01-o-que-e-algoritmo';
import { aula02 } from './logica/m01/a02-variaveis';
import { aula03 } from './logica/m01/a03-operadores';
import { aula04 } from './logica/m01/a04-condicionais';
import { aula05 } from './logica/m01/a05-repeticao';
import { m02a01 } from './logica/m02/a01-vetores';
import { m02a02 } from './logica/m02/a02-funcoes';
import { m02a03 } from './logica/m02/a03-busca';
import { m02a04 } from './logica/m02/a04-ordenacao';
import { m02a05 } from './logica/m02/a05-recursividade';

export const disciplinas = [
  logica,
  fundamentos,
  web,
  javascript,
  python,
  java,
  csharp,
  cpp,
  suporte,
  redescorp,
  servcorp,
  sql,
  redes,
  ciberseguranca,
  testes,
  ctfl,
  apisMicro,
  requisitos,
  devops,
  sociedade,
  bancos,
  poo,
  so,
  estruturas,
  matematica,
  governanca,
  sio,
  projetos,
  carreira,
  integrador,
  analiseDados,
  pythonDados,
  mlPython,
  llmRag,
  engenhariaDados,
  vue,
  sqlServer,
  aspnetLegado,
  nodejs,
  flutter,
  claude,
  fastapiApi,
  github,
  engsoft,
  infra,
  ia,
  promptEng,
  ux,
];
export const aulas = [
  aula01,
  aula02,
  aula03,
  aula04,
  aula05,
  m02a01,
  m02a02,
  m02a03,
  m02a04,
  m02a05,
  f01,
  f02,
  f03,
  f04,
  f05,
  f06,
  f07,
  f08,
  f09,
  f10,
  f11,
  f12,
  f13,
  f14,
  f15,
  f16,
  f17,
  f18,
  f19,
  f20,
  j01,
  j02,
  j03,
  j04,
  j05,
  j06,
  j07,
  j08,
  j09,
  j10,
  j11,
  j12,
  j13,
  j14,
  j15,
  p01,
  p02,
  p03,
  p04,
  p05,
  p06,
  p07,
  p08,
  p09,
  p10,
  py11,
  py12,
  py13,
  py14,
  py15,
  py16,
  py17,
  py18,
  py19,
  py20,
  jv01,
  jv02,
  jv03,
  jv04,
  jv05,
  jv06,
  jv07,
  jv08,
  jv09,
  jv10,
  jv11,
  jv12,
  jv13,
  jv14,
  jv15,
  jv16,
  jv17,
  jv18,
  jv19,
  jv20,
  cz01,
  cz02,
  cz03,
  cz04,
  cz05,
  cz06,
  cz07,
  cz08,
  cz09,
  cz10,
  cz11,
  cz12,
  cz13,
  cz14,
  cz15,
  cz16,
  cz17,
  cz18,
  cz19,
  cz20,
  cx01,
  cx02,
  cx03,
  cx04,
  cx05,
  cx06,
  cx07,
  cx08,
  cx09,
  cx10,
  cx11,
  cx12,
  cx13,
  cx14,
  cx15,
  cx16,
  cx17,
  cx18,
  cx19,
  cx20,
  sd01,
  sd02,
  sd03,
  sd04,
  sd05,
  sd06,
  sd07,
  sd08,
  sd09,
  sd10,
  sd11,
  sd12,
  sd13,
  sd14,
  sd15,
  sd16,
  sd17,
  sd18,
  sd19,
  sd20,
  rc01,
  rc02,
  rc03,
  rc04,
  rc05,
  rc06,
  rc07,
  rc08,
  rc09,
  rc10,
  rc11,
  rc12,
  rc13,
  rc14,
  rc15,
  rc16,
  rc17,
  rc18,
  rc19,
  rc20,
  sv01,
  sv02,
  sv03,
  sv04,
  sv05,
  sv06,
  sv07,
  sv08,
  sv09,
  sv10,
  sv11,
  sv12,
  sv13,
  sv14,
  sv15,
  sv16,
  sv17,
  sv18,
  sv19,
  sv20,
  s01,
  s02,
  s03,
  s04,
  s05,
  s06,
  s07,
  s08,
  s09,
  s10,
  r01,
  r02,
  r03,
  r04,
  r05,
  r06,
  r07,
  r08,
  r09,
  r10,
  c01,
  c02,
  c03,
  c04,
  c05,
  t01,
  t02,
  t03,
  t04,
  t05,
  ct1,
  ct2,
  ct3,
  ct4,
  ct5,
  ct6,
  ct7,
  ct8,
  api1,
  api2,
  api3,
  api4,
  api5,
  rq1,
  rq2,
  rq3,
  rq4,
  rq5,
  dv1,
  dv2,
  dv3,
  dv4,
  dv5,
  sd1,
  sd2,
  sd3,
  sd4,
  sd5,
  w01,
  w02,
  w03,
  w04,
  w05,
  cs01,
  cs02,
  cs03,
  cs04,
  cs05,
  cs06,
  cs07,
  cs08,
  cs09,
  cs10,
  cs11,
  cs12,
  cs13,
  cs14,
  cs15,
  b01,
  b02,
  b03,
  b04,
  b05,
  bd06,
  bd07,
  bd08,
  bd09,
  bd10,
  o01,
  o02,
  o03,
  o04,
  o05,
  so01,
  so02,
  so03,
  so04,
  so05,
  ed01,
  ed02,
  ed03,
  ed04,
  ed05,
  mt01,
  mt02,
  mt03,
  mt04,
  mt05,
  gv01,
  gv02,
  gv03,
  gv04,
  gv05,
  sio01,
  sio02,
  sio03,
  sio04,
  sio05,
  pj01,
  pj02,
  pj03,
  pj04,
  pj05,
  cr01,
  cr02,
  cr03,
  cr04,
  cr05,
  ig01,
  ig02,
  ig03,
  ig04,
  ig05,
  ad01,
  ad02,
  ad03,
  ad04,
  ad05,
  pd01,
  pd02,
  pd03,
  pd04,
  pd05,
  ml01,
  lr01,
  lr02,
  lr03,
  lr04,
  lr05,
  en01,
  en02,
  en03,
  en04,
  en05,
  vu01,
  vu02,
  vu03,
  vu04,
  vu05,
  ss01,
  ss02,
  ss03,
  ss04,
  ss05,
  an01,
  an02,
  an03,
  an04,
  an05,
  nd01,
  nd02,
  nd03,
  nd04,
  nd05,
  fl01,
  fl02,
  fl03,
  fl04,
  fl05,
  cl01,
  cl02,
  cl03,
  cl04,
  cl05,
  cl06,
  cl07,
  cl08,
  cl09,
  cl10,
  cl11,
  cl12,
  cl13,
  cl14,
  cl15,
  cl16,
  cl17,
  cl18,
  cl19,
  cl20,
  ml02,
  ml03,
  ml04,
  ml05,
  ap01,
  ap02,
  ap03,
  ap04,
  ap05,
  gh01,
  gh02,
  gh03,
  gh04,
  gh05,
  gh06,
  gh07,
  gh08,
  es01,
  es02,
  es03,
  es04,
  es05,
  es06,
  es07,
  es08,
  es09,
  es10,
  inf01,
  inf02,
  inf03,
  inf04,
  inf05,
  ia01,
  ia02,
  ia03,
  ia04,
  ia05,
  ia06,
  ia07,
  ia08,
  ia09,
  ia10,
  ia11,
  ia12,
  ia13,
  ia14,
  ia15,
  ia16,
  ia17,
  ia18,
  ia19,
  ia20,
  pe01,
  pe02,
  pe03,
  pe04,
  pe05,
  pe06,
  pe07,
  pe08,
  pe09,
  pe10,
  pe11,
  pe12,
  pe13,
  pe14,
  pe15,
  pe16,
  pe17,
  pe18,
  pe19,
  pe20,
  ux01,
  ux02,
  ux03,
  ux04,
  ux05,
];
export { glossario };
