/* Turismo em Silvânia — renderiza o site a partir de dados.js */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  if (!D) {
    document.body.insertAdjacentHTML("afterbegin",
      "<p style='padding:1rem;background:#fee;color:#900;font-family:sans-serif'>Erro: o arquivo dados.js não foi carregado ou tem um erro de digitação " +
      "(vírgula, aspas ou chave faltando). Desfaça a última alteração.</p>");
    return;
  }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* ---------- Ícones (SVG simples) ---------- */
  var ICONS = {
    folha:  '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-5 6-8 11-10"/>',
    igreja: '<path d="M3 21h18M5 21V10l7-6 7 6v11M10 21v-5h4v5M12 4V2M10.5 3h3"/>',
    trem:   '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l2-4M15 21l-2-4"/><circle cx="9" cy="14" r=".7"/><circle cx="15" cy="14" r=".7"/>',
    agenda: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    pin:    '<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    garfo:  '<path d="M6 3v8M9 3v8M6 7h3M7.5 11v10M17 3c-2 2-3 5-3 8h3v10"/>',
    cama:   '<path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5"/><circle cx="7" cy="11" r="1.5"/>',
    estrela:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    agua:   '<path d="M3 14c2 0 2-2 4.5-2S10 14 12 14s2-2 4.5-2S19 14 21 14M3 19c2 0 2-2 4.5-2S10 19 12 19s2-2 4.5-2S19 19 21 19M12 3c-3 3.5-4.5 5.5-4.5 7.2a4.5 4.5 0 009 0C16.5 8.5 15 6.5 12 3z"/>',
    rota:   '<path d="M4 12h16M14 6l6 6-6 6"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    video:  '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',
    casa:   '<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
    livro:  '<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>'
  };
  function svg(nome) {
    return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[nome] || ICONS.pin) + "</svg>";
  }
  var catPorId = {};
  D.categorias.forEach(function (c) { catPorId[c.id] = c; });
  function iconeDe(p) { return (catPorId[p.categoria] || {}).icone || "pin"; }
  function nomeCat(p) { return (catPorId[p.categoria] || {}).nome || ""; }

  /* ---------- Telefone, WhatsApp e mapa ---------- */
  function digitos(t) { return String(t || "").replace(/\D/g, ""); }
  function tel(t) { return "tel:+55" + digitos(t); }
  function wa(t) { return "https://wa.me/55" + digitos(t); }
  /* Instagram: aceita só o usuário (ex.: "hotelx") ou o link completo */
  function igUrl(v) { v = String(v).trim(); return /^https?:\/\//i.test(v) ? v : "https://www.instagram.com/" + v.replace(/^@/, "").replace(/\/+$/, ""); }
  /* Prioridade do mapa: link "mapa" > "lat" e "lng" > busca pelo nome/endereço */
  function mapaUrl(o, consulta) {
    if (o.mapa) return o.mapa;
    if (o.lat && o.lng) return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(o.lat + "," + o.lng);
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(consulta);
  }

  /* Se uma foto não existir, remove a <img> e o fundo de cor aparece */
  document.addEventListener("error", function (e) {
    if (e.target && e.target.tagName === "IMG" && e.target.dataset.opt) e.target.remove();
  }, true);

  /* ---------- Estado ---------- */
  var filtro = "todos", termo = "";

  /* ---------- Renderização ---------- */
  function renderBasico() {
    $("#link-portal").href = D.site.portal;
    $("#rod-portal").href = D.site.portal;
    $("#rod-end").textContent = D.site.enderecoPrefeitura;
    $("#ano").textContent = new Date().getFullYear();
    $("#resp").textContent = D.site.responsavel;
    $("#coord").textContent = D.site.coordenadas;
    $("#destaques").innerHTML = D.destaques.map(function (d) {
      return '<div class="stat"><strong>' + esc(d.valor) + "</strong><span>" + esc(d.rotulo) + "</span></div>";
    }).join("");

    /* Logomarca: só aparece se o arquivo logo.png existir */
    var logo = $("#logo"), marca = $(".brand");
    var ok = function () { marca.classList.add("has-logo"); };
    if (logo.complete && logo.naturalWidth) ok(); else logo.addEventListener("load", ok);

    /* Contato no rodapé: só mostra o que estiver preenchido */
    var c = D.site.contato || {}, li = [];
    if (c.telefone)  li.push('<li>Telefone: <a href="' + tel(c.telefone) + '">' + esc(c.telefone) + "</a></li>");
    if (c.whatsapp)  li.push('<li>WhatsApp: <a href="' + wa(c.whatsapp) + '" target="_blank" rel="noopener">' + esc(c.whatsapp) + "</a></li>");
    if (c.email)     li.push('<li><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></li>");
    if (c.instagram) li.push('<li><a href="' + esc(c.instagram) + '" target="_blank" rel="noopener">Instagram</a></li>');
    if (c.horario)   li.push("<li>" + esc(c.horario) + "</li>");
    $("#lista-contato").innerHTML = li.join("");
    $("#col-contato").hidden = li.length === 0;
  }

  /* ---------- Banner da página inicial: imagens que passam sozinhas ----------
     Lista em dados.js › site › banner. Imagens que não existirem são ignoradas.
     Respeita "reduzir movimento" do aparelho e tem botão de pausa. */
  function iniciarBanner() {
    var lista = (D.site.banner && D.site.banner.length ? D.site.banner : ["hero.jpg"]).map(function (b) {
      return typeof b === "string" ? { foto: b } : b;
    });
    var box = $("#slides"), ctrl = $("#hero-ctrl"), pontos = $("#hero-dots"), pausa = $("#hero-pause");
    if (!box || !ctrl) return;
    var seg = Number(D.site.bannerSegundos); if (!(seg >= 2)) seg = 5;
    var TEMPO = seg * 1000, prontos = [], atual = null, timer = null;
    var parado = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

    function indiceAtual() {
      for (var k = 0; k < prontos.length; k++) if (prontos[k].el === atual) return k;
      return -1;
    }
    function marcarPontos() {
      var n = indiceAtual();
      Array.prototype.forEach.call(pontos.children, function (p, k) {
        if (k === n) p.setAttribute("aria-current", "true"); else p.removeAttribute("aria-current");
      });
    }
    function mostrar(el) {
      prontos.forEach(function (s) { s.el.classList.toggle("on", s.el === el); });
      atual = el; marcarPontos();
    }
    function agendar() {
      clearTimeout(timer); timer = null;
      if (parado || prontos.length < 2) return;
      timer = setTimeout(function () {
        mostrar(prontos[(indiceAtual() + 1) % prontos.length].el);
        agendar();
      }, TEMPO);
    }
    function atualizarPausa() {
      pausa.setAttribute("aria-pressed", parado ? "true" : "false");
      pausa.setAttribute("aria-label", parado ? "Retomar a troca de imagens" : "Pausar a troca de imagens");
    }
    function refazerPontos() {
      pontos.innerHTML = "";
      prontos.forEach(function (s, k) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "hero__dot";
        b.setAttribute("aria-label", "Mostrar imagem " + (k + 1) + " de " + prontos.length);
        b.addEventListener("click", function () { mostrar(s.el); agendar(); });
        pontos.appendChild(b);
      });
      ctrl.hidden = prontos.length < 2;
      marcarPontos();
    }
    function adicionar(i, item) {
      var el = document.createElement("div");
      el.className = "hero__slide";
      el.style.backgroundImage = 'url("' + encodeURI(item.foto) + '")';
      if (item.pos) el.style.setProperty("--pos", item.pos);
      if (item.posCel) el.style.setProperty("--pos-m", item.posCel);
      prontos.push({ i: i, el: el });
      prontos.sort(function (x, y) { return x.i - y.i; });
      prontos.forEach(function (s) { box.appendChild(s.el); });
      if (!atual) mostrar(el);
      refazerPontos(); if (!timer) agendar();
    }
    function carregar(i, item) {
      var im = new Image();
      im.onload = function () { adicionar(i, item); };
      im.src = item.foto;
    }
    pausa.addEventListener("click", function () { parado = !parado; atualizarPausa(); agendar(); });
    atualizarPausa();

    /* a primeira imagem entra já; as demais depois que a página terminar de carregar */
    lista.forEach(function (item, i) {
      if (i === 0) { carregar(i, item); return; }
      var tarde = function () { setTimeout(function () { carregar(i, item); }, 500 + i * 300); };
      if (document.readyState === "complete") tarde(); else window.addEventListener("load", tarde);
    });
  }

  function renderAcesso() {
    var itens = [
      { t: "O que visitar", h: "#visitar", i: "pin" },
      { t: "Eventos e festas", h: "#eventos", i: "agenda" },
      { t: "Onde comer", h: "#comer", i: "garfo" },
      { t: "Onde ficar", h: "#ficar", i: "cama" },
      { t: "Como chegar", h: "#chegar", i: "rota" },
      { t: "Galeria de fotos", h: "#galeria", i: "camera" },
      { t: "Vídeos", h: "#videos", i: "video" },
      { t: "História de Silvânia", h: D.site.historia || D.site.portal, i: "livro", ext: true }
    ];
    $("#acesso").innerHTML = itens.map(function (x) {
      return '<a class="qa" href="' + esc(x.h) + '"' + (x.ext ? ' target="_blank" rel="noopener"' : "") + '><span class="qa__ic">' + svg(x.i) + "</span>" + esc(x.t) + "</a>";
    }).join("");
  }

  var EXPERIENCIAS = [
    { cat: "natureza",   icone: "folha",  t: "Natureza e ecoturismo", d: "Trilhas, lago e observação de aves na Floresta Nacional." },
    { cat: "patrimonio", icone: "igreja", t: "História e patrimônio", d: "Igrejas centenárias, centro colonial e a Estação Ferroviária." },
    { cat: "cultura",    icone: "estrela",t: "Cultura e tradições",   d: "Cavalhadas, folias, festas populares e muita música." }
  ];
  function renderExperiencias() {
    $("#experiencias").innerHTML = EXPERIENCIAS.map(function (x) {
      return '<button class="exp" type="button" data-cat="' + x.cat + '">' + svg(x.icone) + "<h3>" + esc(x.t) + "</h3><p>" + esc(x.d) + "</p></button>";
    }).join("");
    $("#experiencias").addEventListener("click", function (e) {
      var b = e.target.closest(".exp"); if (!b) return;
      filtro = b.dataset.cat; renderChips(); renderPontos();
      $("#visitar").scrollIntoView({ behavior: "smooth" });
    });
  }

  function renderChips() {
    var todos = [{ id: "todos", nome: "Todos" }].concat(D.categorias);
    $("#chips").innerHTML = todos.map(function (c) {
      return '<button class="chip" type="button" data-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === filtro) + '">' + esc(c.nome) + "</button>";
    }).join("");
  }

  function renderPontos() {
    var t = termo.trim().toLowerCase();
    var lista = D.pontos.filter(function (p) {
      var okCat = filtro === "todos" || p.categoria === filtro;
      var okTxt = !t || (p.nome + " " + p.resumo).toLowerCase().indexOf(t) > -1;
      return okCat && okTxt;
    });
    $("#pontos").innerHTML = lista.map(function (p) {
      return '<a class="card" href="#/ponto/' + esc(p.id) + '">' +
        '<div class="thumb"><span class="tag">' + esc(nomeCat(p)) + "</span>" + svg(iconeDe(p)) +
        (p.foto ? '<img data-opt="1" src="' + esc(p.foto) + '" alt="" loading="lazy">' : "") + "</div>" +
        '<div class="card__body"><h3>' + esc(p.nome) + "</h3><p>" + esc(p.resumo) + '</p><span class="card__more">Saiba mais →</span></div></a>';
    }).join("");
    $("#pontos-vazio").hidden = lista.length > 0;
  }

  function renderEventos() {
    $("#lista-eventos").innerHTML = D.eventos.map(function (e) {
      return '<li><span class="mes">' + esc(e.mes) + '</span><span class="nome">' + esc(e.nome) +
        (e.nota ? '<span class="obs">' + esc(e.nota) + "</span>" : "") + "</span></li>";
    }).join("");
    $("#outras-festas").innerHTML = D.outrasFestas && D.outrasFestas.length
      ? "<strong>Também fazem parte do calendário:</strong> " + D.outrasFestas.map(esc).join(" · ") + "." : "";
  }

  /* Cartão de restaurante/hotel: telefone, WhatsApp e mapa saem dos campos telefone, whatsapp, mapa, lat, lng */
  function itemHtml(x, tipo) {
    var links = [];
    if (x.telefone) links.push('<a href="' + tel(x.telefone) + '">' + esc(x.telefone) + "</a>");
    if (x.whatsapp) links.push('<a href="' + wa(x.whatsapp) + '" target="_blank" rel="noopener">WhatsApp</a>');
    if (x.instagram) links.push('<a href="' + esc(igUrl(x.instagram)) + '" target="_blank" rel="noopener">Instagram</a>');
    links.push('<a href="' + esc(mapaUrl(x, x.nome + " " + (x.endereco || "") + " Silvânia GO")) + '" target="_blank" rel="noopener">Ver no mapa</a>');
    return '<article class="card item"><h3>' + esc(x.nome) + "</h3>" +
      (tipo ? '<span class="tipo">' + esc(tipo) + "</span>" : "") +
      (x.detalhe ? '<span class="sub">' + esc(x.detalhe) + "</span>" : "") +
      '<span class="meta">' + (x.endereco ? esc(x.endereco) + "<br>" : "") +
      links.join('<span class="sep">·</span>') + "</span></article>";
  }
  function renderListas() {
    $("#lista-comer").innerHTML = D.comer.map(function (x) { return itemHtml(x, x.tipo); }).join("");
    $("#lista-ficar").innerHTML = D.ficar.map(function (x) { return itemHtml(x, ""); }).join("");
  }

  function renderChegar() {
    var c = D.chegar;
    $("#chegar-txt").textContent = c.texto;
    $("#chegar-dist").innerHTML = c.distancias.map(function (d) {
      return "<li><strong>" + esc(d.km) + "</strong>de " + esc(d.de) + "</li>";
    }).join("");
    $("#chegar-rod").textContent = "Rodovias de acesso: " + c.rodovias + ".";
    $("#chegar-mapa").href = c.mapa;
  }

  function renderGaleria() {
    var g = D.galeria || [];
    $("#lista-galeria").innerHTML = g.length ? g.map(function (f) {
      return '<figure><img src="' + esc(f.src) + '" alt="' + esc(f.legenda || "Foto de Silvânia") + '" loading="lazy">' +
        (f.legenda ? "<figcaption>" + esc(f.legenda) + "</figcaption>" : "") + "</figure>";
    }).join("") : '<div class="empty">As fotos de Silvânia serão publicadas em breve.</div>';
  }

  function renderVideos() {
    var v = D.videos || [];
    $("#lista-videos").innerHTML = v.length ? v.map(function (x) {
      return "<div><div class=\"video\" data-yt=\"" + esc(x.youtube) + "\">" +
        '<img src="https://i.ytimg.com/vi/' + esc(x.youtube) + '/hqdefault.jpg" alt="" loading="lazy">' +
        '<button type="button" aria-label="Reproduzir: ' + esc(x.titulo) + '"><span class="play"></span></button></div>' +
        '<p class="video-t">' + esc(x.titulo) + "</p></div>";
    }).join("") : '<div class="empty">Os vídeos de Silvânia serão publicados em breve.</div>';
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".video button"); if (!b) return;
    var box = b.parentNode, id = box.dataset.yt;
    box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
      '?autoplay=1&rel=0" title="Vídeo" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  });

  /* ---------- Página de detalhe ---------- */
  function renderDetalhe(id) {
    var p = D.pontos.filter(function (x) { return x.id === id; })[0];
    var v = $("#view-detalhe");
    if (!p) { location.hash = "#visitar"; return; }
    document.title = p.nome + " — Turismo em Silvânia";

    var info = (p.info || []).map(function (i) { return "<dt>" + esc(i.rotulo) + "</dt><dd>" + esc(i.valor) + "</dd>"; }).join("");
    if (p.telefone) info += "<dt>Telefone</dt><dd>" + esc(p.telefone) + "</dd>";
    if (p.email)    info += "<dt>E-mail</dt><dd>" + esc(p.email) + "</dd>";

    var acoes = "";
    if (p.telefone) acoes += '<a class="btn btn--primary" href="' + tel(p.telefone) + '">Ligar agora</a>';
    if (p.whatsapp) acoes += '<a class="btn btn--wa" target="_blank" rel="noopener" href="' + wa(p.whatsapp) + '">Chamar no WhatsApp</a>';
    acoes += '<a class="btn btn--primary" target="_blank" rel="noopener" href="' + esc(mapaUrl(p, p.nome + " Silvânia GO")) + '">Ver no mapa</a>';

    v.innerHTML =
      '<section class="det-hero"><div class="wrap"><p class="crumbs"><a href="#inicio">Início</a> / <a href="#visitar">O que visitar</a> / ' + esc(p.nome) + "</p>" +
      "<h1>" + esc(p.nome) + "</h1></div></section>" +
      '<div class="wrap det"><article>' +
      '<div class="thumb">' + svg(iconeDe(p)) + (p.foto ? '<img data-opt="1" src="' + esc(p.foto) + '" alt="' + esc(p.nome) + '">' : "") + "</div>" +
      p.descricao.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      '<p><a href="#visitar">← Voltar para os atrativos</a></p></article>' +
      "<aside><h2>Informações</h2><dl>" + info + '</dl><div class="acoes">' + acoes + "</div></aside></div>";
  }

  /* ---------- Roteamento por hash ---------- */
  function rotear() {
    var h = location.hash || "";
    var m = h.match(/^#\/ponto\/(.+)$/);
    if (m) {
      $("#view-home").hidden = true; $("#view-detalhe").hidden = false;
      renderDetalhe(decodeURIComponent(m[1])); window.scrollTo(0, 0); return;
    }
    document.title = "Turismo em Silvânia — Goiás";
    var voltando = $("#view-home").hidden;
    $("#view-home").hidden = false; $("#view-detalhe").hidden = true;
    if (voltando) {
      var alvo = h.length > 1 && document.getElementById(h.slice(1));
      setTimeout(function () { (alvo || $("#visitar")).scrollIntoView(); }, 0);
    }
    fecharMenu();
  }

  /* ---------- Menu mobile ---------- */
  function fecharMenu() { $("#menu").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false"); }
  $("#burger").addEventListener("click", function () {
    var aberto = $("#menu").classList.toggle("open");
    this.setAttribute("aria-expanded", aberto);
  });
  $("#menu").addEventListener("click", function (e) { if (e.target.tagName === "A") fecharMenu(); });

  /* ---------- Acessibilidade ---------- */
  var tamanhos = [87.5, 100, 112.5, 125], nivel = 1;
  function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function ler(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function aplicarFonte() { document.documentElement.style.fontSize = tamanhos[nivel] + "%"; }
  function aplicarContraste(on) {
    document.body.classList.toggle("hc", on);
    $("#btn-contraste").setAttribute("aria-pressed", on);
  }
  document.querySelector(".a11y").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-fonte]"); if (!b) return;
    var d = Number(b.dataset.fonte);
    nivel = d === 0 ? 1 : Math.max(0, Math.min(tamanhos.length - 1, nivel + d));
    aplicarFonte(); guardar("sv-fonte", nivel);
  });
  $("#btn-contraste").addEventListener("click", function () {
    var on = !document.body.classList.contains("hc");
    aplicarContraste(on); guardar("sv-hc", on ? "1" : "0");
  });
  var f = parseInt(ler("sv-fonte"), 10); if (f >= 0 && f < tamanhos.length) { nivel = f; aplicarFonte(); }
  if (ler("sv-hc") === "1") aplicarContraste(true);

  /* ---------- Filtros ---------- */
  $("#chips").addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    filtro = b.dataset.cat; renderChips(); renderPontos();
  });
  $("#busca").addEventListener("input", function () { termo = this.value; renderPontos(); });

  /* ---------- Início ---------- */
  renderBasico(); iniciarBanner(); renderAcesso(); renderExperiencias(); renderChips(); renderPontos();
  renderEventos(); renderListas(); renderChegar(); renderGaleria(); renderVideos();
  window.addEventListener("hashchange", rotear);
  if (/^#\/ponto\//.test(location.hash)) rotear();
})();
