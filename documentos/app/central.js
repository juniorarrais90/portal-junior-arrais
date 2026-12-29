/* ==========================================================
   Central de Documentos — motor do gerador
   Lê o modelo (window.PJA_MODELOS), monta o formulário, mostra a
   pré-visualização em A4 e gera PDF, Word, impressão e cópia.
   Nada do que a pessoa digita é enviado, guardado ou registrado.
   Eventos de analytics levam só o nome do modelo, nunca os dados.
   ========================================================== */
(function () {
  'use strict';

  var F = window.PJAFormatos;
  var MODELOS = window.PJA_MODELOS || [];
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho',
    'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var VAZIO = '__________';

  // Campos comuns a todo documento. Um modelo pode desligar o CPF com cpf:false.
  var CAMPO_NOME = { id: 'nome', label: 'Seu nome completo', tipo: 'texto', obrigatorio: true,
    ajuda: 'Como está escrito no seu documento de identidade.', max: 120 };
  var CAMPO_CPF = { id: 'cpf', label: 'Seu CPF', tipo: 'cpf', obrigatorio: true,
    ajuda: 'Somente números. Os pontos e o traço aparecem sozinhos.' };
  var CAMPO_CIDADE = { id: 'cidade', label: 'Cidade e estado', tipo: 'texto', obrigatorio: true,
    ajuda: 'Exemplo: Belo Horizonte/MG.', max: 80 };
  var CAMPO_DATA = { id: 'data', label: 'Data do documento', tipo: 'data', obrigatorio: true,
    padrao: 'hoje', ajuda: 'Já vem com a data de hoje. Você pode trocar.' };

  // ---------- utilidades ----------
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function digitos(s) { return String(s || '').replace(/\D/g, ''); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function hojeBr() {
    var d = new Date();
    return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear();
  }

  function dataValida(s) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || '');
    if (!m) return null;
    var dia = +m[1], mes = +m[2], ano = +m[3];
    if (mes < 1 || mes > 12 || ano < 1900 || ano > 2100) return null;
    var ultimo = new Date(ano, mes, 0).getDate();
    if (dia < 1 || dia > ultimo) return null;
    return { dia: dia, mes: mes, ano: ano };
  }

  function dataExtenso(s) {
    var d = dataValida(s);
    if (!d) return VAZIO;
    return d.dia + ' de ' + MESES[d.mes - 1] + ' de ' + d.ano;
  }

  function cpfValido(c) {
    c = digitos(c);
    if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;
    for (var t = 9; t < 11; t++) {
      var soma = 0;
      for (var i = 0; i < t; i++) soma += +c.charAt(i) * (t + 1 - i);
      var dv = ((soma * 10) % 11) % 10;
      if (dv !== +c.charAt(t)) return false;
    }
    return true;
  }

  // ---------- máscaras ----------
  function mascara(tipo, valor) {
    var d = digitos(valor);
    if (tipo === 'cpf') {
      d = d.slice(0, 11);
      if (d.length > 9) return d.slice(0, 3) + '.' + d.slice(3, 6) + '.' + d.slice(6, 9) + '-' + d.slice(9);
      if (d.length > 6) return d.slice(0, 3) + '.' + d.slice(3, 6) + '.' + d.slice(6);
      if (d.length > 3) return d.slice(0, 3) + '.' + d.slice(3);
      return d;
    }
    if (tipo === 'cep') {
      d = d.slice(0, 8);
      return d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
    }
    if (tipo === 'data') {
      d = d.slice(0, 8);
      if (d.length > 4) return d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4);
      if (d.length > 2) return d.slice(0, 2) + '/' + d.slice(2);
      return d;
    }
    if (tipo === 'moeda') {
      if (!d) return '';
      var n = parseInt(d, 10);
      var inteiro = String(Math.floor(n / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      return 'R$ ' + inteiro + ',' + pad2(n % 100);
    }
    if (tipo === 'numero') return d.slice(0, 6);
    return valor;
  }

  // ---------- validação ----------
  // Devolve a mensagem de erro do campo, ou '' se estiver certo.
  function validarCampo(c, valor) {
    var v = String(valor || '').trim();
    if (!v) return c.obrigatorio ? 'Preencha este campo.' : '';
    if (c.tipo === 'cpf') {
      if (digitos(v).length !== 11) return 'O CPF tem 11 números.';
      if (!cpfValido(v)) return 'CPF inválido. Confira os números.';
    }
    if (c.tipo === 'cep' && digitos(v).length !== 8) return 'O CEP tem 8 números.';
    if (c.tipo === 'data' && !dataValida(v)) return 'Data inválida. Use o formato dia/mês/ano, como 22/12/2026.';
    if (c.tipo === 'moeda' && !digitos(v)) return 'Informe um valor em reais.';
    if (c.tipo === 'numero' && !digitos(v)) return 'Use somente números.';
    if (c.max && v.length > c.max) return 'Use no máximo ' + c.max + ' caracteres.';
    return '';
  }

  // ---------- montagem do documento ----------
  function helpers(v) {
    function val(id) { return String(v[id] || '').trim(); }
    return {
      v: val,
      // valor do campo, ou um traço de preenchimento
      c: function (id) { return val(id) || VAZIO; },
      // texto só quando o campo opcional foi preenchido
      opc: function (id, fn) { var x = val(id); return x ? fn(x) : ''; },
      ext: function (id) { return dataExtenso(val(id)); },
      moeda: function (id) { return val(id) || 'R$ ______'; },
      localData: function () {
        var cid = val('cidade') || VAZIO;
        return cid + ', ' + dataExtenso(val('data')) + '.';
      }
    };
  }

  function montarBlocos(m, v) {
    var h = helpers(v);
    var corpo = m.texto(v, h) || [];
    var blocos = [{ t: 'titulo', x: m.titulo }];
    corpo.forEach(function (b) {
      if (typeof b === 'string') blocos.push({ t: 'p', x: b });
      else blocos.push(b);
    });
    blocos.push({ t: 'p', x: h.localData() });
    var assinantes = m.assinantes || [{ rotulo: 'Assinatura do declarante', nome: 'nome', doc: 'cpf' }];
    assinantes.forEach(function (a) {
      blocos.push({
        t: 'assin',
        rotulo: assinantes.length > 1 ? a.rotulo : '',
        nome: a.nome ? h.c(a.nome) : '',
        doc: a.doc ? h.c(a.doc) : ''
      });
    });
    return blocos;
  }

  function folhaHtml(blocos) {
    return blocos.map(function (b) {
      if (b.t === 'titulo') return '<h2 class="fo-titulo">' + esc(b.x) + '</h2>';
      if (b.t === 'sub') return '<h3 class="fo-sub">' + esc(b.x) + '</h3>';
      if (b.t === 'rod') return '<p class="fo-rod">' + esc(b.x) + '</p>';
      if (b.t === 'assin') {
        return '<div class="fo-assin"><div class="fo-linha"></div>' +
          (b.rotulo ? '<p><strong>' + esc(b.rotulo) + '</strong></p>' : '') +
          (b.nome ? '<p>' + esc(b.nome) + '</p>' : '') +
          (b.doc ? '<p>' + esc(b.doc) + '</p>' : '') + '</div>';
      }
      return '<p class="fo-p">' + esc(b.x).replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }

  function evento(nome, slug) {
    try { if (typeof window.gtag === 'function') window.gtag('event', nome, { doc_slug: slug }); } catch (e) {}
  }

  function copiarTexto(texto, botao) {
    var deu = false;
    try {
      var ta = document.createElement('textarea');
      ta.value = texto;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';
      document.body.appendChild(ta);
      ta.focus(); ta.select(); ta.setSelectionRange(0, ta.value.length);
      deu = document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) { deu = false; }
    var original = botao.getAttribute('data-rotulo') || botao.textContent;
    botao.setAttribute('data-rotulo', original);
    botao.textContent = deu ? 'Texto copiado!' : 'Não consegui copiar';
    setTimeout(function () { botao.textContent = original; }, 2200);
  }

  // ---------- formulário ----------
  function camposDoModelo(m) {
    var lista = (m.campos || []).slice();
    lista.push(CAMPO_NOME);
    if (m.cpf !== false) lista.push(m.cpfObrigatorio === false ? Object.assign({}, CAMPO_CPF, { obrigatorio: false, label: 'Seu CPF (opcional)' }) : CAMPO_CPF);
    lista.push(CAMPO_CIDADE);
    lista.push(CAMPO_DATA);
    return lista;
  }

  function criarCampo(c) {
    var wrap = document.createElement('div');
    wrap.className = 'campo' + (c.tipo === 'textarea' ? ' campo-largo' : '');
    var rotulo = document.createElement('label');
    rotulo.htmlFor = 'f-' + c.id;
    rotulo.innerHTML = esc(c.label) + (c.obrigatorio ? '' : ' <span class="opc">(opcional)</span>');
    wrap.appendChild(rotulo);

    var input;
    if (c.tipo === 'select') {
      input = document.createElement('select');
      var vazio = document.createElement('option');
      vazio.value = ''; vazio.textContent = 'Escolha uma opção';
      input.appendChild(vazio);
      c.opcoes.forEach(function (o) {
        var op = document.createElement('option');
        op.value = o; op.textContent = o;
        input.appendChild(op);
      });
    } else if (c.tipo === 'textarea') {
      input = document.createElement('textarea');
      input.rows = 4;
    } else {
      input = document.createElement('input');
      input.type = 'text';
      input.autocomplete = 'off';
      if (c.tipo === 'cpf' || c.tipo === 'cep' || c.tipo === 'data' || c.tipo === 'numero') input.inputMode = 'numeric';
      if (c.tipo === 'moeda') input.inputMode = 'numeric';
      if (c.tipo === 'data') input.placeholder = 'dd/mm/aaaa';
      if (c.tipo === 'cpf') input.placeholder = '000.000.000-00';
      if (c.tipo === 'cep') input.placeholder = '00000-000';
      if (c.tipo === 'moeda') input.placeholder = 'R$ 0,00';
      if (c.placeholder) input.placeholder = c.placeholder;
      if (c.max) input.maxLength = c.max + 10;
    }
    input.id = 'f-' + c.id;
    input.name = c.id;
    input.setAttribute('data-tipo', c.tipo || 'texto');
    if (c.obrigatorio) input.required = true;
    if (c.padrao === 'hoje') input.value = hojeBr();
    wrap.appendChild(input);

    if (c.ajuda) {
      var ajuda = document.createElement('small');
      ajuda.className = 'ajuda';
      ajuda.textContent = c.ajuda;
      wrap.appendChild(ajuda);
    }
    var erro = document.createElement('span');
    erro.className = 'erro';
    erro.id = 'e-' + c.id;
    erro.setAttribute('aria-live', 'polite');
    wrap.appendChild(erro);
    return wrap;
  }

  // ---------- gerador ----------
  function iniciarGerador(raiz) {
    var m = null;
    MODELOS.forEach(function (x) { if (x.slug === raiz.getAttribute('data-modelo')) m = x; });
    if (!m) return;

    var campos = camposDoModelo(m);
    var mapa = {};
    campos.forEach(function (c) { mapa[c.id] = c; });

    var form = raiz.querySelector('form');
    var grupo = raiz.querySelector('#gf-campos');
    var folha = raiz.querySelector('#gf-folha');
    var resumoErros = raiz.querySelector('#gf-erros');

    campos.forEach(function (c) { grupo.appendChild(criarCampo(c)); });

    function valores() {
      var v = {};
      campos.forEach(function (c) {
        var el = document.getElementById('f-' + c.id);
        v[c.id] = el ? el.value.trim() : '';
      });
      return v;
    }
    function valoresBrancos() {
      var v = {};
      campos.forEach(function (c) { v[c.id] = ''; });
      return v;
    }

    function atualizar() {
      var blocos = montarBlocos(m, valores());
      folha.innerHTML = folhaHtml(blocos);
    }

    function validarTudo() {
      var erros = [];
      campos.forEach(function (c) {
        var el = document.getElementById('f-' + c.id);
        var msg = validarCampo(c, el.value);
        var span = document.getElementById('e-' + c.id);
        span.textContent = msg;
        el.classList.toggle('invalido', !!msg);
        if (msg) erros.push({ id: c.id, label: c.label, msg: msg });
      });
      if (erros.length) {
        resumoErros.hidden = false;
        resumoErros.innerHTML = '<strong>Antes de baixar, confira:</strong><ul>' +
          erros.map(function (e) { return '<li><a href="#f-' + e.id + '">' + esc(e.label) + '</a>: ' + esc(e.msg) + '</li>'; }).join('') +
          '</ul>';
        var primeiro = document.getElementById('f-' + erros[0].id);
        if (primeiro) primeiro.focus();
        return false;
      }
      resumoErros.hidden = true;
      resumoErros.innerHTML = '';
      return true;
    }

    // máscaras e atualização ao vivo
    campos.forEach(function (c) {
      var el = document.getElementById('f-' + c.id);
      var tipo = c.tipo;
      el.addEventListener('input', function () {
        if (['cpf', 'cep', 'data', 'moeda', 'numero'].indexOf(tipo) > -1) {
          el.value = mascara(tipo, el.value);
        }
        var span = document.getElementById('e-' + c.id);
        if (span.textContent) span.textContent = validarCampo(c, el.value);
        atualizar();
      });
      el.addEventListener('change', atualizar);
      el.addEventListener('blur', function () {
        var msg = validarCampo(c, el.value);
        document.getElementById('e-' + c.id).textContent = msg;
        el.classList.toggle('invalido', !!msg);
      });
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); });

    // ----- ações -----
    var slug = m.slug;
    var nomeBase = slug;
    function botao(acao) { return raiz.querySelector('[data-acao="' + acao + '"]'); }

    botao('pdf').addEventListener('click', function () {
      if (!validarTudo()) return;
      F.baixar(F.pdf(montarBlocos(m, valores()), m.titulo), nomeBase + '.pdf');
      evento('doc_download_pdf', slug);
    });
    botao('docx').addEventListener('click', function () {
      if (!validarTudo()) return;
      F.baixar(F.docx(montarBlocos(m, valores())), nomeBase + '.docx');
      evento('doc_download_docx', slug);
    });
    botao('imprimir').addEventListener('click', function () {
      if (!validarTudo()) return;
      atualizar();
      evento('doc_impressao', slug);
      window.print();
    });
    botao('copiar').addEventListener('click', function () {
      copiarTexto(F.textoPlano(montarBlocos(m, valores())), botao('copiar'));
      evento('doc_copia', slug);
    });
    botao('branco-pdf').addEventListener('click', function () {
      F.baixar(F.pdf(montarBlocos(m, valoresBrancos()), m.titulo), nomeBase + '-em-branco.pdf');
      evento('doc_download_pdf_branco', slug);
    });
    botao('branco-docx').addEventListener('click', function () {
      F.baixar(F.docx(montarBlocos(m, valoresBrancos())), nomeBase + '-em-branco.docx');
      evento('doc_download_docx_branco', slug);
    });
    botao('limpar').addEventListener('click', function () {
      if (!window.confirm('Apagar tudo o que você digitou neste formulário?')) return;
      form.reset();
      campos.forEach(function (c) {
        var el = document.getElementById('f-' + c.id);
        el.value = c.padrao === 'hoje' ? hojeBr() : '';
        el.classList.remove('invalido');
        document.getElementById('e-' + c.id).textContent = '';
      });
      resumoErros.hidden = true;
      atualizar();
    });

    // alternância entre formulário e pré-visualização (celular)
    raiz.querySelectorAll('[data-ver]').forEach(function (b) {
      b.addEventListener('click', function () {
        raiz.setAttribute('data-view', b.getAttribute('data-ver'));
        raiz.querySelectorAll('[data-ver]').forEach(function (x) {
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        if (b.getAttribute('data-ver') === 'ver') atualizar();
        window.scrollTo({ top: raiz.getBoundingClientRect().top + window.pageYOffset - 70, behavior: 'smooth' });
      });
    });

    atualizar();
    evento('doc_view', slug);
  }

  // ---------- busca na central ----------
  function semAcento(s) {
    return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function iniciarBusca(campo) {
    var cards = [].slice.call(document.querySelectorAll('.doc-card'));
    var secoes = [].slice.call(document.querySelectorAll('.doc-secao'));
    var vazio = document.getElementById('docs-vazio');
    var contador = document.getElementById('docs-contador');
    var limpar = document.getElementById('docs-limpar');
    var limparVazio = document.getElementById('docs-limpar-vazio');
    var destaques = document.getElementById('mais-procurados');
    var botoesFiltro = [].slice.call(document.querySelectorAll('[data-filtro]'));
    var filtro = 'todos';

    function aplicar() {
      var termos = semAcento(campo.value).split(/\s+/).filter(Boolean);
      var achou = 0;
      cards.forEach(function (c) {
        var texto = semAcento(c.getAttribute('data-busca') || '');
        var okBusca = termos.every(function (t) { return texto.indexOf(t) > -1; });
        var okFiltro = filtro === 'todos' || c.getAttribute('data-categoria') === filtro;
        var ok = okBusca && okFiltro;
        c.hidden = !ok;
        if (ok) achou++;
      });
      secoes.forEach(function (s) {
        var visiveis = s.querySelectorAll('.doc-card:not([hidden])').length;
        s.hidden = visiveis === 0;
      });
      if (vazio) vazio.hidden = achou > 0;
      var filtrando = termos.length > 0 || filtro !== 'todos';
      if (destaques) destaques.hidden = filtrando;
      if (limpar) limpar.hidden = termos.length === 0;
      if (contador) {
        contador.textContent = achou === 0
          ? 'Nenhum documento encontrado'
          : achou === 1
            ? 'Mostrando 1 documento'
            : 'Mostrando ' + achou + ' documentos';
      }
    }

    function limparTudo() {
      campo.value = '';
      filtro = 'todos';
      botoesFiltro.forEach(function (b) {
        var ativo = b.getAttribute('data-filtro') === 'todos';
        b.classList.toggle('ativo', ativo);
        b.setAttribute('aria-pressed', ativo ? 'true' : 'false');
      });
      aplicar();
      campo.focus();
    }

    campo.addEventListener('input', aplicar);
    if (limpar) limpar.addEventListener('click', limparTudo);
    if (limparVazio) limparVazio.addEventListener('click', limparTudo);

    [].slice.call(document.querySelectorAll('[data-exemplo]')).forEach(function (b) {
      b.addEventListener('click', function () {
        campo.value = b.getAttribute('data-exemplo') || '';
        aplicar();
        var alvo = document.querySelector('.doc-secao:not([hidden])');
        if (alvo) alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    botoesFiltro.forEach(function (b) {
      b.addEventListener('click', function () {
        filtro = b.getAttribute('data-filtro') || 'todos';
        botoesFiltro.forEach(function (outro) {
          var ativo = outro === b;
          outro.classList.toggle('ativo', ativo);
          outro.setAttribute('aria-pressed', ativo ? 'true' : 'false');
        });
        aplicar();
        if (filtro !== 'todos') {
          var secao = document.getElementById(filtro);
          if (secao && !secao.hidden) secao.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    var flutuante = document.getElementById('btn-buscar-doc');
    if (flutuante) {
      flutuante.hidden = false;
      var aoRolar = function () {
        flutuante.classList.toggle('visivel', window.pageYOffset > 700);
      };
      window.addEventListener('scroll', aoRolar, { passive: true });
      aoRolar();
      flutuante.addEventListener('click', function () {
        campo.scrollIntoView({ behavior: 'smooth', block: 'center' });
        window.setTimeout(function () { campo.focus({ preventScroll: true }); }, 450);
      });
    }

    aplicar();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var raiz = document.getElementById('gerador');
    if (raiz) iniciarGerador(raiz);
    var busca = document.getElementById('docs-busca');
    if (busca) iniciarBusca(busca);
  });

  // exposto para a página de busca do portal (noticias.html)
  window.PJADocumentos = { semAcento: semAcento, dataValida: dataValida, cpfValido: cpfValido, mascara: mascara };
})();
