// Gera as páginas da Central de Documentos a partir dos modelos em documentos/app/modelos/*.js.
//
//   node scripts/gerar_documentos.mjs
//
// Gera: documentos/index.html (central), documentos/<slug>/index.html (uma por modelo),
// documentos/indice.json (busca do portal) e atualiza o sitemap.xml.
// Para incluir um modelo novo: adicione um bloco R.push({...}) num arquivo de modelos
// e rode o script de novo. Nada mais precisa ser reconstruído.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOC = path.join(RAIZ, 'documentos');
const SITE = 'https://portaljuniorarrais.com.br';
const HOJE = '2026-12-22';

const CATEGORIAS = {
  beneficios: { nome: 'Benefícios e cadastro', desc: 'Declarações para cadastros sociais, pedidos de benefício e situação familiar.' },
  trabalho: { nome: 'Trabalho e renda', desc: 'Declarações sobre emprego, desemprego, atividades informais e recibos.' },
  educacao: { nome: 'Educação', desc: 'Apoios escritos para bolsas, financiamento e cotas de ensino.' },
  direitos: { nome: 'Direitos e família', desc: 'Declarações e instrumentos sobre família, Justiça e poderes para agir em nome de outra pessoa.' }
};

const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dataBr = (iso) => iso.split('-').reverse().join('/');

// ---------- carrega os modelos ----------
global.window = global;
global.PJA_MODELOS = [];
for (const f of ['beneficios.js', 'trabalho.js', 'educacao-direitos.js']) {
  const code = fs.readFileSync(path.join(DOC, 'app', 'modelos', f), 'utf8');
  vm.runInThisContext(code, { filename: f });
}
const MODELOS = global.PJA_MODELOS;

// ---------- validação ----------
const erros = [];
const slugs = new Set();
const OBRIGATORIOS = ['slug', 'titulo', 'nome', 'categoria', 'resumo', 'finalidade', 'quemDeclara', 'quandoPedem',
  'comoPreencher', 'complementares', 'faq', 'referencias', 'relacionados', 'campos', 'texto', 'revisao'];
for (const m of MODELOS) {
  for (const k of OBRIGATORIOS) if (m[k] === undefined) erros.push(`${m.slug || '?'}: falta "${k}"`);
  if (slugs.has(m.slug)) erros.push(`slug repetido: ${m.slug}`);
  slugs.add(m.slug);
  if (!CATEGORIAS[m.categoria]) erros.push(`${m.slug}: categoria desconhecida "${m.categoria}"`);
  if (m.resumo && (m.resumo.length < 80 || m.resumo.length > 170)) erros.push(`${m.slug}: resumo com ${m.resumo.length} caracteres (ideal 80 a 170)`);
  if (m.titulo && /CERTID|ATESTADO|LAUDO/i.test(m.titulo)) erros.push(`${m.slug}: título parece certidão/atestado/laudo`);
  if (m.revisao && !m.revisao.status) erros.push(`${m.slug}: revisao sem status`);
  // o texto precisa rodar sem erro com os campos vazios
  try {
    const h = { c: () => '__________', opc: () => '', moeda: () => 'R$ ______', ext: () => '__________', v: () => '', localData: () => '' };
    m.texto({}, h);
  } catch (e) { erros.push(`${m.slug}: texto falha com campos vazios: ${e.message}`); }
  for (const r of m.referencias) if (!r.url || !r.nome) erros.push(`${m.slug}: referência incompleta`);
  for (const rel of m.relacionados) if (!slugs.has(rel) && !MODELOS.some(x => x.slug === rel)) erros.push(`${m.slug}: relacionado inexistente "${rel}"`);
}
if (erros.length) {
  console.error('Erros nos modelos:\n- ' + erros.join('\n- '));
  process.exit(1);
}

// ---------- pedaços comuns das páginas ----------
const indexHtml = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8').replace(/\r/g, '');
const headAnalytics = indexHtml.match(/<!-- ADSENSE -->[\s\S]*?<!-- fim do Google Analytics -->/)[0];
const footerHtml = `  <footer>
    <div class="container footer-inner">
      <p>&copy; 2026 Portal Júnior Arrais. Todos os direitos reservados. &middot; <a href="/sobre.html">Sobre</a> &middot; <a href="/contato.html">Contato</a> &middot; <a href="/documentos/">Documentos</a> &middot; <a href="/politica-de-privacidade.html">Política de Privacidade</a> &middot; <a href="/termos-de-uso.html">Termos de Uso</a></p>
    </div>
  </footer>`;

const NAV = [
  ['/', 'Início'], ['/bolsa-familia.html', 'Bolsa Família'], ['/inss.html', 'INSS'], ['/bpc-loas.html', 'BPC/LOAS'],
  ['/noticias.html?cat=Benef%C3%ADcios', 'Benefícios'], ['/gas-do-povo.html', 'Gás do Povo'], ['/pe-de-meia.html', 'Pé-de-Meia'],
  ['/emprestimo.html', 'Empréstimo'], ['/documentos/', 'Documentos'], ['/noticias.html', 'Notícias'], ['/guias.html', 'Guias']
];

function cabecalho() {
  const links = NAV.map(([h, t]) => `        <a href="${h}"${h === '/documentos/' ? ' class="ativo" aria-current="page"' : ''}>${t}</a>`).join('\n');
  return `  <a class="pular-conteudo" href="#conteudo">Pular para o conteúdo</a>

  <header>
    <div class="container topo-central">
      <a class="logo" href="/">
        <img src="/img/logo-header.png" alt="Portal Júnior Arrais" class="logo-img">
      </a>
      <form class="busca" action="/noticias.html" method="get">
        <input type="search" name="q" placeholder="Pesquisar…" autocomplete="off" aria-label="Pesquisar notícias e documentos">
        <button type="submit" aria-label="Buscar"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.2-4.2"/></svg></button>
      </form>
    </div>
    <nav class="faixa-categorias">
      <div class="container faixa-inner">
${links}
      </div>
    </nav>
  </header>`;
}

const SCRIPTS = `  <script src="/site.js?v=6"></script>
  <script src="/documentos/app/formatos.js?v=1" defer></script>
  <script src="/documentos/app/modelos/beneficios.js?v=1" defer></script>
  <script src="/documentos/app/modelos/trabalho.js?v=1" defer></script>
  <script src="/documentos/app/modelos/educacao-direitos.js?v=1" defer></script>
  <script src="/documentos/app/central.js?v=1" defer></script>`;

function headPagina({ titulo, descricao, canonical, jsonld, extraCss = '' }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(titulo)}</title>
  <meta name="description" content="${esc(descricao)}">
  <link rel="canonical" href="${SITE}${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(titulo)}">
  <meta property="og:description" content="${esc(descricao)}">
  <meta property="og:url" content="${SITE}${canonical}">
  <meta name="theme-color" content="#ffffff">
  <meta name="robots" content="index, follow">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="icon" type="image/png" href="/favicon.png">
  <link rel="stylesheet" href="/styles.css?v=9">
  <link rel="stylesheet" href="/documentos/app/central.css?v=1">
  <script type="application/ld+json">
${JSON.stringify(jsonld, null, 2)}
  </script>
  ${headAnalytics}
${extraCss}
</head>
<body>
`;
}

const fmtDataPt = (iso) => dataBr(iso);

// ---------- página de um modelo ----------
function paginaModelo(m) {
  const cat = CATEGORIAS[m.categoria];
  const url = `/documentos/${m.slug}/`;
  const titulo = `${m.nome}: modelo para preencher e baixar em PDF ou Word | Portal Júnior Arrais`;
  const descricao = m.resumo;
  const faqLd = m.faq.map(q => ({ '@type': 'Question', name: q.p, acceptedAnswer: { '@type': 'Answer', text: q.r } }));
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: m.nome, description: descricao, url: SITE + url,
      inLanguage: 'pt-BR', datePublished: HOJE, dateModified: HOJE,
      isPartOf: { '@type': 'WebSite', name: 'Portal Júnior Arrais', url: SITE + '/' },
      publisher: { '@type': 'Organization', name: 'Portal Júnior Arrais', url: SITE + '/' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Documentos', item: SITE + '/documentos/' },
      { '@type': 'ListItem', position: 3, name: cat.nome, item: SITE + '/documentos/#' + m.categoria },
      { '@type': 'ListItem', position: 4, name: m.nome, item: SITE + url }
    ] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqLd }
  ];

  const relacionados = m.relacionados.map(s => MODELOS.find(x => x.slug === s)).filter(Boolean);
  const passos = ['Escolha o documento', 'Preencha os dados', 'Confira o documento', 'Baixe ou imprima', 'Assine'];

  const html = headPagina({ titulo, descricao, canonical: url, jsonld }) + cabecalho() + `

  <main id="conteudo" tabindex="-1" class="doc-pagina">
    <nav class="migalhas" aria-label="Você está em">
      <ol>
        <li><a href="/">Início</a></li>
        <li><a href="/documentos/">Documentos</a></li>
        <li><a href="/documentos/#${m.categoria}">${esc(cat.nome)}</a></li>
        <li aria-current="page">${esc(m.nome)}</li>
      </ol>
    </nav>

    <header class="doc-cabeca container">
      <p class="rotulo">${esc(cat.nome)}</p>
      <h1>${esc(m.nome)}</h1>
      <p class="doc-resumo">${esc(m.resumo)}</p>
    </header>

    <section class="container" aria-label="Gerador do documento">
      <section id="gerador" class="gerador" data-modelo="${m.slug}" data-view="preencher">
        <ol class="passos" aria-label="Como usar">
${passos.map((p, i) => `          <li><span class="num">${i + 1}</span> ${esc(p)}</li>`).join('\n')}
        </ol>

        <div class="gerador-abas" role="group" aria-label="Escolha o que ver na tela">
          <button type="button" data-ver="preencher" aria-pressed="true">1. Preencher</button>
          <button type="button" data-ver="ver" aria-pressed="false">2. Conferir o documento</button>
        </div>

        <div class="gerador-corpo">
          <div class="gerador-form">
            <form id="gf" novalidate autocomplete="off">
              <p class="legenda-form">Os campos marcados com <em>(opcional)</em> podem ficar em branco.</p>
              <div id="gf-erros" class="gf-erros" hidden role="alert"></div>
              <div id="gf-campos"></div>
            </form>
          </div>

          <div class="gerador-previa">
            <p class="previa-titulo">Pré-visualização em A4</p>
            <div class="previa-fundo">
              <article id="gf-folha" class="folha" aria-label="Pré-visualização do documento"></article>
            </div>
          </div>
        </div>

        <div class="gerador-acoes" role="group" aria-label="Baixar ou imprimir">
          <button type="button" class="btn-principal" data-acao="pdf">Baixar em PDF</button>
          <button type="button" class="btn-principal" data-acao="docx">Baixar em Word (.docx)</button>
          <button type="button" data-acao="imprimir">Imprimir</button>
          <button type="button" data-acao="copiar">Copiar texto</button>
          <button type="button" data-acao="branco-pdf">Modelo em branco (PDF)</button>
          <button type="button" data-acao="branco-docx">Modelo em branco (Word)</button>
          <button type="button" class="btn-perigo" data-acao="limpar">Limpar formulário</button>
        </div>

        <p class="privacidade-curta"><strong>Seus dados ficam só no seu aparelho.</strong> Não pedimos cadastro, login, e-mail, telefone nem pagamento. O que você digita não é enviado, guardado nem registrado. Ao baixar, o arquivo é gerado no seu próprio navegador.</p>
      </section>
    </section>

    <div class="container doc-corpo">
      <section aria-labelledby="h-finalidade">
        <h2 id="h-finalidade">Para que serve este documento</h2>
        <p>${esc(m.finalidade)}</p>
      </section>

      <section aria-labelledby="h-quem">
        <h2 id="h-quem">Quem declara</h2>
        <p>${esc(m.quemDeclara)}</p>
      </section>

      <section aria-labelledby="h-quando">
        <h2 id="h-quando">Quando o documento costuma ser pedido</h2>
        <p>${esc(m.quandoPedem)}</p>
      </section>

      <section aria-labelledby="h-como">
        <h2 id="h-como">Como preencher</h2>
        <ol class="lista-passos">
${m.comoPreencher.map(p => `          <li>${esc(p)}</li>`).join('\n')}
        </ol>
      </section>

      <section aria-labelledby="h-complementares">
        <h2 id="h-complementares">Documentos complementares que a instituição pode exigir</h2>
        <p>Cada órgão define o que aceita. Estes são os documentos mais pedidos junto com este modelo:</p>
        <ul>
${m.complementares.map(p => `          <li>${esc(p)}</li>`).join('\n')}
        </ul>
      </section>

      <section aria-labelledby="h-faq">
        <h2 id="h-faq">Perguntas frequentes</h2>
${m.faq.map(q => `        <h3>${esc(q.p)}</h3>\n        <p>${esc(q.r)}</p>`).join('\n')}
      </section>

      <section aria-labelledby="h-referencias" class="referencias">
        <h2 id="h-referencias">Referências oficiais</h2>
        <ul>
${m.referencias.map(r => `          <li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nome)}</a></li>`).join('\n')}
        </ul>
      </section>

      <section aria-labelledby="h-relacionados">
        <h2 id="h-relacionados">Outros documentos relacionados</h2>
        <ul class="relacionados">
${relacionados.map(r => `          <li><a href="/documentos/${r.slug}/">${esc(r.nome)}</a></li>`).join('\n')}
        </ul>
        <p><a href="/documentos/">Ver todos os documentos da central</a></p>
      </section>

      <section aria-labelledby="h-dados" class="aviso-dados">
        <h2 id="h-dados">Como tratamos seus dados</h2>
        <p>O preenchimento e a geração do arquivo acontecem dentro do seu navegador. O texto digitado não é enviado ao nosso servidor, não fica armazenado, não entra na web de endereços e não é compartilhado com ferramentas de análise. Medimos apenas quantas pessoas abrem cada modelo e quantas baixam o arquivo, sem nenhum dado preenchido. Veja a <a href="/politica-de-privacidade.html">Política de Privacidade</a>.</p>
      </section>

      <section aria-labelledby="h-aviso" class="aviso-legal">
        <h2 id="h-aviso">Antes de usar</h2>
        <p>Este é um modelo de texto gratuito e não é certidão, atestado, laudo nem documento oficial. Ele não garante a aceitação por nenhum órgão ou instituição. Antes de entregar, confirme se a instituição aceita esse tipo de declaração e, em caso de dúvida, procure orientação jurídica ou a Defensoria Pública.</p>
        <p class="revisao">Texto de <time datetime="${HOJE}">${fmtDataPt(HOJE)}</time>. Situação da revisão jurídica: <strong>${m.revisao.status === 'aprovado' ? 'aprovado' : 'pendente'}</strong>.</p>
      </section>
    </div>
  </main>

${footerHtml}

${SCRIPTS}
</body>
</html>
`;
  return html;
}

// ---------- central ----------
function paginaCentral() {
  const titulo = 'Documentos gratuitos para preencher online: declarações, recibos e procurações | Portal Júnior Arrais';
  const descricao = 'Modelos gratuitos de declaração, recibo e procuração para preencher online, sem cadastro. Baixe em PDF ou Word e imprima em A4.';
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Central de Documentos Gratuitos', description: descricao,
      url: SITE + '/documentos/', inLanguage: 'pt-BR', datePublished: HOJE, dateModified: HOJE,
      isPartOf: { '@type': 'WebSite', name: 'Portal Júnior Arrais', url: SITE + '/' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Documentos', item: SITE + '/documentos/' }
    ] },
    { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: MODELOS.map((m, i) => ({
      '@type': 'ListItem', position: i + 1, name: m.nome, url: SITE + '/documentos/' + m.slug + '/' })) }
  ];

  const secoes = Object.keys(CATEGORIAS).map(cat => {
    const lista = MODELOS.filter(m => m.categoria === cat);
    const cards = lista.map(m => `        <a class="doc-card" href="/documentos/${m.slug}/" data-busca="${esc(m.nome + ' ' + m.resumo + ' ' + m.finalidade)}">
          <h3>${esc(m.nome)}</h3>
          <p>${esc(m.finalidade.split('. ')[0].replace(/\.$/, ''))}.</p>
          <span class="ver">Preencher e baixar &rarr;</span>
        </a>`).join('\n');
    return `      <section class="doc-secao" id="${cat}" aria-labelledby="t-${cat}">
        <h2 id="t-${cat}">${esc(CATEGORIAS[cat].nome)} <span class="contagem">(${lista.length})</span></h2>
        <p class="doc-secao-desc">${esc(CATEGORIAS[cat].desc)}</p>
        <div class="doc-grade">
${cards}
        </div>
      </section>`;
  }).join('\n');

  const chips = Object.keys(CATEGORIAS).map(c => `<a href="#${c}">${esc(CATEGORIAS[c].nome)}</a>`).join('');

  return headPagina({ titulo, descricao, canonical: '/documentos/', jsonld }) + cabecalho() + `

  <main id="conteudo" tabindex="-1" class="central">
    <header class="central-topo container">
      <p class="rotulo">Gratuito · sem cadastro</p>
      <h1>Documentos gratuitos para preencher online</h1>
      <p class="central-intro">Escolha um modelo, preencha os dados, confira o documento e baixe em PDF ou Word, ou imprima. Tudo acontece no seu aparelho: nada é enviado, guardado nem pedido sem necessidade.</p>

      <ol class="passos passos-grandes" aria-label="Como funciona">
        <li><span class="num">1</span> Escolher o documento</li>
        <li><span class="num">2</span> Preencher os dados</li>
        <li><span class="num">3</span> Conferir o documento</li>
        <li><span class="num">4</span> Baixar ou imprimir</li>
        <li><span class="num">5</span> Assinar</li>
      </ol>

      <form class="doc-busca" role="search" onsubmit="return false">
        <label for="docs-busca">Buscar por nome ou finalidade</label>
        <input id="docs-busca" type="search" placeholder="Ex.: renda, recibo, união, procuração" autocomplete="off">
      </form>
      <nav class="chips" aria-label="Categorias">${chips}</nav>
    </header>

    <div class="container central-corpo">
${secoes}
      <p id="docs-vazio" class="doc-vazio" hidden>Nenhum documento combina com essa busca. Tente outra palavra, como "renda" ou "recibo".</p>

      <section class="central-aviso" aria-labelledby="h-antes">
        <h2 id="h-antes">Antes de usar qualquer modelo</h2>
        <ul>
          <li>Os modelos são textos gratuitos. Não são certidões, atestados, laudos nem documentos oficiais.</li>
          <li>Nenhum modelo garante que o órgão, a escola ou a instituição vai aceitar. Confirme antes de entregar.</li>
          <li>Quem declara é responsável pelo que escreve. Declarar falsamente pode gerar consequências civis, administrativas e penais.</li>
          <li>Em caso de dúvida, procure orientação jurídica ou a Defensoria Pública.</li>
        </ul>
        <p>Seus dados ficam no seu aparelho. Veja como tratamos as informações na <a href="/politica-de-privacidade.html">Política de Privacidade</a>.</p>
      </section>
    </div>
  </main>

${footerHtml}

${SCRIPTS}
</body>
</html>
`;
}

// ---------- escreve ----------
const escritos = [];
function escreve(arquivo, conteudo) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  fs.writeFileSync(arquivo, conteudo, 'utf8');
  escritos.push(path.relative(RAIZ, arquivo).replace(/\\/g, '/'));
}

escreve(path.join(DOC, 'index.html'), paginaCentral());
for (const m of MODELOS) escreve(path.join(DOC, m.slug, 'index.html'), paginaModelo(m));

const indice = MODELOS.map(m => ({
  slug: m.slug, nome: m.nome, categoria: m.categoria, categoriaNome: CATEGORIAS[m.categoria].nome,
  url: `/documentos/${m.slug}/`, resumo: m.resumo, finalidade: m.finalidade
}));
escreve(path.join(DOC, 'indice.json'), JSON.stringify(indice, null, 2) + '\n');

// sitemap: remove entradas antigas da central e acrescenta as atuais
const smPath = path.join(RAIZ, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8').replace(/\r/g, '');
sm = sm.replace(/\s*<url><loc>https:\/\/portaljuniorarrais\.com\.br\/documentos\/[^<]*<\/loc>[\s\S]*?<\/url>/g, '');
const novas = [`  <url><loc>${SITE}/documentos/</loc><lastmod>${HOJE}</lastmod></url>`]
  .concat(MODELOS.map(m => `  <url><loc>${SITE}/documentos/${m.slug}/</loc><lastmod>${HOJE}</lastmod></url>`));
sm = sm.replace('</urlset>', novas.join('\n') + '\n</urlset>');
fs.writeFileSync(smPath, sm, 'utf8');
escritos.push('sitemap.xml');

console.log(`Modelos: ${MODELOS.length}. Arquivos gerados: ${escritos.length}.`);
