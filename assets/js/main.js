/* Rhinisa Beauty Spa — site behaviour (vanilla JS, no dependencies) */
(function () {
  "use strict";
  window.__rbsOk = true;
  var R = window.RBS || {};
  var d = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { sessionStorage.removeItem(k); } catch (e) {} }
  };
  /* Demo photos are linked from Pexels (free licence). Every <img> has a local fallback. Replace with the spa's own photos before launch. */
  var PX = function (id, w) { return "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&fit=crop&w=" + (w || 800); };
  var FB = function (local) { return ' onerror="this.onerror=null;this.src=\'' + local + '\'"'; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); };
  var money = function (n) { return "K" + Number(n).toLocaleString("en-US"); };
  var icon = function (id) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; };
  var waLink = function (text) {
    var base = "https://wa.me/" + (R.contact ? R.contact.whatsappNumber : "260971001977");
    return text ? base + "?text=" + encodeURIComponent(text) : base;
  };
  var fmtTime = function (h) { var hh = Math.floor(h), mm = Math.round((h - hh) * 60); return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm; };

  /* ---------- Bind config to markup ---------- */
  function bind() {
    if (!R.contact) return;
    var c = R.contact, l = R.links || {};
    var map = {
      phoneDisplay: c.phoneDisplay, addressLine: c.addressLine, addressCity: c.addressCity,
      address: c.addressLine + ", " + c.addressCity
    };
    $$("[data-bind]").forEach(function (el) { var v = map[el.getAttribute("data-bind")]; if (v) el.textContent = v; });
    var hrefs = {
      tel: "tel:" + c.phoneTel, whatsapp: waLink(), instagram: l.instagram, facebook: l.facebook, booking: l.booking,
      maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(c.mapsQuery)
    };
    $$("[data-href]").forEach(function (el) { var v = hrefs[el.getAttribute("data-href")]; if (v) el.setAttribute("href", v); });
    $$("[data-wa]").forEach(function (el) { el.setAttribute("href", waLink(el.getAttribute("data-wa"))); });
    $$("[data-map]").forEach(function (el) {
      el.setAttribute("src", "https://www.google.com/maps?q=" + encodeURIComponent(c.mapsQuery) + "&output=embed");
    });
    $$("[data-addr-note]").forEach(function (el) { el.hidden = !!c.addressConfirmed; });
  }

  /* ---------- Hours + open status (Africa/Lusaka) ---------- */
  function lusakaNow() {
    try {
      var p = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lusaka", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: days[o.weekday], t: (parseInt(o.hour, 10) % 24) + parseInt(o.minute, 10) / 60 };
    } catch (e) { var n = new Date(); return { day: n.getDay(), t: n.getHours() + n.getMinutes() / 60 }; }
  }
  function openStatus() {
    if (!R.hours) return null;
    var n = lusakaNow(), today = R.hours.filter(function (h) { return h.day === n.day; })[0];
    if (today && today.open !== null && n.t >= today.open && n.t < today.close) return { open: true, text: "Open now · until " + fmtTime(today.close) };
    for (var i = 0; i < 7; i++) {
      var dd = (n.day + i) % 7, h = R.hours.filter(function (x) { return x.day === dd; })[0];
      if (h && h.open !== null && (i > 0 || n.t < h.open)) return { open: false, text: "Closed · opens " + (i === 0 ? "today" : i === 1 ? "tomorrow" : h.label) + " " + fmtTime(h.open) };
    }
    return { open: false, text: "Closed" };
  }
  function hours() {
    var s = openStatus();
    $$("[data-open-status]").forEach(function (el) {
      if (!s) return;
      el.innerHTML = '<i class="dot ' + (s.open ? "is-open" : "is-closed") + '"></i><span>' + esc(s.text) + "</span>";
    });
    $$("[data-hours-list]").forEach(function (ul) {
      var n = lusakaNow();
      ul.innerHTML = R.hours.map(function (h) {
        return '<li class="' + (h.day === n.day ? "today" : "") + '"><span>' + h.label + "</span><b>" + (h.open === null ? "Closed" : fmtTime(h.open) + " – " + fmtTime(h.close)) + "</b></li>";
      }).join("");
    });
  }

  /* ---------- Header / mobile menu ---------- */
  function header() {
    var h = $(".site-header"), burger = $(".burger"), menu = $(".mobile-menu");
    var onScroll = function () { if (h) h.classList.toggle("scrolled", window.scrollY > 24); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    if (!burger || !menu) return;
    var set = function (open) {
      d.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.setAttribute("aria-hidden", open ? "false" : "true");
      if (open) { var a = $("a", menu); if (a) setTimeout(function () { a.focus({ preventScroll: true }); }, 400); }
    };
    burger.addEventListener("click", function () { set(!d.classList.contains("menu-open")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && d.classList.contains("menu-open")) { set(false); burger.focus(); } });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { if (a.getAttribute("href").charAt(0) === "#") set(false); }); });
    window.matchMedia("(min-width:1040px)").addEventListener("change", function (e) { if (e.matches) set(false); });
  }

  /* ---------- Scroll reveal ---------- */
  function reveal() {
    var els = $$(".reveal, .reveal-img");
    if (!("IntersectionObserver" in window) || reduced) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var cb = function (entries, o) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); o.unobserve(en.target); } });
    };
    var io = new IntersectionObserver(cb, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    var ioImg = new IntersectionObserver(cb, { threshold: 0, rootMargin: "0px 0px -12% 0px" }); // clipped images: any sliver counts
    var watch = function (e) { (e.classList.contains("reveal-img") ? ioImg : io).observe(e); };
    els.forEach(watch);
    window.__rbsReveal = function (root) { $$(".reveal, .reveal-img", root).forEach(watch); };
  }

  /* ---------- Hero video ---------- */
  function heroVideo() {
    var v = $(".hero__video"); if (!v) return;
    var hero = v.closest(".hero"), saver = navigator.connection && navigator.connection.saveData;
    v.muted = true; v.setAttribute("playsinline", "");
    var fail = function () { hero.classList.add("no-video"); };
    v.addEventListener("error", fail);
    $$("source", v).forEach(function (s) { s.addEventListener("error", fail); });
    if (reduced || saver) { v.removeAttribute("autoplay"); v.pause(); return; }
    var p = v.play(); if (p && p.catch) p.catch(function () { /* autoplay blocked: poster stays */ });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } else v.pause(); });
      }, { threshold: 0.05 }).observe(hero);
    }
  }

  /* ---------- Welcome intro: the gates ---------- */
  function heroReady() { setTimeout(function () { d.classList.add("hero-ready"); }, 420); }
  function dust(cv) {
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), w = 0, h = 0, pts = [], raf = 0, alive = true;
    var size = function () { w = cv.width = Math.round(window.innerWidth * dpr); h = cv.height = Math.round(window.innerHeight * dpr); };
    size();
    var n = window.innerWidth < 700 ? 26 : 46;
    for (var i = 0; i < n; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, r: (0.6 + Math.random() * 1.7) * dpr, vy: -(0.12 + Math.random() * 0.5) * dpr, vx: (Math.random() - 0.5) * 0.2 * dpr, ph: Math.random() * 6.28 });
    var t0 = performance.now();
    (function loop(t) {
      if (!alive) return;
      var k = t - t0; ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.y += p.vy; p.x += p.vx + Math.sin(k / 900 + p.ph) * 0.18 * dpr;
        if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
        var a = (0.2 + 0.6 * (0.5 + 0.5 * Math.sin(k / 520 + p.ph))) * Math.min(1, k / 900);
        ctx.fillStyle = "rgba(184,151,90," + (a * 0.14).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.283); ctx.fill();
        ctx.fillStyle = "rgba(196,163,98," + a.toFixed(3) + ")"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    })(t0);
    window.addEventListener("resize", size);
    return function () { alive = false; cancelAnimationFrame(raf); window.removeEventListener("resize", size); };
  }
  function intro() {
    var el = $(".intro");
    if (!el || !d.classList.contains("intro-on")) { d.classList.add("hero-ready"); if (el) el.remove(); return; }
    var done = false, timers = [], counter = 0;
    var q = function (fn, ms) { timers.push(setTimeout(fn, ms)); };
    var mark = function () { store.set("rbs-intro", "1"); };
    var finish = function () { if (done) return; done = true; timers.forEach(clearTimeout); cancelAnimationFrame(counter); el.remove(); d.classList.remove("intro-on"); mark(); };
    /* the right half is a clone of the left, so the whole welcome screen can split down the middle like gates */
    var L = $(".ov__half--l", el), R = $(".ov__half--r", el);
    if (L && R && !R.firstElementChild) {
      var c = L.firstElementChild.cloneNode(true); c.setAttribute("aria-hidden", "true");
      $$("img", c).forEach(function (i) { i.alt = ""; }); R.appendChild(c);
    }
    var skipNow = function () {
      if (el.classList.contains("is-open")) return;
      timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(counter);
      el.classList.add("is-playing", "is-exit", "is-open", "is-fast"); mark(); heroReady(); q(finish, 1300);
    };
    var count = function () {
      var n = $(".intro__count", el), t0 = performance.now(), dur = 5000;
      (function tick(t) { var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); if (n) n.textContent = ("00" + Math.round(e * 100)).slice(-3); if (p < 1) counter = requestAnimationFrame(tick); })(t0);
    };
    var fonts = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    var imgs = Promise.all($$("img", L).map(function (i) { return i.decode ? i.decode().catch(function () {}) : null; }));
    Promise.race([Promise.all([fonts, imgs]), new Promise(function (r) { setTimeout(r, 1500); })]).then(function () {
      if (done || el.classList.contains("is-open")) return;
      el.classList.add("is-playing"); count();
      q(function () { el.classList.add("is-exit"); }, 5200);
      q(function () { el.classList.add("is-open"); }, 5750);
      q(heroReady, 6300);
      q(function () { mark(); }, 6400);
      q(finish, 7700);
    });
    var skip = $(".intro__skip", el);
    if (skip) { skip.addEventListener("click", skipNow); skip.focus({ preventScroll: true }); }
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !done) skipNow(); });
  }

  /* ---------- Split headings, hero letters, big-type motion ---------- */
  function splitText() {
    $$("h1.reveal, h2.reveal").forEach(function (h) {
      var idx = 0;
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            var frag = document.createDocumentFragment();
            c.textContent.split(/(\s+)/).forEach(function (tok) {
              if (!tok) return;
              if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(" ")); return; }
              var w = document.createElement("span"), i = document.createElement("span");
              w.className = "w"; i.className = "wi"; i.style.setProperty("--wi", idx++); i.textContent = tok; w.appendChild(i); frag.appendChild(w);
            });
            node.replaceChild(frag, c);
          } else if (c.nodeType === 1 && c.tagName !== "BR") walk(c);
        });
      })(h);
      h.classList.add("is-split");
    });
    var t1 = $(".hero__title .t1");
    if (t1) {
      var txt = t1.textContent; t1.setAttribute("aria-label", txt); t1.innerHTML = "";
      txt.split("").forEach(function (ch, i) {
        var c = document.createElement("span"), ci = document.createElement("span");
        c.className = "c"; c.setAttribute("aria-hidden", "true"); ci.className = "ci"; ci.style.setProperty("--ci", i); ci.textContent = ch; c.appendChild(ci); t1.appendChild(c);
      });
    }
  }
  function bigtype() {
    var slides = $$(".bt-slide"); if (!slides.length || reduced) return;
    var tick = false;
    var upd = function () {
      var vh = window.innerHeight, amp = window.innerWidth < 700 ? 14 : 130;
      slides.forEach(function (s) {
        var r = s.getBoundingClientRect(), p = (r.top + r.height / 2 - vh / 2) / vh;
        s.style.transform = "translate3d(" + (p * amp * (+s.getAttribute("data-dir") || 1)).toFixed(1) + "px,0,0)";
      });
      tick = false;
    };
    window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    window.addEventListener("resize", upd); upd();
  }

  /* ---------- Page transitions ---------- */
  var LABELS = { "index": "Home", "about": "About Us", "services": "Our Services", "gallery": "Gallery", "book": "Book an Appointment", "contact": "Contact" };
  function labelFor(path) { var m = path.match(/([^\/]+?)(?:\.html?)?$/); var k = m ? m[1] : "index"; return LABELS[k] || (path.slice(-1) === "/" ? "Home" : ""); }
  function transitions() {
    var lab = $(".pt__label"); if (lab) lab.textContent = d.classList.contains("is-arriving") ? (store.get("rbs-label") || "") : "";
    if (d.classList.contains("is-arriving")) {
      var go = function () { setTimeout(function () { d.classList.remove("is-arriving"); }, 90); };
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
    }
    window.addEventListener("pageshow", function (e) { if (e.persisted) { d.classList.remove("is-leaving"); d.classList.remove("is-arriving"); } });
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a"); if (!a) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
      if (u.protocol !== location.protocol || u.origin !== location.origin) return;
      if (!/(\.html?|\/)$/.test(u.pathname)) return;
      if (u.pathname === location.pathname) { if (u.hash) return; e.preventDefault(); window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); return; }
      if (reduced) return;
      e.preventDefault();
      var lb = $(".pt__label"); if (lb) lb.textContent = labelFor(u.pathname); store.set("rbs-label", labelFor(u.pathname));
      d.classList.add("is-leaving"); store.set("rbs-transition", "1");
      setTimeout(function () { location.href = u.href; }, 680);
    });
  }

  /* ---------- Home: featured services + packages ---------- */
  function priceOf(name) {
    var p = null;
    (R.categories || []).forEach(function (c) { c.items.forEach(function (i) { if (i.name === name) p = i.price; }); });
    return p;
  }
  function featured() {
    var root = $("#featured-root"); if (!root || !R.categories) return;
    root.innerHTML = R.featured.map(function (id, i) {
      var c = R.categories.filter(function (x) { return x.id === id; })[0]; if (!c) return "";
      var prices = c.items.map(function (x) { return x.price; }).filter(function (x) { return x !== null; });
      var from = prices.length ? '<span>From <b>' + money(Math.min.apply(null, prices)) + "</b></span>" : "<span>Price on enquiry</span>";
      return '<a class="feat-card reveal" style="--d:' + (i * 0.1) + 's" href="services.html#' + c.id + '"><div class="panel"><img class="ph" src="' + (c.px ? PX(c.px, 760) : (c.cardPhoto || c.photo)) + '" alt="' + esc(c.title) + '" width="720" height="1280" loading="lazy"' + FB(c.cardPhoto || c.photo) + '><span class="badge"><img src="' + c.art.replace(".svg", "-icon.svg") + '" alt="" width="240" height="300" loading="lazy"></span></div>' +
        '<div class="feat-card__body"><span class="feat-card__num">' + c.num + "</span><h3>" + esc(c.title) + "</h3><p>" + esc(c.blurb) + "</p>" +
        '<div class="feat-card__price">' + from + icon("arrow") + "</div></div></a>";
    }).join("");
  }
  function packages() {
    var root = $("#packages-root"); if (!root || !R.packages) return;
    root.innerHTML = R.packages.map(function (p, i) {
      var total = 0;
      var rows = p.items.map(function (n) { var pr = priceOf(n); total += pr || 0; return "<li>" + esc(n) + "<span>" + (pr ? money(pr) : "—") + "</span></li>"; }).join("");
      var msg = "Hello Rhinisa Beauty Spa, I'm interested in " + p.name + " (" + p.items.join(" + ") + "). Could you confirm availability?";
      return '<article class="pk-card reveal ' + (p.highlight ? "pk-card--hi" : "") + '" style="--d:' + (i * 0.12) + 's">' + (p.highlight ? '<span class="pk-flag">Guest favourite</span>' : "") +
        (p.px ? '<div class="pk-photo"><img src="' + PX(p.px, 700) + '" alt="' + esc(p.name) + '" width="400" height="260" loading="lazy"' + FB("assets/img/spaces/treatment-room-a.jpg") + "></div>" : "") +
        '<div><h3>' + esc(p.name) + '</h3><p style="margin-top:6px;opacity:.8">' + esc(p.tag) + '</p></div><ul class="pk-items">' + rows + '</ul>' +
        '<div class="pk-total"><small>At listed<br>prices</small><b>' + money(total) + '</b></div>' +
        '<a class="btn ' + (p.highlight ? "btn--gold" : "btn--solid") + ' btn--sm" href="' + waLink(msg) + '" target="_blank" rel="noopener">Enquire on WhatsApp ' + icon("arrow") + "</a></article>";
    }).join("");
  }

  /* ---------- Services page ---------- */
  function services() {
    var root = $("#services-root"); if (!root || !R.categories) return;
    var nav = $("#catnav-in"), booking = R.links.booking, total = R.categories.length;
    nav.innerHTML = R.categories.map(function (c) { return '<a class="chip" href="#' + c.id + '" data-cat="' + c.id + '">' + esc(c.title) + "</a>"; }).join("");
    root.innerHTML = R.categories.map(function (c) {
      var cards = c.items.map(function (s, i) {
        var priced = s.price !== null;
        var act = priced
          ? '<a class="svc__book" href="' + booking + '" target="_blank" rel="noopener" aria-label="Book ' + esc(s.name) + '">Book ' + icon("arrow") + "</a>"
          : '<a class="svc__book" href="' + waLink("Hello Rhinisa Beauty Spa, I'd like a price for: " + s.name) + '" target="_blank" rel="noopener" aria-label="Enquire about ' + esc(s.name) + '">Enquire ' + icon("arrow") + "</a>";
        var th = s.px ? '<span class="svc__thumb"><img src="' + PX(s.px, 220) + '" alt="' + esc(s.name) + '" width="110" height="140" loading="lazy"' + FB(c.photo) + "></span>" : "";
        return '<article class="svc reveal' + (s.px ? " has-thumb" : "") + '" style="--d:' + (i * 0.06) + 's">' + th + "<h3>" + esc(s.name) + "</h3><p>" + esc(s.desc) + '</p><div class="svc__price">' +
          (priced ? "<b>" + money(s.price) + "</b>" : '<b class="enq">Price on<br>enquiry</b>') + act + "</div></article>";
      }).join("");
      return '<section class="cat" id="' + c.id + '" aria-labelledby="h-' + c.id + '"><div class="container cat__grid">' +
        '<div class="cat__side"><div class="svc-panel reveal-img"><img src="' + (c.px ? PX(c.px, 900) : c.photo) + '" alt="' + esc(c.title) + '" width="720" height="1280" loading="lazy"' + FB(c.photo) + '><span class="badge"><img src="' + c.art.replace(".svg", "-icon.svg") + '" alt="" width="240" height="300" loading="lazy"></span></div>' +
        '<div class="reveal"><span class="cat__num">' + c.num + " / 0" + total + '</span><h2 class="cat__title" id="h-' + c.id + '">' + esc(c.title) + '</h2><p class="cat__blurb">' + esc(c.blurb) + "</p></div></div>" +
        '<div class="cat__list">' + cards + (c.note ? '<p class="cat__note reveal">' + esc(c.note) + "</p>" : "") + "</div></div></section>";
    }).join("");
    var chips = $$(".chip", nav);
    var setActive = function (id) {
      chips.forEach(function (ch) {
        var on = ch.getAttribute("data-cat") === id; ch.classList.toggle("is-active", on);
        if (on) { var left = ch.offsetLeft - (nav.clientWidth - ch.offsetWidth) / 2; if (nav.scrollTo) nav.scrollTo({ left: left, behavior: "smooth" }); }
      });
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) setActive(x.target.id); }); }, { rootMargin: "-30% 0px -60% 0px" });
      $$(".cat", root).forEach(function (s) { io.observe(s); });
    }
    if (location.hash) { setTimeout(function () { var t = $(location.hash); if (t) t.scrollIntoView(); }, 350); }
  }

  /* ---------- Gallery page + lightbox ---------- */
  function gallery() {
    var root = $("#gallery-root"); if (!root || !R.gallery) return;
    var fl = $("#filters"), active = "All";
    fl.innerHTML = ["All"].concat(R.galleryCategories).map(function (c) { return '<button type="button" class="chip' + (c === "All" ? " is-active" : "") + '" data-f="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");
    root.innerHTML = R.gallery.map(function (g, i) {
      return '<button type="button" class="g-item ar-' + g.ar + ' reveal" style="--d:' + ((i % 4) * 0.08) + 's" data-i="' + i + '" data-cat="' + esc(g.cat) + '" aria-label="Open photo: ' + esc(g.title) + '">' +
        '<img src="' + g.src + '" alt="' + esc(g.alt) + '" width="720" height="1280" loading="lazy" decoding="async"><figcaption><span>' + esc(g.title) + "</span>" + icon("arrow") + "</figcaption></button>";
    }).join("");
    if (window.__rbsReveal) window.__rbsReveal(root);
    var visible = function () { return $$(".g-item", root).filter(function (b) { return !b.hidden; }); };
    fl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-f]"); if (!b) return; active = b.getAttribute("data-f");
      $$(".chip", fl).forEach(function (c) { c.classList.toggle("is-active", c === b); });
      var items = $$(".g-item", root);
      items.forEach(function (it) { it.classList.add("is-hiding"); });
      setTimeout(function () {
        items.forEach(function (it) {
          var show = active === "All" || it.getAttribute("data-cat") === active;
          it.hidden = !show; it.style.display = show ? "" : "none"; it.classList.add("in");
        });
        requestAnimationFrame(function () { items.forEach(function (it) { it.classList.remove("is-hiding"); }); });
      }, 330);
    });
    // lightbox
    var lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo viewer");
    lb.innerHTML = '<div class="lb__top"><span class="lb__count"></span><button class="lb__btn lb__close" aria-label="Close">' + icon("close") + '</button></div>' +
      '<div class="lb__stage"><button class="lb__btn lb__prev" aria-label="Previous photo">' + icon("arrow") + '</button><img class="lb__img" alt=""><button class="lb__btn lb__next" aria-label="Next photo">' + icon("arrow") + '</button></div><p class="lb__cap"></p>';
    document.body.appendChild(lb);
    var img = $(".lb__img", lb), cap = $(".lb__cap", lb), cnt = $(".lb__count", lb), list = [], idx = 0, last = null;
    var show = function (n, instant) {
      idx = (n + list.length) % list.length; var g = R.gallery[list[idx]];
      var apply = function () { img.src = g.src; img.alt = g.alt; cap.textContent = g.title + " — " + g.cat; cnt.textContent = (idx + 1 < 10 ? "0" : "") + (idx + 1) + " / " + (list.length < 10 ? "0" : "") + list.length; img.classList.remove("swap"); };
      if (instant) apply(); else { img.classList.add("swap"); setTimeout(apply, 220); }
    };
    var openLb = function (i) {
      list = visible().map(function (b) { return +b.getAttribute("data-i"); }); last = document.activeElement;
      show(list.indexOf(i), true); lb.classList.add("open"); d.style.overflow = "hidden"; $(".lb__close", lb).focus();
    };
    var closeLb = function () { lb.classList.remove("open"); d.style.overflow = ""; if (last) last.focus(); };
    root.addEventListener("click", function (e) { var b = e.target.closest(".g-item"); if (b) openLb(+b.getAttribute("data-i")); });
    $(".lb__close", lb).addEventListener("click", closeLb);
    $(".lb__prev", lb).addEventListener("click", function () { show(idx - 1); });
    $(".lb__next", lb).addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb__stage")) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLb(); else if (e.key === "ArrowLeft") show(idx - 1); else if (e.key === "ArrowRight") show(idx + 1);
      else if (e.key === "Tab") { var f = $$("button", lb), fi = f.indexOf(document.activeElement); if (e.shiftKey && fi <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && fi === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); sx = null; }, { passive: true });
  }

  /* ---------- Contact form -> WhatsApp ---------- */
  function form() {
    var f = $("#wa-form"); if (!f) return;
    var sel = $("#f-service");
    if (sel && R.categories) {
      sel.innerHTML = '<option value="">Select a service (optional)</option>' + R.categories.map(function (c) {
        return '<optgroup label="' + esc(c.title) + '">' + c.items.map(function (s) { return '<option>' + esc(s.name) + "</option>"; }).join("") + "</optgroup>";
      }).join("");
    }
    var date = $("#f-date"); if (date) { var t = new Date(); date.min = t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2); }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#f-name"), msg = $("#f-msg"), ok = true;
      [name, msg].forEach(function (el) { var bad = !el.value.trim(); el.closest(".field").classList.toggle("invalid", bad); if (bad) ok = false; });
      if (!ok) { (f.querySelector(".invalid input,.invalid textarea") || name).focus(); return; }
      var lines = ["Hello Rhinisa Beauty Spa! 👋", "", "My name is " + name.value.trim() + "."];
      if (sel && sel.value) lines.push("I'm interested in: " + sel.value + ".");
      if (date && date.value) lines.push("Preferred date: " + date.value + ".");
      var ph = $("#f-phone"); if (ph && ph.value.trim()) lines.push("My number: " + ph.value.trim() + ".");
      lines.push("", msg.value.trim());
      var a = document.createElement("a"); a.href = waLink(lines.join("\n")); a.target = "_blank"; a.rel = "noopener";
      document.body.appendChild(a); a.click(); a.remove();
      var ok2 = $("#f-ok"); if (ok2) ok2.hidden = false;
    });
    $$("input,textarea", f).forEach(function (el) { el.addEventListener("input", function () { el.closest(".field").classList.remove("invalid"); }); });
  }

  /* ---------- Init ---------- */
  transitions();
  function ready() {
    bind(); hours(); header(); featured(); packages(); services(); gallery(); form(); splitText(); reveal(); bigtype(); heroVideo(); intro();
    var y = $("[data-year]"); if (y) y.textContent = new Date().getFullYear();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready); else ready();
})();
