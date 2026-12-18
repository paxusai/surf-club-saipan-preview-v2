/* Surf Club Restaurant: concept site behaviour (no dependencies). Data lives in data.js. */
(function () {
  "use strict";

  var SC = window.SC;
  var CFG = window.SC_CONFIG || {};
  if (!SC) return;

  /* ---------- helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isMenuPage = document.body.classList.contains("page-menu");
  var FOOD_CATS = ["appetizers", "salads-soups", "island-favorites", "from-the-sea", "off-the-grill", "lunch-specials", "desserts"];
  var PHONE = SC.phones[0];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return "$" + Number(n).toFixed(2); }
  function moneyShort(n) { return n % 1 === 0 ? "$" + n : money(n); }
  function slug(s) { return String(s).toLowerCase().replace(/®/g, "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
  function norm(s) { return String(s || "").toLowerCase().replace(/®/g, "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/['’]/g, ""); }
  function store(key, val) { try { if (val === undefined) { return JSON.parse(localStorage.getItem(key) || "null"); } localStorage.setItem(key, JSON.stringify(val)); } catch (e) { return null; } }
  function pad(n) { return String(n).padStart(2, "0"); }

  /* Saipan is UTC+10 all year (ChST, no daylight saving), so plain offset math is exact. */
  function saipanNow() {
    var t = new Date(Date.now() + 10 * 3600 * 1000);
    return { y: t.getUTCFullYear(), mo: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours(), mi: t.getUTCMinutes(), s: t.getUTCSeconds(), wd: t.getUTCDay() };
  }
  function saipanDateOf(ts) { var t = new Date(ts + 10 * 3600 * 1000); return { y: t.getUTCFullYear(), mo: t.getUTCMonth() + 1, d: t.getUTCDate(), wd: t.getUTCDay() }; }
  function toMin(hhmm) { var p = hhmm.split(":"); return (+p[0]) * 60 + (+p[1]); }
  function fmtTime(hhmm) {
    var p = hhmm.split(":"), h = +p[0], m = +p[1], ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + pad(m) + " " + ap;
  }
  function fmtRange(s) { return fmtTime(s.open) + " – " + fmtTime(s.close); }
  function dayHours(wd) { for (var i = 0; i < SC.hours.length; i++) if (SC.hours[i].day === wd) return SC.hours[i].sessions; return []; }

  function allItems() {
    var out = [];
    SC.menu.forEach(function (cat) {
      cat.items.forEach(function (it) {
        out.push(Object.assign({}, it, { cat: cat.id, catName: cat.name, id: "dish-" + slug(it.name), tags: it.tags || [] }));
      });
    });
    return out;
  }
  var ITEMS = allItems();
  function minPrice(it) { var p = it.price; (it.variants || []).forEach(function (v) { if (v.price < p) p = v.price; }); return p; }
  function priceLabel(it) { return it.variants && it.variants.length > 1 ? "from " + money(minPrice(it)) : money(it.price); }
  function findItem(name) { for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].name === name) return ITEMS[i]; return null; }
  function dishHref(it) { return (isMenuPage ? "" : "menu.html") + "#" + it.id; }

  /* ---------- status / clock ---------- */
  function getStatus() {
    var n = saipanNow(), mins = n.h * 60 + n.mi, sessions = dayHours(n.wd), i, s;
    for (i = 0; i < sessions.length; i++) {
      s = sessions[i];
      if (mins >= toMin(s.open) && mins < toMin(s.close)) {
        var left = toMin(s.close) - mins;
        return { open: true, pill: left <= 30 ? "Closing soon" : "Open now", text: s.label + " until " + fmtTime(s.close) };
      }
    }
    for (i = 0; i < sessions.length; i++) {
      s = sessions[i];
      if (mins < toMin(s.open)) return { open: false, pill: "Closed", text: s.label + " opens at " + fmtTime(s.open) };
    }
    for (var k = 1; k <= 7; k++) {
      var wd = (n.wd + k) % 7, ss = dayHours(wd);
      if (ss.length) return { open: false, pill: "Closed", text: "Opens " + (k === 1 ? "tomorrow" : DAYS[wd]) + " at " + fmtTime(ss[0].open) };
    }
    return { open: false, pill: "Closed", text: "See hours" };
  }

  function initClock() {
    var clock = $("[data-clock]");
    var pill = $("[data-status-pill]");
    if (!clock && !pill) return;
    var dayEl = $("[data-clock-day]"), nextEl = $("[data-next-session]"), statusText = $("[data-status-text]"), todayEl = $("[data-today-sessions]");
    var lastDay = -1;
    function tick() {
      var n = saipanNow(), h12 = n.h % 12 || 12, ap = n.h >= 12 ? "PM" : "AM";
      if (clock) clock.innerHTML = h12 + ":" + pad(n.mi) + '<span style="font-size:.4em;margin-left:.25em;color:var(--muted)">' + ap + "</span>";
      if (dayEl) dayEl.textContent = DAYS[n.wd] + ", " + MONTHS[n.mo - 1] + " " + n.d + " · Chalan Kanoa";
      var st = getStatus();
      if (pill) { pill.classList.toggle("is-open", st.open); pill.classList.toggle("is-closed", !st.open); }
      if (statusText) statusText.textContent = st.pill;
      if (nextEl) nextEl.textContent = st.text;
      if (todayEl && lastDay !== n.wd) {
        lastDay = n.wd;
        todayEl.innerHTML = dayHours(n.wd).map(function (s) { return "<dt>" + esc(s.label) + "</dt><dd>" + fmtRange(s) + "</dd>"; }).join("");
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  function groupedHours() {
    var order = [1, 2, 3, 4, 5, 6, 0], groups = [];
    order.forEach(function (wd) {
      var sig = JSON.stringify(dayHours(wd)), g = groups[groups.length - 1];
      if (g && g.sig === sig) g.days.push(wd); else groups.push({ sig: sig, days: [wd], sessions: dayHours(wd) });
    });
    return groups.map(function (g) {
      var label = g.days.length > 1 ? DAYS_SHORT[g.days[0]] + "–" + DAYS_SHORT[g.days[g.days.length - 1]] : DAYS[g.days[0]];
      return { label: label, sessions: g.sessions };
    });
  }

  function initHours() {
    var table = $("[data-hours-table]");
    if (table) {
      var today = saipanNow().wd;
      table.innerHTML = "<tbody>" + [1, 2, 3, 4, 5, 6, 0].map(function (wd) {
        var ss = dayHours(wd);
        return '<tr class="' + (wd === today ? "is-today" : "") + '"><th scope="row">' + DAYS[wd] + "</th><td>" +
          (ss.length ? ss.map(function (s) { return "<span>" + esc(s.label) + " · " + fmtRange(s) + "</span>"; }).join("") : "Closed") + "</td></tr>";
      }).join("") + "</tbody>";
    }
    var fh = $("[data-footer-hours]");
    if (fh) fh.innerHTML = groupedHours().map(function (g) {
      return "<li><b>" + g.label + "</b>" + g.sessions.map(function (s) { return esc(s.label) + " " + fmtRange(s); }).join(" · ") + "</li>";
    }).join("");
  }

  /* ---------- header, ticker, reveal ---------- */
  function initHeader() {
    var header = $("[data-header]");
    if (!header) return;
    var onScroll = function () { header.classList.toggle("is-condensed", window.scrollY > 40); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    $$("[data-kbd]").forEach(function (k) { k.textContent = isMac ? "⌘K" : "Ctrl K"; });
  }

  function initTicker() {
    var track = $("[data-ticker]");
    if (!track) return;
    var items = $$("span", track);
    // Repeat the set so the loop has no gap, then duplicate it for the -50% translate.
    var html = "";
    for (var r = 0; r < 2; r++) html += items.map(function (s) { return "<span>" + s.innerHTML + "</span>"; }).join("");
    track.innerHTML = html + html.replace(/<span>/g, '<span aria-hidden="true">');
  }

  function initReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var targets = $$(".section-head, .special-card, .section-card, .why-grid li, .gallery-item, .feature-dish, .island-table-wrap, .rating-card, .topics-card, .visit-photo, .catering");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (t, i) { t.classList.add("reveal"); t.style.transitionDelay = (i % 4) * 60 + "ms"; io.observe(t); });
  }

  /* ---------- modal ---------- */
  var modal = $("[data-modal]"), modalBody = $("[data-modal-body]"), lastFocus = null;
  function openModal(html, onReady) {
    if (!modal) return;
    lastFocus = document.activeElement;
    modalBody.innerHTML = html;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    if (onReady) onReady(modalBody);
  }
  function closeModal() { if (!modal) return; if (modal.open && modal.close) modal.close(); else modal.removeAttribute("open"); }
  if (modal) {
    $("[data-modal-close]", modal).addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    modal.addEventListener("close", function () { modalBody.innerHTML = ""; if (lastFocus && lastFocus.focus) lastFocus.focus(); });
  }

  function itemQuickView(it) {
    var variants = it.variants && it.variants.length > 1 ? '<div class="variants">' + it.variants.map(function (v) { return "<span>" + esc(v.label) + " <b>" + money(v.price) + "</b></span>"; }).join("") + "</div>" : "";
    openModal(
      '<div class="qv">' +
        (it.img ? '<div class="qv-media"><img src="' + esc(it.img) + '" alt="' + esc((it.photo && it.photo.representative ? "Sample photo of " : "") + it.name) + '">' + photoNote(it) + "</div>" : "") +
        '<div class="qv-body"' + (it.img ? "" : ' style="grid-column:1/-1"') + ">" +
          '<p class="label">' + esc(it.catName) + "</p>" +
          '<h3 class="display" id="modal-title">' + esc(it.name) + "</h3>" +
          '<p class="special-price">' + priceLabel(it) + "</p>" + variants +
          (it.desc ? '<p class="muted">' + esc(it.desc) + "</p>" : "") +
          tagsHtml(it) +
          '<div class="btn-row"><a class="btn btn-accent" href="tel:' + PHONE.tel + '">Call to order</a>' +
          (isMenuPage ? "" : '<a class="btn btn-ghost" href="menu.html#' + it.id + '">See on the menu</a>') + "</div>" +
          '<p class="qv-src">Price from Surf Club\'s current menu. 10% service charge applies.</p>' +
        "</div></div>"
    );
  }

  /* Stand-in photos (see data.js): say so, and credit the photographer as the license requires. */
  function photoNote(it) {
    var p = it.photo;
    if (!p || !p.representative) return "";
    var lic = p.licenseUrl ? '<a href="' + esc(p.licenseUrl) + '" target="_blank" rel="noopener">' + esc(p.license) + "</a>" : esc(p.license);
    return '<p class="qv-photo-note"><b>Sample photo:</b> shows a similar dish, not Surf Club\'s own plate. ' +
      '<a href="' + esc(p.source) + '" target="_blank" rel="noopener">Photo</a> by ' + esc(p.by) + ", " + lic + ", via Wikimedia Commons.</p>";
  }

  function tagsHtml(it) {
    var map = { island: ["tag-island", "Island favorite"], sea: ["tag-sea", "Seafood"], cab: ["tag-cab", "Certified Angus Beef®"], fav: ["tag-fav", "Guest favorite"] };
    var t = (it.tags || []).filter(function (x) { return map[x]; });
    if (!t.length) return "";
    return '<div class="mi-meta">' + t.map(function (x) { return '<span class="tag ' + map[x][0] + '">' + map[x][1] + "</span>"; }).join("") + "</div>";
  }

  /* ---------- hero stats ---------- */
  function initStats() {
    var el = $("[data-hero-stats]");
    var dishes = ITEMS.filter(function (i) { return FOOD_CATS.indexOf(i.cat) > -1; }).length;
    var drinks = ITEMS.length - dishes;
    if (el) el.textContent = "Est. " + SC.established + " · " + dishes + " dishes · " + drinks + " drinks · On the beach";
    var st = $("[data-sections-title]");
    if (st) st.textContent = SC.menu.length + " sections. One beachfront kitchen.";
  }

  /* ---------- specials + countdown ---------- */
  function activeSpecials() {
    var now = Date.now();
    return SC.specials.filter(function (s) { return !s.ends || Date.parse(s.ends) > now; });
  }
  function initSpecials() {
    var grid = $("[data-specials]");
    if (!grid) return;
    var list = activeSpecials();
    grid.innerHTML = list.map(function (s) {
      var price = s.price != null ? moneyShort(s.price) : "<small>from</small>" + moneyShort(s.priceFrom);
      return '<article class="special-card card">' +
        '<div class="special-media"><img src="' + esc(s.img) + '" alt="' + esc(s.title) + '" loading="lazy" width="800" height="600"><span class="badge">' + esc(s.tag) + "</span></div>" +
        '<div class="special-body">' +
          (s.endsLabel ? '<span class="special-ends">Ends ' + esc(s.endsLabel) + "</span>" : "") +
          '<h3 class="special-title">' + esc(s.title) + "</h3>" +
          '<p class="special-price">' + price + "</p>" +
          '<p class="special-desc">' + esc(s.desc) + "</p>" +
          '<div class="special-actions"><button class="btn btn-ghost" type="button" data-special="' + esc(s.id) + '">Details</button><a class="btn btn-accent" href="tel:' + PHONE.tel + '">Call to order</a></div>' +
        "</div></article>";
    }).join("");
    grid.addEventListener("click", function (e) {
      var b = e.target.closest("[data-special]");
      if (!b) return;
      var s = SC.specials.filter(function (x) { return x.id === b.getAttribute("data-special"); })[0];
      if (s) specialModal(s);
    });
    initCountdown(list);
  }
  function specialModal(s) {
    var price = s.price != null ? moneyShort(s.price) : "<small>from</small>" + moneyShort(s.priceFrom);
    openModal(
      '<div class="qv"><div class="qv-media"><img data-flyer src="' + esc(s.flyer) + '" alt="' + esc(s.title) + ' flyer from Surf Club"></div>' +
      '<div class="qv-body"><p class="label">' + esc(s.tag) + (s.endsLabel ? " · ends " + esc(s.endsLabel) : "") + "</p>" +
      '<h3 class="display" id="modal-title">' + esc(s.title) + "</h3>" +
      '<p class="special-price">' + price + "</p>" +
      '<p class="muted">' + esc(s.desc) + "</p>" + (s.note ? "<p>" + esc(s.note) + "</p>" : "") +
      (s.flyer2 ? '<div class="qv-flyers"><button class="btn btn-sm btn-light" type="button" data-flyer-src="' + esc(s.flyer) + '">Board 1</button><button class="btn btn-sm btn-ghost" type="button" data-flyer-src="' + esc(s.flyer2) + '">Board 2</button></div>' : "") +
      '<div class="btn-row"><a class="btn btn-accent" href="tel:' + PHONE.tel + '">Call ' + PHONE.display + '</a><a class="btn btn-ghost" href="menu.html">View the menu</a></div>' +
      '<p class="qv-src">Source: ' + esc(s.src) + ". Terms apply. 10% service charge.</p></div></div>",
      function (body) {
        body.addEventListener("click", function (e) {
          var b = e.target.closest("[data-flyer-src]");
          if (!b) return;
          $("[data-flyer]", body).src = b.getAttribute("data-flyer-src");
          $$("[data-flyer-src]", body).forEach(function (x) { x.classList.toggle("btn-light", x === b); x.classList.toggle("btn-ghost", x !== b); });
        });
      }
    );
  }
  function initCountdown(list) {
    var box = $("[data-countdown]");
    if (!box) return;
    var timed = list.filter(function (s) { return s.ends; }).sort(function (a, b) { return Date.parse(a.ends) - Date.parse(b.ends); });
    var label = $("[data-countdown-label]"), units = $("[data-countdown-units]");
    if (!timed.length) {
      label.textContent = "Weekday lunch specials · Mon–Fri, 11 AM – 2 PM";
      units.hidden = true;
      return;
    }
    var target = Date.parse(timed[0].ends), d = saipanDateOf(target - 1000);
    label.textContent = (timed[0].tag === "Holiday" || timed[0].tag === "Take-out" ? "Holiday specials" : timed[0].title) + " end " + DAYS_SHORT[d.wd] + ", " + MONTHS[d.mo - 1] + " " + d.d + " · 11:59 PM ChST";
    var els = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
    function tick() {
      var diff = Math.max(0, target - Date.now());
      var t = Math.floor(diff / 1000);
      els.d.textContent = pad(Math.floor(t / 86400));
      els.h.textContent = pad(Math.floor(t % 86400 / 3600));
      els.m.textContent = pad(Math.floor(t % 3600 / 60));
      els.s.textContent = pad(t % 60);
      if (diff <= 0) { clearInterval(timer); initSpecials(); }
    }
    var timer = setInterval(tick, 1000);
    tick();
  }

  /* ---------- carousel ---------- */
  var SLIDES = [
    { tab: "Island Favorites", title: "Island Favorites", img: "assets/img/food-tinaktak.jpg", alt: "Beef tinaktak in coconut milk with rice", copy: "Chamorro classics from the island kitchen: kelaguen with fresh coconut, charakilis soup, escabeche and fried-rice plates with finadene.", items: ["Chicken Kelaguen", "Chicken Charakilis", "Fried Rice Pork Chops", "Escabeche Parrot Fish"], link: "menu.html#island-favorites" },
    { tab: "Off the Grill", title: "Off the Grill", img: "assets/img/food-sirloin.jpg", alt: "Grilled sirloin steak with red rice, coleslaw and finadene", copy: "Certified Angus Beef® steaks, short ribs and burgers, including the Taga Burger with Spam and caramelized pineapple.", items: ["Loco Moco", "Taga Burger", "Certified Angus Beef® Sirloin Steak", "Ribeye Steak"], link: "menu.html#off-the-grill" },
    { tab: "From the Sea", title: "From the Sea", img: "assets/img/venue-aerial.jpg", alt: "Aerial view of Surf Club on the beach and the lagoon", copy: "Yellowfin poke, jumbo shrimp, parrot fish and seafood pastas, served a few steps from the water.", items: ["Tuna Poke", "Salt & Pepper Shrimp", "Fisherman's Spaghetti", "Grilled Salmon"], link: "menu.html#from-the-sea" },
    { tab: "Starters", title: "Starters to Share", img: "assets/img/food-fresh-lumpia.jpg", alt: "Fresh lumpia with peanut sauce", copy: "Lumpia two ways, the spinach artichoke dip guests keep ordering, and shrimp with a kick.", items: ["Fresh Lumpia", "Fried Lumpia", "Spinach Artichoke Dip", "Flamin' Shrimp"], link: "menu.html#appetizers" },
    { tab: "The Bar", title: "The Bar", img: "assets/img/venue-table-flowers.jpg", alt: "Table with tropical flowers facing the ocean", copy: "Island cocktails, smoothies and cold beer for sunset: Lava Flow, Blue CK, Habanero Mojito and Asahi on draft.", items: ["Lava Flow", "Blue CK", "Habanero Mojito", "Asahi Draft Beer"], link: "menu.html#cocktails" }
  ];
  function initCarousel() {
    var root = $("[data-carousel]");
    if (!root) return;
    var track = $("[data-car-track]", root), tabs = $("[data-car-tabs]", root), viewport = $("[data-car-viewport]", root);
    var count = $("[data-car-count]"), prev = $("[data-car-prev]"), next = $("[data-car-next]");
    var N = SLIDES.length, idx = 0;
    track.innerHTML = SLIDES.map(function (s, i) {
      var items = s.items.map(findItem).filter(Boolean);
      return '<article class="slide" id="slide-' + i + '" role="tabpanel" aria-roledescription="slide" aria-label="' + (i + 1) + " of " + N + ": " + esc(s.title) + '"' + (i ? ' aria-hidden="true"' : "") + ">" +
        '<div class="slide-media"><img src="' + s.img + '" alt="' + esc(s.alt) + '" loading="lazy"><span class="slide-num" aria-hidden="true">' + pad(i + 1) + "</span></div>" +
        '<div class="slide-body"><p class="label">' + pad(i + 1) + " / " + pad(N) + "</p><h3 class=\"display\">" + esc(s.title) + "</h3><p>" + esc(s.copy) + "</p>" +
        '<ul class="slide-items">' + items.map(function (it) {
          return '<li><a class="name" href="' + dishHref(it) + '" style="text-decoration:none">' + esc(it.name) + '</a><span class="leader" aria-hidden="true"></span><span class="price">' + priceLabel(it) + "</span></li>";
        }).join("") + "</ul>" +
        '<div class="slide-actions"><a class="btn btn-accent" href="' + s.link + '" tabindex="' + (i ? -1 : 0) + '">See the section</a><a class="btn btn-ghost" href="menu.html" tabindex="' + (i ? -1 : 0) + '">Full menu</a></div>' +
        "</div></article>";
    }).join("");
    tabs.innerHTML = SLIDES.map(function (s, i) {
      return '<button class="carousel-tab" role="tab" type="button" id="tab-' + i + '" aria-controls="slide-' + i + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(s.tab) + "</button>";
    }).join("");
    var tabBtns = $$(".carousel-tab", tabs), slides = $$(".slide", track);
    function go(i, focusTab) {
      idx = (i + N) % N;
      track.style.transform = "translateX(" + (-idx * 100) + "%)";
      count.textContent = pad(idx + 1) + " / " + pad(N);
      tabBtns.forEach(function (b, j) { b.setAttribute("aria-selected", j === idx); b.tabIndex = j === idx ? 0 : -1; });
      slides.forEach(function (sl, j) {
        sl.setAttribute("aria-hidden", j !== idx);
        $$("a", sl).forEach(function (a) { a.tabIndex = j === idx ? 0 : -1; });
      });
      if (focusTab) tabBtns[idx].focus();
      tabBtns[idx].scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
    }
    prev.addEventListener("click", function () { go(idx - 1); });
    next.addEventListener("click", function () { go(idx + 1); });
    tabBtns.forEach(function (b, i) { b.addEventListener("click", function () { go(i); }); });
    tabs.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1, true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1, true); }
      if (e.key === "Home") { e.preventDefault(); go(0, true); }
      if (e.key === "End") { e.preventDefault(); go(N - 1, true); }
    });
    viewport.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
    });
    // swipe
    var x0 = null, y0 = null;
    viewport.addEventListener("pointerdown", function (e) { x0 = e.clientX; y0 = e.clientY; });
    viewport.addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    viewport.addEventListener("pointercancel", function () { x0 = null; });
  }

  /* ---------- menu sections grid ---------- */
  function initSectionsGrid() {
    var grid = $("[data-sections]");
    if (!grid) return;
    grid.innerHTML = SC.menu.map(function (cat) {
      var items = ITEMS.filter(function (i) { return i.cat === cat.id; });
      var from = Math.min.apply(null, items.map(minPrice));
      var fav = items.some(function (i) { return i.tags.indexOf("fav") > -1; });
      var unit = FOOD_CATS.indexOf(cat.id) > -1 ? (items.length === 1 ? "dish" : "dishes") : (items.length === 1 ? "drink" : "drinks");
      return '<a class="section-card" href="menu.html#' + cat.id + '">' +
        (fav ? '<span class="badge">Guest favorite</span>' : "") +
        '<span class="count">' + items.length + " " + unit + "</span>" +
        "<h3>" + esc(cat.name) + "</h3>" +
        '<p class="samples">' + items.slice(0, 3).map(function (i) { return esc(i.name.replace(/ \(Lunch\)$/, "")); }).join(" · ") + "</p>" +
        '<span class="from">From ' + money(from) + ' <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></span></a>';
    }).join("");
    var fm = $("[data-footer-menu]");
    if (fm) fm.innerHTML = SC.menu.map(function (c) { return '<li><a href="menu.html#' + c.id + '">' + esc(c.name) + "</a></li>"; }).join("");
  }

  /* ---------- island table ---------- */
  function initIsland() {
    var body = $("[data-island-rows]");
    if (!body) return;
    var filter = $("[data-island-filter]"), sort = $("[data-island-sort]"), meta = $("[data-island-meta]");
    var rows = ITEMS.filter(function (i) { return i.tags.indexOf("island") > -1; });
    function render() {
      var q = norm(filter.value.trim()), list = rows.filter(function (i) { return !q || norm(i.name + " " + i.desc + " " + i.catName).indexOf(q) > -1; });
      var mode = sort.value;
      list = list.slice();
      if (mode === "price-asc") list.sort(function (a, b) { return minPrice(a) - minPrice(b); });
      if (mode === "price-desc") list.sort(function (a, b) { return minPrice(b) - minPrice(a); });
      if (mode === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
      meta.textContent = "Showing " + list.length + " of " + rows.length + " island plates · prices in USD";
      body.innerHTML = list.length ? list.map(function (i) {
        return '<tr><td><a href="menu.html#' + i.id + '">' + esc(i.name) + '</a><span class="sub">' + esc(i.desc.length > 74 ? i.desc.slice(0, 72).replace(/\s+\S*$/, "") + "…" : i.desc) + "</span></td><td>" + esc(i.catName) + '</td><td class="num-col">' + priceLabel(i) + "</td></tr>";
      }).join("") : '<tr><td colspan="3" class="muted">No island plates match “' + esc(filter.value) + "”.</td></tr>";
    }
    filter.addEventListener("input", render);
    sort.addEventListener("change", render);
    render();
  }

  /* ---------- gallery + lightbox ---------- */
  function initGallery() {
    var grid = $("[data-gallery]");
    if (!grid) return;
    var G = SC.gallery;
    grid.innerHTML = G.map(function (g, i) {
      var r = g.w / g.h, cls = i === 0 ? "big" : (r >= 1.7 ? "wide" : "");
      return '<figure class="gallery-item ' + cls + '" role="button" tabindex="0" data-g="' + i + '" aria-label="Open photo: ' + esc(g.caption) + '">' +
        '<img src="' + g.src + '" alt="' + esc(g.alt) + '" loading="lazy" width="' + g.w + '" height="' + g.h + '"><figcaption>' + esc(g.caption) + "</figcaption></figure>";
    }).join("");
    function show(i) {
      i = (i + G.length) % G.length;
      var g = G[i];
      var html = '<div class="lightbox"><img src="' + g.src + '" alt="' + esc(g.alt) + '"></div>' +
        '<div class="lightbox-bar"><div><strong id="modal-title">' + esc(g.caption) + '</strong><br><span class="muted">Photo: ' + esc(g.credit) + " · " + (i + 1) + " of " + G.length + "</span></div>" +
        '<div class="lightbox-nav"><button class="round-btn" type="button" data-lb="-1" aria-label="Previous photo"><svg class="icon" aria-hidden="true"><use href="#i-left"/></svg></button><button class="round-btn" type="button" data-lb="1" aria-label="Next photo"><svg class="icon" aria-hidden="true"><use href="#i-right"/></svg></button></div></div>';
      if (modal && modal.open) { modalBody.innerHTML = html; bind(i); } else openModal(html, function () { bind(i); });
    }
    function bind(i) {
      $$("[data-lb]", modalBody).forEach(function (b) { b.addEventListener("click", function () { show(i + (+b.getAttribute("data-lb"))); }); });
      modal.onkeydown = function (e) {
        if (!$(".lightbox", modalBody)) { modal.onkeydown = null; return; }
        if (e.key === "ArrowRight") show(i + 1);
        if (e.key === "ArrowLeft") show(i - 1);
      };
    }
    grid.addEventListener("click", function (e) { var f = e.target.closest("[data-g]"); if (f) show(+f.getAttribute("data-g")); });
    grid.addEventListener("keydown", function (e) { var f = e.target.closest("[data-g]"); if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); show(+f.getAttribute("data-g")); } });
  }

  /* ---------- ratings, platters ---------- */
  function initMisc() {
    var r = $("[data-ratings]");
    if (r) r.innerHTML = SC.ratings.map(function (x) {
      var stars = x.source === "Google" ? '<span class="stars" aria-hidden="true">' + Array(5).join('<svg class="icon"><use href="#i-star"/></svg>') + '<svg class="icon" style="opacity:.35"><use href="#i-star"/></svg></span>' : "";
      return '<div class="rating"><span class="src">' + esc(x.source) + '</span><span class="big">' + esc(x.value) + "</span>" + stars + '<span class="meta">' + esc(x.count) + " · as of " + esc(x.asOf) + "</span></div>";
    }).join("");
    var p = $("[data-platters]");
    if (p) p.innerHTML = SC.platters.map(function (x) { return "<li><span>" + esc(x[0]) + "</span><span>" + moneyShort(x[1]) + "</span></li>"; }).join("");
    $$("[data-year]").forEach(function (y) { y.textContent = saipanNow().y; });
  }

  /* ---------- reservation form ---------- */
  function initReserve() {
    var form = $("[data-reserve-form]");
    if (!form) return;
    var date = form.elements.date, time = form.elements.time, size = form.elements.size;
    var err = $("[data-form-error]", form), success = $("[data-reserve-success]");
    var n = saipanNow(), today = n.y + "-" + pad(n.mo) + "-" + pad(n.d);
    var maxD = new Date(Date.UTC(n.y, n.mo - 1, n.d + 60));
    date.min = today;
    date.max = maxD.getUTCFullYear() + "-" + pad(maxD.getUTCMonth() + 1) + "-" + pad(maxD.getUTCDate());
    var sizes = "";
    for (var i = 1; i <= 12; i++) sizes += '<option value="' + i + '"' + (i === 2 ? " selected" : "") + ">" + i + (i === 1 ? " guest" : " guests") + "</option>";
    size.innerHTML = sizes + '<option value="13+">13+ (large group)</option>';

    function slots() {
      if (!date.value) { time.innerHTML = '<option value="">Pick a date first</option>'; return; }
      var p = date.value.split("-").map(Number), wd = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
      var nowS = saipanNow(), isToday = date.value === nowS.y + "-" + pad(nowS.mo) + "-" + pad(nowS.d), nowMin = nowS.h * 60 + nowS.mi;
      var html = '<option value="">Select a time</option>', any = false;
      dayHours(wd).forEach(function (s) {
        var group = "";
        for (var m = toMin(s.open); m <= toMin(s.close) - 30; m += 30) {
          if (isToday && m < nowMin + 30) continue;
          var hh = pad(Math.floor(m / 60)) + ":" + pad(m % 60);
          group += '<option value="' + fmtTime(hh) + '">' + fmtTime(hh) + "</option>";
        }
        if (group) { any = true; html += '<optgroup label="' + esc(s.label) + '">' + group + "</optgroup>"; }
      });
      time.innerHTML = any ? html : '<option value="">No times left that day</option>';
    }
    date.addEventListener("change", slots);

    function fail(msg, field) {
      err.textContent = msg; err.hidden = false;
      if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); }
    }
    $$(".input", form).forEach(function (el) { el.addEventListener("input", function () { el.removeAttribute("aria-invalid"); err.hidden = true; }); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements, digits = f.phone.value.replace(/\D/g, "");
      if (!f.name.value.trim()) return fail("Please add your name.", f.name);
      if (digits.length < 7) return fail("Please add a phone number we can call to confirm.", f.phone);
      if (!f.date.value) return fail("Please choose a date.", f.date);
      if (!f.time.value) return fail("Please choose a time.", f.time);
      var data = { name: f.name.value.trim(), phone: f.phone.value.trim(), date: f.date.value, time: f.time.value, guests: f.size.value, seating: (form.querySelector('input[name="seating"]:checked') || {}).value, notes: f.notes.value.trim() };
      var p = data.date.split("-").map(Number), wd = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
      var nice = DAYS_SHORT[wd] + ", " + MONTHS[p[1] - 1] + " " + p[2];
      var summary = data.guests + (data.guests === "1" ? " guest" : " guests") + " · " + nice + " · " + data.time;
      function done() {
        $("[data-reserve-summary]", success).textContent = summary;
        var body = "Hi Surf Club, I'd like to request a table.\n\nName: " + data.name + "\nPhone: " + data.phone + "\nDate: " + nice + "\nTime: " + data.time + "\nGuests: " + data.guests + "\nSeating: " + data.seating + (data.notes ? "\nNotes: " + data.notes : "") + "\n\nThank you!";
        $("[data-reserve-mailto]", success).href = "mailto:" + SC.email + "?subject=" + encodeURIComponent("Table request: " + summary) + "&body=" + encodeURIComponent(body);
        form.hidden = true; success.hidden = false; success.focus();
      }
      if (CFG.reserveEndpoint) {
        fetch(CFG.reserveEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
          .catch(function () { fail("We couldn't send that just now. Please call " + PHONE.display + "."); });
      } else done();
    });
    var reset = $("[data-reserve-reset]");
    if (reset) reset.addEventListener("click", function () { form.reset(); slots(); success.hidden = true; form.hidden = false; form.elements.name.focus(); });
  }

  /* ---------- signup ---------- */
  function initSignup() {
    var form = $("[data-signup-form]");
    if (!form) return;
    var input = form.elements.contact, label = $("[data-signup-label]", form), err = $("[data-signup-error]", form), ok = $("[data-signup-ok]", form);
    $$('input[name="channel"]', form).forEach(function (r) {
      r.addEventListener("change", function () {
        var sms = r.value === "sms" && r.checked;
        if (!r.checked) return;
        input.type = sms ? "tel" : "email";
        input.autocomplete = sms ? "tel" : "email";
        input.inputMode = sms ? "tel" : "email";
        input.placeholder = sms ? "(670) 000-0000" : "you@example.com";
        label.textContent = sms ? "Mobile number" : "Email address";
        input.value = ""; err.hidden = true;
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      err.hidden = true; ok.hidden = true;
      var sms = form.querySelector('input[name="channel"]:checked').value === "sms", v = input.value.trim();
      var valid = sms ? v.replace(/\D/g, "").length >= 7 : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (!valid) { err.textContent = sms ? "Please enter a valid mobile number." : "Please enter a valid email address."; err.hidden = false; input.setAttribute("aria-invalid", "true"); input.focus(); return; }
      if (!form.elements.consent.checked) { err.textContent = "Please tick the box so we can send you offers."; err.hidden = false; form.elements.consent.focus(); return; }
      input.removeAttribute("aria-invalid");
      var payload = { channel: sms ? "sms" : "email", contact: v, consent: true, source: "website" };
      function done() { ok.hidden = false; form.reset(); }
      if (CFG.signupEndpoint) {
        fetch(CFG.signupEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
          .catch(function () { err.textContent = "Sign-up isn't working right now. Please try again later."; err.hidden = false; });
      } else done(); // TODO: no endpoint set yet; in the sample this only shows the success state
    });
  }

  /* ---------- command palette ---------- */
  function initPalette() {
    var dlg = $("[data-palette]");
    if (!dlg) return;
    var input = $("[data-palette-input]", dlg), list = $("[data-palette-list]", dlg), sel = 0, results = [];
    var home = isMenuPage ? "index.html" : "";
    var ACTIONS = [
      { name: "Today's hours & directions", sub: "Visit", href: home + "#visit" },
      { name: "Reserve a table", sub: "Reservations", href: home + "#reserve" },
      { name: "This week's specials", sub: "Specials board", href: home + "#specials" },
      { name: "Call " + PHONE.display, sub: "Phone", href: "tel:" + PHONE.tel },
      { name: "Get directions", sub: "Google Maps", href: SC.links.directions, ext: true },
      { name: "Catering & events", sub: "Party trays", href: home + "#catering" }
    ];
    var SECTIONS = SC.menu.map(function (c) { return { name: c.name, sub: "Menu section", href: (isMenuPage ? "" : "menu.html") + "#" + c.id, section: c.id }; });

    function search(q) {
      q = norm(q.trim());
      if (!q) {
        var recent = (store("sc_recent") || []).slice(0, 4).map(function (r) { return { name: r, sub: "Recent search", recent: true }; });
        var favs = ITEMS.filter(function (i) { return i.tags.indexOf("fav") > -1; }).slice(0, 4).map(dishResult);
        return [].concat(recent.length ? [{ group: "Recent" }].concat(recent) : [], [{ group: "Quick links" }], ACTIONS, [{ group: "Guest favorites" }], favs);
      }
      var toks = q.split(/\s+/);
      var scored = [];
      ITEMS.forEach(function (i) {
        var name = norm(i.name), hay = name + " " + norm(i.desc) + " " + norm(i.catName) + " " + i.tags.join(" ");
        if (!toks.every(function (t) { return hay.indexOf(t) > -1; })) return;
        var score = name.indexOf(q) === 0 ? 3 : name.indexOf(q) > -1 ? 2 : 1;
        scored.push({ s: score, r: dishResult(i) });
      });
      scored.sort(function (a, b) { return b.s - a.s; });
      var secs = SECTIONS.filter(function (s) { return norm(s.name).indexOf(q) > -1; });
      var acts = ACTIONS.filter(function (a) { return norm(a.name + " " + a.sub).indexOf(q) > -1; });
      var out = [];
      if (scored.length) out = out.concat([{ group: "Dishes & drinks" }], scored.slice(0, 24).map(function (x) { return x.r; }));
      if (secs.length) out = out.concat([{ group: "Menu sections" }], secs);
      if (acts.length) out = out.concat([{ group: "Quick links" }], acts);
      return out;
    }
    function dishResult(i) { return { name: i.name, sub: i.catName, price: priceLabel(i), href: dishHref(i), dish: i.id }; }
    function render() {
      results = search(input.value);
      var selectable = results.filter(function (r) { return !r.group; });
      if (!selectable.length) {
        list.innerHTML = '<li class="pl-empty" role="option" aria-disabled="true">Nothing matches “' + esc(input.value) + "”. Try “shrimp”, “steak” or “smoothie”.</li>";
        return;
      }
      sel = Math.min(sel, selectable.length - 1);
      var k = -1;
      list.innerHTML = results.map(function (r) {
        if (r.group) return '<li class="palette-group" role="presentation">' + esc(r.group) + "</li>";
        k++;
        return '<li role="option" id="pl-' + k + '" data-k="' + k + '" aria-selected="' + (k === sel) + '"><span class="pl-main"><span class="pl-name">' + esc(r.name) + '</span><span class="pl-sub">' + esc(r.sub) + "</span></span>" + (r.price ? '<span class="pl-price">' + r.price + "</span>" : "") + "</li>";
      }).join("");
      input.setAttribute("aria-activedescendant", "pl-" + sel);
    }
    function choose(k) {
      var r = results.filter(function (x) { return !x.group; })[k];
      if (!r) return;
      if (r.recent) { input.value = r.name; sel = 0; render(); return; }
      if (input.value.trim()) {
        var rec = (store("sc_recent") || []).filter(function (x) { return x !== input.value.trim(); });
        rec.unshift(input.value.trim()); store("sc_recent", rec.slice(0, 5));
      }
      dlg.close();
      if (r.ext) { window.open(r.href, "_blank", "noopener"); return; }
      if (isMenuPage && (r.dish || r.section)) { window.SCMenu && window.SCMenu.reveal(r.dish || r.section); return; }
      window.location.href = r.href;
    }
    function open() {
      if (dlg.open) return;
      input.value = ""; sel = 0; render();
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      setTimeout(function () { input.focus(); }, 10);
    }
    input.addEventListener("input", function () { sel = 0; render(); });
    input.addEventListener("keydown", function (e) {
      var max = results.filter(function (r) { return !r.group; }).length - 1;
      if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(max, sel + 1); render(); scrollSel(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); render(); scrollSel(); }
      else if (e.key === "Enter") { e.preventDefault(); choose(sel); }
    });
    function scrollSel() { var el = $('[data-k="' + sel + '"]', list); if (el) el.scrollIntoView({ block: "nearest" }); }
    list.addEventListener("click", function (e) { var li = e.target.closest("[data-k]"); if (li) choose(+li.getAttribute("data-k")); });
    list.addEventListener("mousemove", function (e) { var li = e.target.closest("[data-k]"); if (li && +li.getAttribute("data-k") !== sel) { sel = +li.getAttribute("data-k"); $$("[data-k]", list).forEach(function (x) { x.setAttribute("aria-selected", +x.getAttribute("data-k") === sel); }); } });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    $$("[data-palette-open]").forEach(function (b) { b.addEventListener("click", open); });
    document.addEventListener("keydown", function (e) {
      var typing = /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "");
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); dlg.open ? dlg.close() : open(); }
      else if (e.key === "/" && !typing && !dlg.open) { e.preventDefault(); open(); }
    });
  }

  /* ---------- menu page ---------- */
  function initMenuPage() {
    if (!isMenuPage) return;
    var wrap = $("[data-menu]"), status = $("[data-menu-status]"), q = $("[data-menu-q]"), sortSel = $("[data-menu-sort]"), chips = $$("[data-filter]"), nav = $("[data-cat-nav]");
    var meta = $("[data-menu-meta]");
    var dishes = ITEMS.filter(function (i) { return FOOD_CATS.indexOf(i.cat) > -1; }).length;
    if (meta) meta.innerHTML = "<li>" + dishes + " dishes</li><li>" + (ITEMS.length - dishes) + " drinks</li><li>" + SC.menu.length + " sections</li><li>Prices in USD</li><li>10% service charge</li>";
    nav.innerHTML = SC.menu.map(function (c) { return '<a href="#' + c.id + '" data-nav="' + c.id + '">' + esc(c.name) + "</a>"; }).join("");

    var params = new URLSearchParams(location.search);
    var state = { q: params.get("q") || "", tag: params.get("tag") || "all", sort: "menu" };
    q.value = state.q;
    function setChip() { chips.forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-filter") === state.tag); }); }
    setChip();

    function matches(i) {
      if (state.tag === "under15" && minPrice(i) >= 15) return false;
      if (state.tag !== "all" && state.tag !== "under15" && i.tags.indexOf(state.tag) === -1) return false;
      if (state.q) {
        var hay = norm(i.name + " " + i.desc + " " + i.catName + " " + i.tags.join(" "));
        return norm(state.q).split(/\s+/).every(function (t) { return hay.indexOf(t) > -1; });
      }
      return true;
    }
    function itemHtml(i) {
      var variants = i.variants && i.variants.length > 1 ? '<div class="variants">' + i.variants.map(function (v) { return "<span>" + esc(v.label) + " <b>" + money(v.price) + "</b></span>"; }).join("") + "</div>" : "";
      return '<article class="menu-item' + (i.img ? " has-img" : "") + '" id="' + i.id + '">' +
        (i.img ? '<button class="menu-item-thumb" type="button" data-qv="' + i.id + '" aria-label="View ' + (i.photo && i.photo.representative ? "sample " : "") + 'photo of ' + esc(i.name) + '"><img src="' + esc(i.img) + '" alt="" loading="lazy">' + (i.photo && i.photo.representative ? '<span class="thumb-sample" aria-hidden="true">Sample</span>' : "") + "</button>" : "") +
        "<h3>" + esc(i.name) + "</h3>" +
        '<span class="mi-price">' + (i.variants && i.variants.length > 1 ? money(minPrice(i)) + "+" : money(i.price)) + "</span>" +
        (i.desc ? '<p class="mi-desc">' + esc(i.desc) + "</p>" : "") +
        '<div class="mi-meta">' + variants + tagsHtml(i).replace('<div class="mi-meta">', "").replace(/<\/div>$/, "") + "</div>" +
        "</article>";
    }
    function render() {
      var total = 0, cats = [];
      SC.menu.forEach(function (c) {
        var list = ITEMS.filter(function (i) { return i.cat === c.id && matches(i); });
        if (state.sort === "price-asc") list.sort(function (a, b) { return minPrice(a) - minPrice(b); });
        if (state.sort === "price-desc") list.sort(function (a, b) { return minPrice(b) - minPrice(a); });
        if (state.sort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
        total += list.length;
        if (list.length) cats.push({ c: c, list: list });
      });
      var filtered = state.q || state.tag !== "all";
      status.textContent = filtered ? total + (total === 1 ? " match" : " matches") + (state.q ? " for “" + state.q + "”" : "") : "Showing all " + total + " dishes & drinks";
      $$("a", nav).forEach(function (a) { var id = a.getAttribute("data-nav"); a.hidden = !cats.some(function (x) { return x.c.id === id; }); });
      wrap.innerHTML = cats.length ? cats.map(function (x) {
        return '<section class="menu-cat" id="' + x.c.id + '" aria-labelledby="h-' + x.c.id + '"><div class="menu-cat-head"><h2 id="h-' + x.c.id + '">' + esc(x.c.name) + "</h2>" + (x.c.note ? "<p>" + esc(x.c.note) + "</p>" : "<p>" + x.list.length + (FOOD_CATS.indexOf(x.c.id) > -1 ? (x.list.length === 1 ? " dish" : " dishes") : (x.list.length === 1 ? " drink" : " drinks")) + "</p>") + '</div><div class="menu-items">' + x.list.map(itemHtml).join("") + "</div></section>";
      }).join("") : '<div class="empty-state"><h2>No matches</h2><p>Nothing on the menu matches that. Try “shrimp”, “steak” or “coconut”.</p><button class="btn btn-accent" type="button" data-clear>Clear search &amp; filters</button></div>';
      var url = new URL(location.href);
      state.q ? url.searchParams.set("q", state.q) : url.searchParams.delete("q");
      state.tag !== "all" ? url.searchParams.set("tag", state.tag) : url.searchParams.delete("tag");
      history.replaceState(null, "", url.pathname + url.search + location.hash);
      spy();
    }
    var t = null;
    q.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { state.q = q.value.trim(); render(); }, 120); });
    sortSel.addEventListener("change", function () { state.sort = sortSel.value; render(); });
    chips.forEach(function (c) { c.addEventListener("click", function () { state.tag = c.getAttribute("data-filter"); setChip(); render(); }); });
    wrap.addEventListener("click", function (e) {
      if (e.target.closest("[data-clear]")) { state.q = ""; state.tag = "all"; q.value = ""; setChip(); render(); q.focus(); return; }
      var b = e.target.closest("[data-qv]");
      if (b) { var it = ITEMS.filter(function (x) { return x.id === b.getAttribute("data-qv"); })[0]; if (it) itemQuickView(it); }
    });

    var io = null;
    function spy() {
      if (io) io.disconnect();
      if (!("IntersectionObserver" in window)) return;
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          $$("a", nav).forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("data-nav") === e.target.id); });
          var act = $("a.is-active", nav);
          if (act) nav.scrollTo({ left: act.offsetLeft - 16, behavior: reduceMotion ? "auto" : "smooth" });
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      $$(".menu-cat", wrap).forEach(function (s) { io.observe(s); });
    }

    function reveal(id) {
      if (!id) return;
      var el = document.getElementById(id);
      if (!el) { state.q = ""; state.tag = "all"; q.value = ""; setChip(); render(); el = document.getElementById(id); }
      if (!el) return;
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      if (el.classList.contains("menu-item")) { el.classList.remove("is-flash"); void el.offsetWidth; el.classList.add("is-flash"); }
      history.replaceState(null, "", location.pathname + location.search + "#" + id);
    }
    window.SCMenu = { reveal: reveal };
    render();
    if (location.hash) setTimeout(function () { reveal(decodeURIComponent(location.hash.slice(1))); }, 60);
    window.addEventListener("hashchange", function () { reveal(decodeURIComponent(location.hash.slice(1))); });
  }

  /* ---------- boot ---------- */
  function boot() {
    initHeader();
    initClock();
    initHours();
    initTicker();
    initStats();
    initSpecials();
    initCarousel();
    initSectionsGrid();
    initIsland();
    initGallery();
    initMisc();
    initReserve();
    initSignup();
    initPalette();
    initMenuPage();
    initReveal();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
