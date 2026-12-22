/* ==========================================================
   Central de Documentos — geradores de arquivo (PDF e Word)
   Tudo roda no navegador da pessoa. Nenhum dado sai do aparelho.
   Sem bibliotecas externas.

   Blocos aceitos (array):
     {t:'titulo', x:'TEXTO'}          título centralizado
     {t:'sub', x:'TEXTO'}             subtítulo em negrito
     {t:'p', x:'TEXTO'}               parágrafo (quebras de linha com \n)
     {t:'assin', rotulo, nome, doc}   bloco de assinatura (linha, nome, CPF)
     {t:'rod', x:'TEXTO'}             rodapé pequeno
   ========================================================== */
(function (global) {
  'use strict';

  var A4_W = 595.28, A4_H = 841.89;
  var MARGEM = 72, MARGEM_BAIXO = 66;
  var TEXTO_W = A4_W - MARGEM * 2;

  // Tabela de caracteres extras do Windows-1252 (o PDF usa essa codificação).
  var CP1252 = {
    0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86,
    0x2021: 0x87, 0x02C6: 0x88, 0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C,
    0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95,
    0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B,
    0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F
  };

  function codigoCp(c) {
    if (c < 256) return c;
    if (CP1252[c] !== undefined) return CP1252[c];
    return 63; // '?' para o que não existe no Windows-1252
  }

  // Texto em ASCII puro, pronto para o conteúdo do PDF (acentos viram octais).
  function escPdf(s) {
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = codigoCp(s.charCodeAt(i));
      if (c === 0x5C) out += '\\\\';
      else if (c === 0x28) out += '\\(';
      else if (c === 0x29) out += '\\)';
      else if (c < 32 || c > 126) {
        var o = c.toString(8);
        while (o.length < 3) o = '0' + o;
        out += '\\' + o;
      } else out += String.fromCharCode(c);
    }
    return out;
  }

  // Largura real do texto. Arial tem as mesmas medidas da Helvetica, usada no PDF.
  var medidor = null;
  function largura(texto, tam, negrito) {
    try {
      if (!medidor) medidor = document.createElement('canvas').getContext('2d');
      medidor.font = (negrito ? 'bold ' : '') + '100px Arial, Helvetica, sans-serif';
      return medidor.measureText(texto).width / 100 * tam;
    } catch (e) {
      return texto.length * tam * 0.5;
    }
  }

  // Quebra um parágrafo em linhas que cabem na largura.
  function quebrar(texto, tam, negrito, maxW) {
    var linhas = [];
    texto.split('\n').forEach(function (paragrafo) {
      var palavras = paragrafo.split(/\s+/);
      var atual = '';
      palavras.forEach(function (p) {
        // palavra maior que a linha: quebra por caractere
        while (largura(p, tam, negrito) > maxW && p.length > 1) {
          var cut = p.length;
          while (cut > 1 && largura(p.slice(0, cut), tam, negrito) > maxW) cut--;
          if (atual) { linhas.push(atual); atual = ''; }
          linhas.push(p.slice(0, cut));
          p = p.slice(cut);
        }
        var teste = atual ? atual + ' ' + p : p;
        if (largura(teste, tam, negrito) > maxW && atual) {
          linhas.push(atual);
          atual = p;
        } else {
          atual = teste;
        }
      });
      linhas.push(atual);
    });
    return linhas;
  }

  // Organiza os blocos em páginas com coordenadas absolutas.
  function paginar(blocos) {
    var paginas = [], pag = null, y = 0;

    function nova() {
      pag = [];
      paginas.push(pag);
      y = A4_H - MARGEM;
    }
    function falta(h) { return y - h < MARGEM_BAIXO; }
    function txt(s, x, tam, negrito) {
      pag.push({ k: 'txt', s: s, x: x, y: y, tam: tam, negrito: negrito });
    }

    nova();
    blocos.forEach(function (b) {
      if (b.t === 'assin') {
        var linhasAssin = [b.rotulo || 'Assinatura do declarante'];
        if (b.nome) linhasAssin.push('Nome: ' + b.nome);
        if (b.doc) linhasAssin.push('CPF: ' + b.doc);
        var altura = 60 + linhasAssin.length * 15 + 10;
        if (falta(altura)) nova();
        y -= 46;
        pag.push({ k: 'linha', x1: MARGEM + 40, x2: A4_W - MARGEM - 40, y: y });
        y -= 14;
        linhasAssin.forEach(function (l, i) {
          var w = largura(l, 11, false);
          txt(l, (A4_W - w) / 2, 11, i === 0);
          y -= 15;
        });
        y -= 14;
        return;
      }

      var tam = 11, negrito = false, centro = false, depois = 9;
      if (b.t === 'titulo') { tam = 15; negrito = true; centro = true; depois = 18; }
      if (b.t === 'sub') { tam = 12; negrito = true; depois = 6; }
      if (b.t === 'rod') { tam = 8.5; depois = 0; }

      var lh = tam * 1.45;
      var linhas = quebrar(String(b.x || ''), tam, negrito, TEXTO_W);
      linhas.forEach(function (l) {
        if (falta(lh)) nova();
        var x = MARGEM;
        if (centro) x = (A4_W - largura(l, tam, negrito)) / 2;
        txt(l, x, tam, negrito);
        y -= lh;
      });
      y -= depois;
    });

    // numeração de páginas
    var total = paginas.length;
    paginas.forEach(function (p, i) {
      var rot = 'Página ' + (i + 1) + ' de ' + total;
      var w = largura(rot, 8, false);
      p.push({ k: 'txt', s: rot, x: (A4_W - w) / 2, y: 36, tam: 8, negrito: false });
    });
    return paginas;
  }

  function conteudoPagina(itens) {
    var s = '';
    itens.forEach(function (it) {
      if (it.k === 'txt') {
        s += 'BT /' + (it.negrito ? 'F2' : 'F1') + ' ' + it.tam + ' Tf ' +
          it.x.toFixed(2) + ' ' + it.y.toFixed(2) + ' Td (' + escPdf(it.s) + ') Tj ET\n';
      } else if (it.k === 'linha') {
        s += '0.6 w ' + it.x1.toFixed(2) + ' ' + it.y.toFixed(2) + ' m ' +
          it.x2.toFixed(2) + ' ' + it.y.toFixed(2) + ' l S\n';
      }
    });
    return s;
  }

  function bytes(str) {
    var a = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) a[i] = str.charCodeAt(i) & 0xFF;
    return a;
  }

  function pdf(blocos, titulo) {
    var paginas = paginar(blocos);
    var n = paginas.length;
    var objs = [];
    objs[0] = '<< /Type /Catalog /Pages 2 0 R >>';
    var kids = [];
    for (var i = 0; i < n; i++) kids.push((5 + 2 * i) + ' 0 R');
    objs[1] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>';
    objs[2] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
    objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
    for (i = 0; i < n; i++) {
      var pageId = 5 + 2 * i, contId = 6 + 2 * i;
      objs[pageId - 1] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + A4_W + ' ' + A4_H + '] ' +
        '/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + contId + ' 0 R >>';
      var stream = conteudoPagina(paginas[i]);
      objs[contId - 1] = '<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream';
    }
    var infoId = 5 + 2 * n;
    objs[infoId - 1] = '<< /Title (' + escPdf(titulo || 'Documento') + ') /Producer (Portal Junior Arrais) >>';

    var out = '%PDF-1.4\n';
    var offsets = [];
    for (var k = 0; k < objs.length; k++) {
      offsets.push(out.length);
      out += (k + 1) + ' 0 obj\n' + objs[k] + '\nendobj\n';
    }
    var xref = out.length;
    out += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n';
    offsets.forEach(function (o) {
      var t = String(o);
      while (t.length < 10) t = '0' + t;
      out += t + ' 00000 n \n';
    });
    out += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R /Info ' + infoId + ' 0 R >>\n' +
      'startxref\n' + xref + '\n%%EOF\n';
    return new Blob([bytes(out)], { type: 'application/pdf' });
  }

  // ---------- Word (.docx) ----------
  function xmlEsc(s) {
    return String(s)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  }

  function runs(texto, rpr) {
    return String(texto).split('\n').map(function (parte, i) {
      return (i > 0 ? '<w:r>' + rpr + '<w:br/></w:r>' : '') +
        '<w:r>' + rpr + '<w:t xml:space="preserve">' + xmlEsc(parte) + '</w:t></w:r>';
    }).join('');
  }

  function paragrafo(texto, opt) {
    var ppr = '<w:pPr>' + (opt.jc ? '<w:jc w:val="' + opt.jc + '"/>' : '') +
      '<w:spacing w:before="' + (opt.antes || 0) + '" w:after="' + (opt.depois || 0) + '" w:line="' + (opt.linha || 336) + '" w:lineRule="auto"/></w:pPr>';
    var rpr = '<w:rPr>' + (opt.negrito ? '<w:b/>' : '') + (opt.cor ? '<w:color w:val="' + opt.cor + '"/>' : '') +
      '<w:sz w:val="' + (opt.sz || 22) + '"/><w:szCs w:val="' + (opt.sz || 22) + '"/></w:rPr>';
    return '<w:p>' + ppr + runs(texto, rpr) + '</w:p>';
  }

  function documentoXml(blocos) {
    var corpo = '';
    blocos.forEach(function (b) {
      if (b.t === 'titulo') corpo += paragrafo(b.x, { jc: 'center', negrito: true, sz: 30, depois: 280, linha: 276 });
      else if (b.t === 'sub') corpo += paragrafo(b.x, { negrito: true, sz: 24, antes: 120, depois: 120, linha: 276 });
      else if (b.t === 'rod') corpo += paragrafo(b.x, { sz: 16, cor: '666666', antes: 360, linha: 260 });
      else if (b.t === 'assin') {
        corpo += paragrafo('', { antes: 720, linha: 276 });
        corpo += paragrafo('________________________________________________', { linha: 276 });
        corpo += paragrafo(b.rotulo || 'Assinatura do declarante', { negrito: true, linha: 276 });
        if (b.nome) corpo += paragrafo('Nome: ' + b.nome, { linha: 276 });
        if (b.doc) corpo += paragrafo('CPF: ' + b.doc, { linha: 276, depois: 240 });
      } else {
        corpo += paragrafo(b.x, { jc: 'both', depois: 160, linha: 336 });
      }
    });
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>' +
      corpo +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>' +
      '<w:pgMar w:top="1418" w:right="1418" w:bottom="1418" w:left="1418" w:header="708" w:footer="708" w:gutter="0"/>' +
      '</w:sectPr></w:body></w:document>';
  }

  var XML_CAB = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  var NS_W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  var ARQUIVOS_FIXOS = {
    '[Content_Types].xml': XML_CAB +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
      '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
      '</Types>',
    '_rels/.rels': XML_CAB +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
      '</Relationships>',
    'word/_rels/document.xml.rels': XML_CAB +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      '</Relationships>',
    'word/styles.xml': XML_CAB +
      '<w:styles xmlns:w="' + NS_W + '"><w:docDefaults><w:rPrDefault><w:rPr>' +
      '<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial" w:eastAsia="Arial"/>' +
      '<w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="pt-BR"/></w:rPr></w:rPrDefault>' +
      '<w:pPrDefault/></w:docDefaults>' +
      '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>' +
      '</w:styles>'
  };

  var TABELA_CRC = (function () {
    var t = [];
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(dados) {
    var c = 0xFFFFFFFF;
    for (var i = 0; i < dados.length; i++) c = TABELA_CRC[(c ^ dados[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  // ZIP sem compressão (método 0), como o Word aceita.
  function zip(arquivos) {
    var enc = new TextEncoder();
    var agora = new Date();
    var dosHora = (agora.getHours() << 11) | (agora.getMinutes() << 5) | Math.floor(agora.getSeconds() / 2);
    var dosData = ((agora.getFullYear() - 1980) << 9) | ((agora.getMonth() + 1) << 5) | agora.getDate();
    var partes = [], centrais = [], offset = 0;

    arquivos.forEach(function (a) {
      var nome = enc.encode(a.nome), dados = enc.encode(a.dados), crc = crc32(dados);
      var cab = new DataView(new ArrayBuffer(30));
      cab.setUint32(0, 0x04034b50, true);
      cab.setUint16(4, 20, true);
      cab.setUint16(6, 0x0800, true);
      cab.setUint16(8, 0, true);
      cab.setUint16(10, dosHora, true);
      cab.setUint16(12, dosData, true);
      cab.setUint32(14, crc, true);
      cab.setUint32(18, dados.length, true);
      cab.setUint32(22, dados.length, true);
      cab.setUint16(26, nome.length, true);
      cab.setUint16(28, 0, true);
      partes.push(new Uint8Array(cab.buffer), nome, dados);

      var cen = new DataView(new ArrayBuffer(46));
      cen.setUint32(0, 0x02014b50, true);
      cen.setUint16(4, 20, true);
      cen.setUint16(6, 20, true);
      cen.setUint16(8, 0x0800, true);
      cen.setUint16(10, 0, true);
      cen.setUint16(12, dosHora, true);
      cen.setUint16(14, dosData, true);
      cen.setUint32(16, crc, true);
      cen.setUint32(20, dados.length, true);
      cen.setUint32(24, dados.length, true);
      cen.setUint16(28, nome.length, true);
      cen.setUint16(30, 0, true);
      cen.setUint16(32, 0, true);
      cen.setUint16(34, 0, true);
      cen.setUint16(36, 0, true);
      cen.setUint32(38, 0, true);
      cen.setUint32(42, offset, true);
      centrais.push(new Uint8Array(cen.buffer), nome);

      offset += 30 + nome.length + dados.length;
    });

    var tamCentral = 0;
    centrais.forEach(function (p) { tamCentral += p.length; });
    var fim = new DataView(new ArrayBuffer(22));
    fim.setUint32(0, 0x06054b50, true);
    fim.setUint16(4, 0, true);
    fim.setUint16(6, 0, true);
    fim.setUint16(8, arquivos.length, true);
    fim.setUint16(10, arquivos.length, true);
    fim.setUint32(12, tamCentral, true);
    fim.setUint32(16, offset, true);
    fim.setUint16(20, 0, true);

    var todas = partes.concat(centrais, [new Uint8Array(fim.buffer)]);
    var total = 0;
    todas.forEach(function (p) { total += p.length; });
    var saida = new Uint8Array(total), pos = 0;
    todas.forEach(function (p) { saida.set(p, pos); pos += p.length; });
    return saida;
  }

  function docx(blocos) {
    var arquivos = [];
    Object.keys(ARQUIVOS_FIXOS).forEach(function (nome) {
      arquivos.push({ nome: nome, dados: ARQUIVOS_FIXOS[nome] });
    });
    arquivos.push({ nome: 'word/document.xml', dados: documentoXml(blocos) });
    return new Blob([zip(arquivos)], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
  }

  // ---------- Texto simples (copiar) ----------
  function textoPlano(blocos) {
    var partes = [];
    blocos.forEach(function (b) {
      if (b.t === 'assin') {
        partes.push('\n\n______________________________________________');
        partes.push((b.rotulo || 'Assinatura do declarante') +
          (b.nome ? '\nNome: ' + b.nome : '') + (b.doc ? '\nCPF: ' + b.doc : ''));
      } else if (b.t === 'rod') {
        partes.push('\n' + b.x);
      } else if (b.t === 'titulo') {
        partes.push(b.x);
      } else {
        partes.push(b.x);
      }
    });
    return partes.join('\n\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }

  function baixar(blob, nome) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = nome;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 4000);
  }

  global.PJAFormatos = {
    pdf: pdf,
    docx: docx,
    textoPlano: textoPlano,
    baixar: baixar,
    // expostos para teste
    _paginar: paginar,
    _zip: zip,
    _crc32: crc32
  };
})(window);
