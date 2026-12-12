(function () {
  "use strict";

  var TRIPS = window.TRIPS || [];
  var ORDER = ["hk", "sh", "tyo", "aus"];
  TRIPS.sort(function (a, b) { return ORDER.indexOf(a.id) - ORDER.indexOf(b.id); });
  var byId = {};
  TRIPS.forEach(function (t) { byId[t.id] = t; });

  var INTERESTS = [
    { key: "malls", label: "Malls" },
    { key: "creative", label: "Creative and culture spaces" },
    { key: "gaming", label: "Gaming and comics" },
    { key: "disney", label: "Disney and cartoons" }
  ];
  var KIND = { see: "See", shop: "Shop", play: "Play", eat: "Eat", night: "Evening", move: "Getting there" };
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DEPART = new Date("2027-06-05T00:00:00+08:00");

  /* ---------- storage ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("gg:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("gg:" + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- helpers ---------- */
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k === "text") el.textContent = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else if (k === "style") el.setAttribute("style", v);
      else el.setAttribute(k, v === true ? "" : v);
    });
    (kids || []).forEach(function (c) { if (c !== null && c !== undefined) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return "S$" + (Math.round(n / 10) * 10).toLocaleString("en-SG"); }
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  /* ---------- Wikipedia photos ---------- */
  var wikiCache = store.get("wiki", {});
  var wikiQueue = {};
  function wiki(title) {
    if (wikiCache[title] !== undefined) return Promise.resolve(wikiCache[title]);
    if (wikiQueue[title]) return wikiQueue[title];
    var url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title.replace(/ /g, "_"));
    wikiQueue[title] = fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      var out = null;
      if (d && d.thumbnail && !/\.svg/i.test(d.thumbnail.source)) {
        var big = d.thumbnail.source;
        if (d.originalimage && d.originalimage.width >= 1280) big = big.replace(/\/\d+px-/, "/1280px-");
        else if (d.originalimage) big = d.originalimage.source;
        out = { thumb: d.thumbnail.source, big: big, page: d.content_urls && d.content_urls.desktop ? d.content_urls.desktop.page : "https://en.wikipedia.org/wiki/" + encodeURIComponent(title) };
      }
      wikiCache[title] = out; store.set("wiki", wikiCache); return out;
    }).catch(function () { return null; });
    return wikiQueue[title];
  }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); loadThumb(e.target); } });
  }, { rootMargin: "200px" }) : null;
  function loadThumb(el) {
    wiki(el.dataset.wiki).then(function (d) {
      if (!d) { var card = el.closest(".card"); if (card) { card.classList.add("noimg"); el.remove(); } return; }
      el.style.backgroundImage = "url('" + d.thumb + "')";
      el.href = d.page; el.setAttribute("aria-label", "Photo from Wikipedia: " + el.dataset.wiki);
    });
  }
  function lazyThumb(el) { if (io) io.observe(el); else loadThumb(el); }

  /* ---------- scoring ---------- */
  function estimate(t, tier, nights) {
    var b = t.budget, days = nights + 1;
    var parts = {
      flights: b.flights,
      hotel: nights * b.hotel[tier] / 2,
      daily: days * b.daily,
      tickets: b.tickets
    };
    parts.total = parts.flights + parts.hotel + parts.daily + parts.tickets;
    return parts;
  }
  var costs = TRIPS.map(function (t) { return estimate(t, "mid", 6).total; });
  var costMin = Math.min.apply(null, costs), costMax = Math.max.apply(null, costs);

  var weights = store.get("weights", { malls: 3, creative: 3, gaming: 3, disney: 3, flight: 1, cost: 1 });
  function score(t) {
    var sum = 0, wsum = 0;
    INTERESTS.forEach(function (i) { sum += weights[i.key] * t.fit[i.key] / 5; wsum += weights[i.key]; });
    sum += weights.flight * Math.max(0, Math.min(1, (8 - t.flight.hours) / 4)); wsum += weights.flight;
    var c = estimate(t, "mid", 6).total;
    sum += weights.cost * ((costMax - c) / (costMax - costMin || 1)); wsum += weights.cost;
    return wsum ? Math.round(100 * sum / wsum) : 0;
  }

  /* ---------- nav ---------- */
  function renderNav(active) {
    var nav = document.getElementById("topnav");
    nav.innerHTML = "";
    nav.appendChild(h("a", { href: "#/", "aria-current": active === "home" ? "page" : null, text: "Compare" }));
    TRIPS.forEach(function (t) {
      nav.appendChild(h("a", { href: "#/" + t.id, "aria-current": active === t.id ? "page" : null, text: t.name }));
    });
  }

  /* ---------- split-flap ---------- */
  var FLAP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  function flapText(el, text, delay) {
    text = String(text).toUpperCase();
    if (REDUCED) { el.textContent = text; return; }
    el.textContent = "";
    el.setAttribute("aria-label", text);
    var spans = [];
    for (var i = 0; i < text.length; i++) {
      var s = h("span", { class: "flap", "aria-hidden": "true" });
      s.textContent = text[i] === " " ? " " : FLAP[Math.floor(Math.random() * FLAP.length)];
      el.appendChild(s); spans.push(s);
    }
    var start = performance.now() + (delay || 0);
    function tick(now) {
      var done = true;
      spans.forEach(function (s, i) {
        var settle = start + 260 + i * 38;
        if (text[i] === " ") return;
        if (now < settle) { done = false; if (now > start) s.textContent = FLAP[Math.floor(Math.random() * FLAP.length)]; }
        else s.textContent = text[i];
      });
      if (!done) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- home ---------- */
  var boardAnimated = false;
  function renderHome(main) {
    renderNav("home");
    var pick = store.get("pick", null);
    var days = Math.ceil((DEPART - new Date()) / 86400000);

    var board = h("section", { class: "board", "aria-labelledby": "board-title" });
    board.appendChild(h("div", { class: "board-head" }, [
      h("div", null, [
        h("h1", { id: "board-title", text: "Four getaways. One pick." }),
        h("p", { class: "board-sub", text: "A week in the June 2027 holidays, leaving on or after 5 June, planned four ways. Tap a destination to see every day, hotel and meal." })
      ]),
      h("div", { class: "board-clock" }, days > 0 ? [h("strong", { text: String(days) }), "days until we can fly (5 June)"] : [h("strong", { text: "Go" }), "Time to fly"])
    ]));
    board.appendChild(h("div", { class: "board-legend", "aria-hidden": "true" }, [
      h("span", { class: "hide-m", text: "Code" }), h("span", { text: "Destination" }), h("span", { class: "hide-m", text: "Suggested dates" }),
      h("span", { class: "hide-m", text: "Flight" }), h("span", { text: "Fit" }), h("span", { text: "Status" }), h("span", { class: "hide-m" })
    ]));
    var list = h("ol", { class: "rows", id: "rows" });
    board.appendChild(list);
    main.appendChild(board);

    function drawRows(animate) {
      var first = {};
      Array.prototype.forEach.call(list.children, function (li) { first[li.dataset.id] = li.getBoundingClientRect().top; });
      var ranked = TRIPS.slice().sort(function (a, b) { return score(b) - score(a); });
      list.innerHTML = "";
      ranked.forEach(function (t, idx) {
        var s = score(t);
        var status = pick === t.id ? "Our pick" : idx === 0 ? "Best fit" : "On time";
        var a = h("a", { class: "row", href: "#/" + t.id, style: "--c:" + t.color, "aria-label": t.name + ", " + t.dates + ", fit " + s + " percent, " + status });
        var cells = [
          h("span", { class: "cell hide-m" }), h("span", { class: "cell dest" }), h("span", { class: "cell small hide-m" }),
          h("span", { class: "cell small hide-m" }), h("span", { class: "cell" }),
          h("span", { class: "cell status" + (pick === t.id ? " pick" : idx === 0 ? " go" : "") }),
          h("span", { class: "chev hide-m", "aria-hidden": "true", text: ">" })
        ];
        cells.forEach(function (c) { a.appendChild(c); });
        var texts = [t.code, (t.boardName || t.name), t.dateShort, Math.round(t.flight.hours) + "H", s + "%", status];
        texts.forEach(function (txt, i) {
          if (animate) flapText(cells[i], txt, idx * 120);
          else cells[i].textContent = txt.toUpperCase();
        });
        var li = h("li", { "data-id": t.id }, [a]);
        list.appendChild(li);
      });
      if (!REDUCED && Object.keys(first).length) {
        Array.prototype.forEach.call(list.children, function (li) {
          var dy = first[li.dataset.id] - li.getBoundingClientRect().top;
          if (dy) li.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" });
        });
      }
    }
    drawRows(!boardAnimated);
    boardAnimated = true;

    /* tuner */
    var tune = h("section", { class: "section", "aria-labelledby": "tune-title" }, [
      h("h2", { id: "tune-title", text: "Tune the board to us" }),
      h("p", { class: "lede", text: "Slide what matters more or less. The board re-ranks as you go; the fit score is just our rough read of each place, not gospel." })
    ]);
    var grid = h("div", { class: "tuner" });
    var sliders = INTERESTS.concat([
      { key: "flight", label: "Shorter flight", hint: "From 4 hours (Hong Kong) to 8 (Australia)" },
      { key: "cost", label: "Lower cost", hint: "Mid-range hotels, 7 days, per person" }
    ]);
    var words = ["Skip", "Meh", "Nice", "Want", "Love", "Must"];
    sliders.forEach(function (s) {
      var id = "w-" + s.key;
      var out = h("output", { for: id, text: words[weights[s.key]] });
      var input = h("input", { type: "range", id: id, min: 0, max: 5, step: 1, value: weights[s.key], "aria-valuetext": words[weights[s.key]],
        oninput: function (e) {
          weights[s.key] = +e.target.value; out.textContent = words[weights[s.key]];
          e.target.setAttribute("aria-valuetext", words[weights[s.key]]);
          store.set("weights", weights); drawRows(false);
        } });
      grid.appendChild(h("div", { class: "slider" }, [h("label", { for: id, text: s.label }), out, input, s.hint ? h("small", { text: s.hint }) : null]));
    });
    tune.appendChild(grid);
    main.appendChild(tune);

    /* compare */
    var cmp = h("section", { class: "section", "aria-labelledby": "cmp-title" }, [
      h("h2", { id: "cmp-title", text: "Side by side" }),
      h("p", { class: "lede", text: "The same week, four ways. Budget is a planning estimate per person with mid-range hotels, before shopping." })
    ]);
    var table = h("table", { class: "compare" });
    var thead = h("thead"), trh = h("tr", null, [h("th", { scope: "col" }, [h("span", { class: "sr", text: "" })])]);
    TRIPS.forEach(function (t) { trh.appendChild(h("th", { scope: "col", style: "--c:" + t.color }, [h("a", { href: "#/" + t.id, text: t.name })])); });
    thead.appendChild(trh); table.appendChild(thead);
    var tb = h("tbody");
    function row(label, fn) {
      var tr = h("tr", null, [h("th", { scope: "row", text: label })]);
      TRIPS.forEach(function (t) { var td = h("td", { style: "--c:" + t.color }); var v = fn(t); if (typeof v === "string") td.textContent = v; else td.appendChild(v); tr.appendChild(td); });
      tb.appendChild(tr);
    }
    row("Suggested dates", function (t) { return t.dates; });
    row("Flight", function (t) { return t.flight.text; });
    row("Only in 2027", function (t) { return t.onlyNow[0]; });
    INTERESTS.forEach(function (i) {
      row(i.label, function (t) {
        var d = h("span", { class: "dots", role: "img", "aria-label": t.fit[i.key] + " out of 5" });
        for (var k = 1; k <= 5; k++) d.appendChild(h("i", { class: k <= t.fit[i.key] ? "on" : "" }));
        return d;
      });
    });
    row("June weather", function (t) { return t.weatherShort; });
    row("Entry", function (t) { return t.entryShort; });
    row("Rough budget", function (t) { var e = estimate(t, "mid", 6).total; return "About " + money(e * .9) + " to " + money(e * 1.1); });
    table.appendChild(tb);
    cmp.appendChild(h("div", { class: "compare-wrap" }, [table]));
    main.appendChild(cmp);

    if (pick && byId[pick]) {
      var p = byId[pick];
      main.appendChild(h("section", { class: "pick" }, [
        h("h2", { text: "Our pick: " + p.name }),
        h("p", { text: "Chosen on this device. Open the plan to start booking, or change your mind any time." }),
        h("div", { class: "btn-row" }, [
          h("a", { class: "btn", href: "#/" + p.id, text: "Open the " + p.name + " plan" }),
          h("button", { class: "btn ghost", type: "button", text: "Clear the pick", onclick: function () { store.set("pick", null); toast("Pick cleared"); route(); } })
        ])
      ]));
    }
  }

  /* ---------- trip page ---------- */
  var map, layer;
  function renderTrip(main, t) {
    renderNav(t.id);
    document.title = t.name + ": The Great Getaway";
    var wrap = h("article", { class: "trip", style: "--c:" + t.color });
    main.appendChild(wrap);

    /* hero */
    var img = h("div", { class: "img", role: "img", "aria-label": "Photo of " + t.hero });
    var hero = h("section", { class: "hero" }, [img, h("div", { class: "hero-inner" }, [
      h("span", { class: "code", text: t.code }),
      h("h1", { text: t.name }),
      h("p", { class: "zh", lang: "zh", text: t.nameZh }),
      h("p", { class: "tagline", text: t.tagline })
    ])]);
    wrap.appendChild(hero);
    wiki(t.hero).then(function (d) {
      if (!d) return;
      var pre = new Image();
      pre.onload = function () { img.style.backgroundImage = "url('" + d.big + "')"; img.classList.add("loaded"); };
      pre.src = d.big;
      hero.appendChild(h("a", { class: "photo-credit", href: d.page, target: "_blank", rel: "noopener", text: "Photo: Wikipedia" }));
    });

    /* facts */
    var facts = h("div", { class: "facts" });
    [["When", t.dates], ["Flight", t.flight.text], ["Weather", t.weather], ["Entry", t.entry], ["Money and apps", t.money], ["Where to stay", t.base]].forEach(function (f) {
      facts.appendChild(h("div", { class: "fact" }, [h("h3", { text: f[0] }), h("p", { text: f[1] })]));
    });
    wrap.appendChild(facts);

    wrap.appendChild(h("section", { class: "why" }, [
      h("div", null, [h("h2", { text: "Why these dates" }), h("p", { text: t.why, style: "margin-top:12px" })]),
      h("div", null, [h("h3", { text: "Only in June 2027", style: "margin-bottom:10px" }), h("ul", { class: "only" }, t.onlyNow.map(function (o) { return h("li", { text: o }); }))])
    ]));

    /* itinerary */
    var sec = h("section", { class: "section", "aria-labelledby": "plan-title" }, [
      h("h2", { id: "plan-title", text: "Day by day" }),
      h("p", { class: "lede", text: "Tap a day to move the map. Tap a stop to find it. Heart anything you'd love to keep." })
    ]);
    wrap.appendChild(sec);
    var allDays = t.days.concat([t.day8]);
    var dayIdx = 0, filter = null;
    var daybar = h("div", { class: "daybar", role: "tablist", "aria-label": "Days" });
    allDays.forEach(function (d, i) {
      daybar.appendChild(h("button", { type: "button", role: "tab", class: i === 7 ? "extra" : "", "aria-selected": i === 0 ? "true" : "false", id: "tab-" + i,
        text: i === 7 ? "Day 8 (optional)" : "Day " + (i + 1),
        onclick: function () { dayIdx = i; Array.prototype.forEach.call(daybar.children, function (b, j) { b.setAttribute("aria-selected", j === i ? "true" : "false"); }); drawDay(); } }));
    });
    sec.appendChild(daybar);

    var filters = h("div", { class: "filters" }, [h("span", { text: "Highlight:" })]);
    INTERESTS.forEach(function (i) {
      filters.appendChild(h("button", { type: "button", class: "chip", "aria-pressed": "false", text: i.label,
        onclick: function (e) {
          filter = filter === i.key ? null : i.key;
          Array.prototype.forEach.call(filters.querySelectorAll(".chip"), function (c) { c.setAttribute("aria-pressed", "false"); });
          if (filter) e.currentTarget.setAttribute("aria-pressed", "true");
          applyFilter();
        } }));
    });
    sec.appendChild(filters);

    var plan = h("div", { class: "plan" });
    var col = h("div", { role: "tabpanel", "aria-live": "polite" });
    var mapEl = h("div", { class: "map", id: "map", role: "region", "aria-label": "Map of the day's stops" });
    plan.appendChild(col); plan.appendChild(mapEl);
    sec.appendChild(plan);

    if (map) { map.remove(); map = null; }
    var hasMap = typeof L !== "undefined";
    if (hasMap) {
      var first = t.days[0].items.filter(function (x) { return x.ll; })[0];
      map = L.map(mapEl, { scrollWheelZoom: false, attributionControl: true, tap: false }).setView(first ? first.ll : [0, 0], 13);
      var osm = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
      var tiles = L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        maxZoom: 19, subdomains: "abcd", attribution: osm + ' &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }).addTo(map);
      var tileErrors = 0, switched = false;
      tiles.on("tileerror", function () {
        if (switched || ++tileErrors < 3) return;
        switched = true; map.removeLayer(tiles);
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: osm }).addTo(map);
      });
      layer = L.layerGroup().addTo(map);
      var refit = function () { if (map) map.invalidateSize(); };
      window.addEventListener("resize", refit);
      window.addEventListener("load", refit);
      if ("ResizeObserver" in window) new ResizeObserver(refit).observe(mapEl);
    } else {
      mapEl.textContent = "The map could not load. Check the connection and refresh.";
    }

    var hearts = store.get("hearts", {});
    var markers = [];
    function icon(n, cls) {
      return L.divIcon({ className: "", html: '<div class="mk ' + (cls || "") + '" style="--c:' + t.color + ';width:30px;height:30px;line-height:24px">' + n + "</div>", iconSize: [30, 30], iconAnchor: [15, 15] });
    }
    function focusStop(i) {
      Array.prototype.forEach.call(col.querySelectorAll(".stop"), function (s, j) { s.classList.toggle("active", j === i); });
      if (map && markers[i]) { map.panTo(markers[i].getLatLng()); markers[i].openPopup(); }
    }
    function drawDay() {
      var d = allDays[dayIdx];
      col.innerHTML = "";
      col.setAttribute("aria-labelledby", "tab-" + dayIdx);
      col.appendChild(h("h3", { class: "day-title", text: (dayIdx === 7 ? "" : "Day " + (dayIdx + 1) + ": ") + d.title }));
      col.appendChild(h("p", { class: "day-area", text: d.area }));
      var ol = h("ol", { class: "stops" });
      markers = [];
      if (layer) layer.clearLayers();
      d.items.forEach(function (it, i) {
        var hk = t.id + "|" + it.n;
        var heart = h("button", { type: "button", class: "heart", "aria-pressed": hearts[hk] ? "true" : "false", "aria-label": "Love " + it.n,
          html: '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21s-7.5-4.6-9.5-9.2C1 8.4 3.2 5 6.6 5c2 0 3.6 1.1 4.4 2.6h2C13.8 6.1 15.4 5 17.4 5 20.8 5 23 8.4 21.5 11.8 19.5 16.4 12 21 12 21z"/></svg> ' + (hearts[hk] ? "Loved" : "Love"),
          onclick: function (e) {
            e.stopPropagation();
            if (hearts[hk]) delete hearts[hk]; else hearts[hk] = 1;
            store.set("hearts", hearts);
            var on = !!hearts[hk];
            e.currentTarget.setAttribute("aria-pressed", on ? "true" : "false");
            e.currentTarget.lastChild.textContent = on ? " Loved" : " Love";
            updateLoved();
          } });
        var meta = h("div", { class: "meta" }, [h("b", { text: it.t }), h("span", { text: KIND[it.k] || "" })].concat(
          (it.tags || []).map(function (g) { var lab = INTERESTS.filter(function (x) { return x.key === g; })[0]; return h("span", { class: "tag", text: lab ? lab.label.split(" ")[0] : g }); })
        ).concat([heart]));
        var body = h("div", { class: "body" }, [meta, h("h4", { text: it.n }), h("p", { text: it.d }), it.book ? h("p", { class: "book", text: it.book }) : null]);
        var card = h("div", { class: "card" + (it.w ? "" : " noimg") }, [body]);
        if (it.w) {
          var th = h("a", { class: "thumb", "data-wiki": it.w, target: "_blank", rel: "noopener", tabindex: "-1" });
          card.appendChild(th); lazyThumb(th);
        }
        var li = h("li", { class: "stop", "data-tags": (it.tags || []).join(" ") }, [
          h("button", { type: "button", class: "pin", "aria-label": "Show stop " + (i + 1) + " on the map", text: String(i + 1), onclick: function () { focusStop(i); } }),
          card
        ]);
        ol.appendChild(li);
        if (map && it.ll) {
          var m = L.marker(it.ll, { icon: icon(i + 1), title: it.n, keyboard: false })
            .bindPopup("<b>" + esc(it.n) + "</b><br>" + esc(it.t) + " &nbsp; <a target='_blank' rel='noopener' href='https://www.google.com/maps/search/?api=1&query=" + it.ll[0] + "," + it.ll[1] + "'>Directions</a>");
          m.on("click", function () { Array.prototype.forEach.call(col.querySelectorAll(".stop"), function (s, j) { s.classList.toggle("active", j === i); }); });
          m.addTo(layer); markers[i] = m;
        }
      });
      col.appendChild(ol);
      var gm = d.items.filter(function (x) { return x.ll; }).map(function (x) { return x.ll.join(","); });
      if (gm.length > 1) col.appendChild(h("p", { class: "daylink" }, [h("a", { href: "https://www.google.com/maps/dir/" + gm.slice(0, 10).join("/"), target: "_blank", rel: "noopener", text: "Open this day's route in Google Maps" })]));
      if (map) {
        var pts = d.items.filter(function (x) { return x.ll; }).map(function (x) { return x.ll; });
        if (pts.length > 1) L.polyline(pts, { color: t.color, weight: 3, opacity: .55, dashArray: "6 8" }).addTo(layer);
        var fit = function () { map.invalidateSize(); if (pts.length) map.fitBounds(pts, { padding: [40, 40], maxZoom: 15 }); };
        fit(); setTimeout(fit, 250);
      }
      applyFilter();
    }
    function applyFilter() {
      Array.prototype.forEach.call(col.querySelectorAll(".stop"), function (s) {
        s.classList.toggle("dim", !!filter && (" " + s.dataset.tags + " ").indexOf(" " + filter + " ") < 0);
      });
    }

    /* hotels */
    var tier = store.get("tier", "mid");
    var hs = h("section", { class: "section", "aria-labelledby": "stay-title" }, [
      h("h2", { id: "stay-title", text: "Where to stay" }),
      h("p", { class: "lede", text: "Two picks per budget. Prices are rough June rates for a room for two, per night, in Singapore dollars." })
    ]);
    var tiers = h("div", { class: "tiers", role: "group", "aria-label": "Hotel budget" });
    var hotelGrid = h("div", { class: "hotels" });
    [["budget", "Budget"], ["mid", "Mid-range"], ["upscale", "Splurge"]].forEach(function (x) {
      tiers.appendChild(h("button", { type: "button", "aria-pressed": tier === x[0] ? "true" : "false", text: x[1], "data-tier": x[0],
        onclick: function () { tier = x[0]; store.set("tier", tier); Array.prototype.forEach.call(tiers.children, function (b) { b.setAttribute("aria-pressed", b.dataset.tier === tier ? "true" : "false"); }); drawHotels(); drawBudget(); } }));
    });
    hs.appendChild(tiers); hs.appendChild(hotelGrid);
    wrap.appendChild(hs);
    function drawHotels() {
      hotelGrid.innerHTML = "";
      t.hotels[tier].forEach(function (ht) {
        hotelGrid.appendChild(h("div", { class: "hotel" }, [
          h("h3", { text: ht.n }), h("div", { class: "area", text: ht.area }),
          h("div", { class: "price", text: ht.price }), h("p", { text: ht.why }),
          map ? h("button", { type: "button", class: "linkbtn", text: "Show on the map", onclick: function () {
            L.marker(ht.ll, { icon: icon("H", "hotel"), title: ht.n }).bindPopup("<b>" + esc(ht.n) + "</b><br>" + esc(ht.area)).addTo(layer).openPopup();
            map.setView(ht.ll, 14); mapEl.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
          } }) : null
        ]));
      });
    }

    /* dining */
    var ds = h("section", { class: "section", "aria-labelledby": "eat-title" }, [
      h("h2", { id: "eat-title", text: "Where to eat" }),
      h("p", { class: "lede", text: "Local icons, themed cafés, and one or two dinners to dress up for." })
    ]);
    var dg = h("div", { class: "dining" });
    [["local", "Local icons"], ["themed", "Themed and character cafés"], ["special", "Special dinners"]].forEach(function (x) {
      dg.appendChild(h("div", null, [h("h3", { text: x[1] }), h("ul", null, t.dining[x[0]].map(function (r) { return h("li", null, [h("b", { text: r.n }), h("span", { text: r.d })]); }))]));
    });
    ds.appendChild(dg);
    wrap.appendChild(ds);

    /* book ahead + budget */
    var checks = store.get("checks:" + t.id, {});
    var two = h("section", { class: "section twocol" });
    var left = h("div", null, [h("h2", { text: "Book these early" }), h("p", { class: "lede", style: "margin-top:10px", text: "Tick them off as we go. Ticks are saved on this device." })]);
    var ul = h("ul", { class: "checks" });
    t.bookAhead.forEach(function (b, i) {
      var id = "ck-" + t.id + "-" + i;
      var input = h("input", { type: "checkbox", id: id, onchange: function (e) { checks[i] = e.target.checked; store.set("checks:" + t.id, checks); } });
      input.checked = !!checks[i];
      ul.appendChild(h("li", null, [h("label", { for: id }, [input, h("span", { text: b })])]));
    });
    left.appendChild(ul);
    var right = h("div", null, [h("h2", { text: "What it might cost" })]);
    var budgetBox = h("div", { class: "budget" });
    right.appendChild(budgetBox);
    two.appendChild(left); two.appendChild(right);
    wrap.appendChild(two);
    var extraNight = store.get("extra:" + t.id, false);
    function drawBudget() {
      var nights = extraNight ? 7 : 6;
      var e = estimate(t, tier, nights);
      budgetBox.innerHTML = "";
      budgetBox.appendChild(h("div", { text: "Per person, " + (nights + 1) + " days, " + ({ budget: "budget", mid: "mid-range", upscale: "splurge" })[tier] + " hotels" }));
      budgetBox.appendChild(h("div", { class: "total", text: money(e.total) }));
      var cb = h("input", { type: "checkbox", id: "x8-" + t.id, onchange: function (ev) { extraNight = ev.target.checked; store.set("extra:" + t.id, extraNight); drawBudget(); } });
      cb.checked = extraNight;
      budgetBox.appendChild(h("div", { class: "row2" }, [h("label", { for: "x8-" + t.id, style: "display:flex;gap:8px;align-items:center;cursor:pointer" }, [cb, "Add the optional Day 8"])]));
      var tb2 = h("table");
      [["Return flights", e.flights], ["Hotel (half a room)", e.hotel], ["Food and local transport", e.daily], ["Tickets and entry", e.tickets]].forEach(function (r) {
        tb2.appendChild(h("tr", null, [h("td", { text: r[0] }), h("td", { text: money(r[1]) })]));
      });
      budgetBox.appendChild(tb2);
      budgetBox.appendChild(h("small", { text: "A planning guide only: fares and room rates move a lot, and shopping is not included. Hotel tier follows the Where to stay switch." }));
    }

    /* pick */
    var pick = store.get("pick", null);
    var loved = h("p", { class: "loved" });
    function updateLoved() {
      var n = Object.keys(hearts).filter(function (k) { return k.indexOf(t.id + "|") === 0; }).length;
      loved.textContent = n ? "You've loved " + n + " stop" + (n === 1 ? "" : "s") + " on this trip." : "";
    }
    var msg = "I pick " + t.name + " for our June 2027 getaway! " + location.href.split("#")[0] + "#/" + t.id;
    var pickSec = h("section", { class: "pick", style: "--c:" + t.color }, [
      h("h2", { text: pick === t.id ? "This is our pick" : "Is this the one?" }),
      loved,
      h("p", { text: pick === t.id ? "Saved on this device. Send it over so we can start booking." : "Choose it here, then send the news on WhatsApp." }),
      h("div", { class: "btn-row" }, [
        pick === t.id ? null : h("button", { type: "button", class: "btn", text: "Choose " + t.name, onclick: function () { store.set("pick", t.id); toast("Chosen: " + t.name); route(); } }),
        h("a", { class: "btn" + (pick === t.id ? "" : " ghost"), href: "https://wa.me/?text=" + encodeURIComponent(msg), target: "_blank", rel: "noopener", text: "Send on WhatsApp" }),
        h("a", { class: "btn ghost", href: "#/", text: "Back to all four" })
      ])
    ]);
    wrap.appendChild(pickSec);

    /* sources */
    wrap.appendChild(h("section", { class: "section sources" }, [
      h("h3", { text: "Checked against" }),
      h("ul", null, t.sources.map(function (s) { return h("li", null, [h("a", { href: s.u, target: "_blank", rel: "noopener", text: s.t })]); }))
    ]));

    drawDay(); drawHotels(); drawBudget(); updateLoved();
  }

  /* ---------- router ---------- */
  function route() {
    var main = document.getElementById("main");
    var id = (location.hash || "#/").replace(/^#\/?/, "");
    main.innerHTML = "";
    if (byId[id]) renderTrip(main, byId[id]);
    else { document.title = "The Great Getaway: June 2027"; renderHome(main); }
    window.scrollTo(0, 0);
    if (document.activeElement && document.activeElement !== document.body && !main.contains(document.activeElement)) main.focus({ preventScroll: true });
  }
  window.addEventListener("hashchange", route);
  route();
})();
