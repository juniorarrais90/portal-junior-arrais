/* ============================================
   Canal do Junior Arrais — lógica do site
   (usada apenas para a vitrine de vídeos)
   ============================================ */

const PLAY_SVG = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';

/* Busca com tempo limite: se a rede travar, desiste depois de `ms` (padrão 8 s). */
function buscarComTempo(url, opcoes, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms || 8000);
  return fetch(url, Object.assign({}, opcoes || {}, { signal: ctrl.signal }))
    .finally(() => clearTimeout(timer));
}

/* Esqueleto (caixinhas cinzas) enquanto os vídeos carregam. */
function mostrarEsqueletoVideos(vg) {
  if (!document.getElementById('pja-skeleton-css')) {
    const st = document.createElement('style');
    st.id = 'pja-skeleton-css';
    st.textContent = '@keyframes pjaPisca{0%,100%{opacity:.5}50%{opacity:1}}' +
      '.pja-sk{background:#e5e7eb;border-radius:10px;animation:pjaPisca 1.2s ease-in-out infinite}' +
      '.pja-sk-thumb{aspect-ratio:16/9;margin-bottom:10px}' +
      '.pja-sk-linha{height:14px;margin:6px 0}';
    document.head.appendChild(st);
  }
  vg.innerHTML = [1, 2, 3].map(() =>
    '<div class="video-card" aria-hidden="true"><div class="pja-sk pja-sk-thumb"></div>' +
    '<div class="pja-sk pja-sk-linha"></div><div class="pja-sk pja-sk-linha" style="width:60%"></div></div>'
  ).join('');
}

async function iniciarVideos() {
  try {
    const vgEsq = document.getElementById('grid-videos');
    if (vgEsq) mostrarEsqueletoVideos(vgEsq);
    const resp = await buscarComTempo('/data/videos.json');
    if (!resp.ok) return;
    const dados = await resp.json();

    const vg = document.getElementById('grid-videos');
    if (vg) {
      vg.innerHTML = dados.videos.map(v => `
        <a class="video-card" href="https://www.youtube.com/watch?v=${v.videoId}" target="_blank" rel="noopener">
          <div class="video-thumb">
            <img src="https://img.youtube.com/vi/${v.videoId}/hqdefault.jpg" alt="" loading="lazy">
            <div class="play-overlay"><div class="play-btn">${PLAY_SVG}</div></div>
          </div>
          <h3>${v.titulo}</h3>
        </a>`).join('');
    }

    document.querySelectorAll('[data-canal-url]').forEach(el => {
      el.href = dados.canalUrl;
    });
  } catch (e) {
    console.error(e);
    const vgErr = document.getElementById('grid-videos');
    if (vgErr && vgErr.querySelector('.pja-sk')) vgErr.innerHTML = '';
  }
}

document.addEventListener('DOMContentLoaded', iniciarVideos);


/* ---------- Aviso de cookies (LGPD) ---------- */
(function(){
  var CHAVE = 'pja-cookies';

  function liberar(){
    if (typeof window.gtag !== 'function') return;
    window.gtag('consent', 'update', {
      'ad_storage': 'granted',
      'ad_user_data': 'granted',
      'ad_personalization': 'granted',
      'analytics_storage': 'granted'
    });
  }

  var escolha = null;
  try { escolha = localStorage.getItem(CHAVE); } catch(e) { return; }

  if (escolha === 'ok') { liberar(); return; }   // ja aceitou antes
  if (escolha === 'nao') return;                  // ja recusou antes

  var prefixo = location.pathname.indexOf('/noticias/') > -1 ? '../' : '';
  var bar = document.createElement('div');
  bar.className = 'cookie-bar';
  bar.innerHTML = '<p>Usamos cookies para medir quantas pessoas visitam o portal e melhorar o conteúdo. ' +
    'Você decide: nada é medido enquanto não autorizar. Veja a nossa ' +
    '<a href="/politica-de-privacidade.html">Política de Privacidade</a>.</p>' +
    '<div class="cookie-botoes">' +
    '<button type="button" class="cookie-recusar">Agora não</button>' +
    '<button type="button" class="cookie-aceitar">Aceitar</button>' +
    '</div>';

  function guardar(valor){
    try { localStorage.setItem(CHAVE, valor); } catch(e){}
    bar.remove();
  }

  bar.querySelector('.cookie-aceitar').addEventListener('click', function(){
    guardar('ok');
    liberar();
  });
  bar.querySelector('.cookie-recusar').addEventListener('click', function(){
    guardar('nao');
  });

  document.body.appendChild(bar);
})();

/* ---------- Busca e filtro por categoria (noticias.html) ---------- */
(function(){
  if (!/noticias\.html/.test(location.pathname)) return;
  var params = new URLSearchParams(location.search);
  var q = (params.get('q')||'').trim().toLowerCase();
  var cat = (params.get('cat')||'').trim().toLowerCase();
  if (!q && !cat) return;
  var titulo = document.querySelector('.section-head h2');
  if (titulo) titulo.textContent = q ? ('Resultados para: "' + (params.get('q')||'') + '"') : ('Notícias de ' + params.get('cat'));
  var alguma = false;
  document.querySelectorAll('.grid .card').forEach(function(card){
    var chip = (card.querySelector('.chip')||{}).textContent || '';
    var texto = card.textContent.toLowerCase();
    var ok = q ? texto.indexOf(q) > -1 : chip.trim().toLowerCase() === cat;
    if (!ok) card.style.display = 'none'; else alguma = true;
  });
  if (!alguma) {
    var g = document.querySelector('.grid');
    if (g) g.insertAdjacentHTML('beforebegin', '<p style="color:#5a6b7f; margin: 6px 0 18px">Nenhuma notícia encontrada. <a href="noticias.html">Ver todas</a>.</p>');
  }
})();

/* ===== Compartilhamento das matérias ===== */
function pjaDadosNoticia(){
  var t = (document.querySelector('meta[property="og:title"]')||{}).content || document.title;
  var u = (document.querySelector('link[rel="canonical"]')||{}).href || location.href;
  var img = (document.querySelector('meta[property="og:image"]')||{}).content || '';
  return {titulo:t, url:u, img:img};
}
function pjaCopiarLink(btn){
  var d = pjaDadosNoticia();
  var original = btn.getAttribute('data-rotulo') || btn.textContent;
  btn.setAttribute('data-rotulo', original);

  function feedback(txt){
    btn.textContent = txt;
    setTimeout(function(){ btn.textContent = original; }, 2200);
  }

  // Copia com textarea + execCommand('copy'). E SINCRONO: aproveita o gesto do
  // usuario, nao pede permissao, nao depende do foco da janela e funciona nas
  // WebViews do Instagram e do Facebook, de onde vem boa parte do trafego.
  //
  // NAO usar navigator.clipboard.writeText aqui. Ela e assincrona e, quando a
  // aba esta sem foco ou a permissao fica pendente, NAO rejeita: fica pendente
  // para sempre e CONGELA a pagina. Foi o que quebrou este botao antes.
  function copiar(){
    try {
      var ta = document.createElement('textarea');
      ta.value = d.url;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';
      document.body.appendChild(ta);
      ta.focus(); ta.select(); ta.setSelectionRange(0, ta.value.length); // iOS
      var deu = document.execCommand('copy');
      document.body.removeChild(ta);
      return deu;
    } catch(e){ return false; }
  }

  // Se nao copiar, mostra o link num campo ja selecionado, dentro da barra.
  // Nunca usar prompt() nem alert(): sao modais, travam a pagina e varios
  // navegadores de celular simplesmente ignoram.
  function mostrarCampo(){
    var barra = btn.closest('.share-bar') || btn.parentNode;
    var antigo = barra.querySelector('.share-link-manual');
    if (antigo) antigo.remove();
    var box = document.createElement('div');
    box.className = 'share-link-manual';
    box.style.cssText = 'width:100%;margin-top:10px;display:flex;gap:8px;align-items:center';
    var inp = document.createElement('input');
    inp.type = 'text'; inp.value = d.url; inp.readOnly = true;
    inp.style.cssText = 'flex:1;min-width:0;padding:9px 11px;border:1px solid #cbd6e2;' +
      'border-radius:8px;font-size:14px;color:#1E2A38;background:#fff';
    var dica = document.createElement('span');
    dica.textContent = 'Toque e segure para copiar';
    dica.style.cssText = 'font-size:12px;color:#5a6b7f;white-space:nowrap';
    box.appendChild(inp); box.appendChild(dica);
    barra.appendChild(box);
    inp.focus(); inp.select(); inp.setSelectionRange(0, inp.value.length);
    feedback('Copie o link abaixo');
  }

  if (copiar()) feedback('Link copiado!'); else mostrarCampo();
}

function pjaBaixarArte(btn){
  var d = pjaDadosNoticia();
  var slug = d.url.split('/').pop().replace('.html','');
  var arte = d.img.replace('/img/' + slug + '.png', '/img/stories/' + slug + '.png');
  function baixar(url, fallback){
    buscarComTempo(url).then(function(r){ if(!r.ok) throw 0; return r.blob(); }).then(function(b){
      var a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = 'story-' + slug + '.png';
      document.body.appendChild(a); a.click(); a.remove();
    }).catch(function(){ if (fallback) baixar(fallback, null); });
  }
  baixar(arte, d.img);
}
/* modo arte: aparece só para quem abriu uma vez com ?arte=1 */
(function(){
  try {
    if (/[?&]arte=1/.test(location.search)) localStorage.setItem('pja-arte','1');
    if (localStorage.getItem('pja-arte') === '1') document.documentElement.classList.add('pja-admin');
  } catch(e){}
})();

function pjaFacebook(btn){
  var d = pjaDadosNoticia();
  var sharer = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(d.url);
  var ehCelular = /Android|iPhone|iPad/i.test(navigator.userAgent);
  if (!ehCelular) {
    window.open(sharer, '_blank', 'noopener,width=640,height=580');
    return;
  }
  // celular: abre o compositor DENTRO do app do Facebook (porta semioficial)
  var inicio = Date.now();
  try { location.href = 'fb://faceweb/f?href=' + encodeURIComponent(sharer); } catch(e){}
  setTimeout(function(){
    // se o app não abriu (página continua visível), plano B: folha do sistema
    if (!document.hidden && Date.now() - inicio < 2500) {
      if (navigator.share) { navigator.share({title:d.titulo, url:d.url}); }
      else { location.href = sharer; }
    }
  }, 1400);
}

/* ============================================
   Notificações no navegador (OneSignal) — 14/11/2026
   Fica desligado enquanto ONESIGNAL_APP_ID estiver vazio.
   O arquivo OneSignalSDKWorker.js precisa estar na raiz do site.
   ============================================ */
var ONESIGNAL_APP_ID = '6c05b9ca-6b3c-4a3b-8dd4-0a4ed7284ab0';
(function () {
  if (!ONESIGNAL_APP_ID || !('Notification' in window) || !('serviceWorker' in navigator)) return;
  if (location.hostname !== 'portaljuniorarrais.com.br') return;
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(function (OneSignal) {
    return OneSignal.init({
      appId: ONESIGNAL_APP_ID,
      safari_web_id: 'web.onesignal.auto.50aab334-fdef-4f2b-a12a-95c1e616813d',
      serviceWorkerPath: '/OneSignalSDKWorker.js',
      serviceWorkerParam: { scope: '/' },
      notifyButton: { enable: false },
      welcomeNotification: {
        title: 'Portal Júnior Arrais',
        message: 'Pronto! Você vai receber as notícias importantes por aqui.'
      },
      promptOptions: {
        slidedown: {
          prompts: [{
            type: 'push',
            autoPrompt: true,
            delay: { pageViews: 1, timeDelay: 15 },
            text: {
              actionMessage: 'Quer saber na hora quando sair notícia de Bolsa Família, INSS e benefícios?',
              acceptButton: 'Quero receber',
              cancelButton: 'Agora não'
            }
          }]
        }
      }
    });
  });
  // Carrega o SDK só depois da página pronta (2 s depois do load): o aviso de push já espera 15 s.
  var carregarOneSignal = function () {
    var s = document.createElement('script');
    s.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
    s.defer = true;
    document.head.appendChild(s);
  };
  if (document.readyState === 'complete') setTimeout(carregarOneSignal, 2000);
  else window.addEventListener('load', function () { setTimeout(carregarOneSignal, 2000); });
})();


/* ---------- Microanimações (18/12/2026) ---------- */
(function(){
  var calmo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Aba deslizante: uma pílula desliza até a categoria sob o mouse/foco e volta para a página atual.
  var faixa = document.querySelector('.faixa-inner');
  if (faixa) {
    var pil = document.createElement('span'); pil.className = 'faixa-pilula'; pil.setAttribute('aria-hidden', 'true');
    faixa.insertBefore(pil, faixa.firstChild);
    var links = [].slice.call(faixa.querySelectorAll('a'));
    var arq = (location.pathname.split('/').pop() || 'index.html');
    var atual = links.filter(function(a){ var h = (a.getAttribute('href') || '').split('?')[0]; return h === arq || (h === '/' && (arq === '' || arq === 'index.html')); })[0] || null;
    var ir = function(a){ if (!a) { pil.classList.remove('pronta'); return; } pil.style.width = a.offsetWidth + 'px'; pil.style.transform = 'translate(' + a.offsetLeft + 'px,-50%)'; pil.classList.add('pronta'); };
    links.forEach(function(a){ a.addEventListener('mouseenter', function(){ ir(a); }); a.addEventListener('focus', function(){ ir(a); }); });
    faixa.addEventListener('mouseleave', function(){ ir(atual); });
    faixa.addEventListener('focusout', function(){ ir(atual); });
    ir(atual);
    window.addEventListener('resize', function(){ ir(atual); });
  }

  // Busca que abre (só no celular): a lupa desliza e vira o campo.
  var busca = document.querySelector('.busca');
  if (busca && window.matchMedia('(max-width: 720px)').matches) {
    var campo = busca.querySelector('input'), botao = busca.querySelector('button');
    busca.classList.add('busca-fechada');
    botao.addEventListener('click', function(e){ if (busca.classList.contains('busca-fechada')) { e.preventDefault(); busca.classList.remove('busca-fechada'); campo.focus(); } });
    campo.addEventListener('blur', function(){ if (!campo.value) busca.classList.add('busca-fechada'); });
  }

  // Ímã com peso nos ícones de redes sociais: o ícone vai até o mouse quando ele chega perto e inclina com a velocidade.
  if (!calmo && window.matchMedia('(hover: hover)').matches) {
    [].slice.call(document.querySelectorAll('.social a')).forEach(function(el){
      var ux = null, inc = 0;
      var solta = function(){ el.style.transition = 'translate .45s cubic-bezier(.34,1.56,.64,1), rotate .45s cubic-bezier(.34,1.56,.64,1)'; el.style.translate = '0 0'; el.style.rotate = '0deg'; inc = 0; };
      window.addEventListener('pointermove', function(e){
        var r = el.getBoundingClientRect(), p = (el.style.translate || '0 0').split(' ').map(function(v){ return parseFloat(v) || 0; });
        var dx = e.clientX - (r.left + r.width / 2 - p[0]), dy = e.clientY - (r.top + r.height / 2 - p[1]);
        var v = ux === null ? 0 : e.clientX - ux; ux = e.clientX;
        if (Math.hypot(dx, dy) > 60 + r.width / 2) { if (p[0] || p[1] || inc) solta(); return; }
        inc = Math.max(-14, Math.min(14, inc * 0.6 + v * 0.9));
        el.style.transition = 'translate .12s ease-out, rotate .12s ease-out';
        el.style.translate = (dx * 0.3) + 'px ' + (dy * 0.3) + 'px'; el.style.rotate = inc + 'deg';
      }, { passive: true });
    });
  }

  // Carregar e revelar: o brilho passa na miniatura até a imagem chegar, e os cartões de baixo entram suavemente.
  [].slice.call(document.querySelectorAll('.card-thumb')).forEach(function(t){
    var img = t.querySelector('img');
    if (img && !img.complete) {
      t.classList.add('carregando-img');
      var fim = function(){ t.classList.remove('carregando-img'); };
      img.addEventListener('load', fim); img.addEventListener('error', fim);
    }
  });
  if (!calmo && 'IntersectionObserver' in window) {
    var alvo = [].slice.call(document.querySelectorAll('.card, .mini-card, .guias-grid > *, .cal-home-card')).filter(function(c){ return c.getBoundingClientRect().top > window.innerHeight; });
    var obs = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('revelado'); obs.unobserve(e.target); } }); }, { rootMargin: '0px 0px -40px 0px' });
    alvo.forEach(function(c){ c.classList.add('revelar'); obs.observe(c); });
  }
})();

/* Logos oficiais dos programas ao lado da categoria (notícias e cartões) */
(function () {
  var L = {
    "bolsa família": ["bolsa-familia", 347, 200, "Programa Bolsa Família"],
    "inss": ["inss", 480, 148, "INSS"],
    "bpc/loas": ["bpc", 480, 116, "BPC"],
    "gás do povo": ["gas-do-povo", 215, 200, "Gás do Povo"],
    "pé-de-meia": ["pe-de-meia", 480, 169, "Pé-de-Meia"],
    "cadúnico": ["cadunico", 480, 196, "Cadastro Único"]
  };
  var chips = document.querySelectorAll('.chip');
  for (var i = 0; i < chips.length; i++) {
    var ch = chips[i], pai = ch.parentNode;
    if (!pai || ch.closest('.prog-topo')) continue;
    var p = L[ch.textContent.replace(/^guia\s*[·.\-]\s*/i, '').trim().toLowerCase()];
    if (!p) continue;
    var img = document.createElement('img');
    img.src = '/img/logos/' + p[0] + '.png';
    img.alt = 'Logo ' + p[3];
    img.width = p[1]; img.height = p[2];
    img.decoding = 'async'; img.loading = 'lazy';
    if (ch.closest('.artigo') && !ch.closest('.card') && pai.tagName === 'DIV') {
      pai.classList.add('prog-topo'); img.className = 'prog-logo';
    } else if (ch.closest('.card-corpo')) {
      img.className = 'chip-logo';
    } else { continue; }
    pai.insertBefore(img, ch);
  }
})();

/* ===== Documentos gratuitos na busca do portal (noticias.html?q=) ===== */
(function(){
  if (!/noticias\.html/.test(location.pathname)) return;
  var q = (new URLSearchParams(location.search).get('q') || '').trim();
  if (!q) return;
  buscarComTempo('/documentos/indice.json').then(function(r){ return r.ok ? r.json() : []; }).then(function(lista){
    var norm = function(s){ return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
    var termos = norm(q).split(/\s+/).filter(Boolean);
    var achados = lista.filter(function(d){
      var txt = norm(d.nome + ' ' + d.resumo + ' ' + d.finalidade);
      return termos.every(function(x){ return txt.indexOf(x) > -1; });
    });
    if (!achados.length) return;
    var caixa = document.createElement('section');
    caixa.setAttribute('aria-label', 'Documentos gratuitos relacionados à busca');
    caixa.style.cssText = 'max-width:1200px;margin:24px auto 8px;padding:0 20px';
    var h = document.createElement('h2');
    h.style.cssText = 'font-size:1.2rem;font-weight:800;margin-bottom:10px';
    h.textContent = 'Documentos gratuitos para "' + q + '"';
    caixa.appendChild(h);
    var ul = document.createElement('ul');
    ul.style.cssText = 'list-style:none;padding:0;display:grid;gap:8px';
    achados.slice(0, 6).forEach(function(d){
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = d.url; a.textContent = d.nome;
      a.style.cssText = 'color:#2c89e7;font-weight:700';
      var s = document.createElement('span');
      s.textContent = ' · ' + d.categoriaNome;
      s.style.color = '#64748b';
      li.appendChild(a); li.appendChild(s); ul.appendChild(li);
    });
    caixa.appendChild(ul);
    var main = document.querySelector('main');
    if (main) main.insertBefore(caixa, main.firstChild); else document.body.appendChild(caixa);
  }).catch(function(){});
})();
