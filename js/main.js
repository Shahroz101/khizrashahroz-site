(function () {
  "use strict";

  /* Back to top button */
  var toTop = document.querySelector("[data-to-top]");
  if (toTop) {
    var setTop = function () { toTop.classList.toggle("is-on", window.scrollY > 900); };
    window.addEventListener("scroll", setTop, { passive: true });
    setTop();
  }

  /* Side menu */
  var hamburger = document.querySelector("[data-hamburger]");
  var drawer = document.querySelector("[data-drawer]");
  var drawerClose = document.querySelector("[data-drawer-close]");

  if (hamburger && drawer) {
    var lastFocused = null;
    var focusableSelector = "a[href], button:not([disabled])";
    var closeTimer = null;

    var openDrawer = function () {
      if (closeTimer) { window.clearTimeout(closeTimer); closeTimer = null; }
      lastFocused = document.activeElement;
      drawer.classList.add("is-open");
      // Force layout with display:block applied before the transform
      // transition starts, otherwise the panel just appears with no slide.
      drawer.getBoundingClientRect();
      requestAnimationFrame(function () {
        drawer.setAttribute("data-open", "true");
      });
      hamburger.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-open");
      var first = drawer.querySelector(focusableSelector);
      if (first) first.focus();
      document.addEventListener("keydown", onKeydown);
    };

    var closeDrawer = function () {
      drawer.setAttribute("data-open", "false");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
      document.removeEventListener("keydown", onKeydown);
      if (lastFocused) lastFocused.focus();
      closeTimer = window.setTimeout(function () {
        drawer.classList.remove("is-open");
      }, 320);
    };

    var onKeydown = function (e) {
      if (e.key === "Escape") { closeDrawer(); return; }
      if (e.key === "Tab") {
        var focusables = Array.prototype.slice.call(drawer.querySelectorAll(focusableSelector));
        if (!focusables.length) return;
        var firstEl = focusables[0];
        var lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
      }
    };

    hamburger.addEventListener("click", function () {
      if (drawer.getAttribute("data-open") === "true") closeDrawer(); else openDrawer();
    });
    drawer.addEventListener("click", function (e) { if (e.target === drawer) closeDrawer(); });
    if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
    drawer.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeDrawer); });
  }

  /* Article contents: open beside the text on wide screens, and mark the current heading */
  var toc = document.querySelector("[data-toc]");
  if (toc) {
    var wide = window.matchMedia("(min-width: 1120px)");
    var syncToc = function () { toc.open = wide.matches; };
    syncToc();
    if (wide.addEventListener) wide.addEventListener("change", syncToc);
    var links = Array.prototype.slice.call(toc.querySelectorAll("a"));
    var heads = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
    var here = -1, ticking = false;
    var mark = function () {
      ticking = false;
      var now = -1;
      for (var i = 0; i < heads.length; i++) {
        if (heads[i] && heads[i].getBoundingClientRect().top < 160) now = i; else break;
      }
      if (now === here) return;
      if (links[here]) links[here].classList.remove("is-here");
      here = now;
      if (links[here]) {
        links[here].classList.add("is-here");
        if (wide.matches) toc.scrollTop = links[here].offsetTop - toc.clientHeight / 2;
      }
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(mark); }
    }, { passive: true });
    mark();
    links.forEach(function (a) { a.addEventListener("click", function () { if (!wide.matches) toc.open = false; }); });
  }

  /* Header menus */
  var subs = Array.prototype.slice.call(document.querySelectorAll("[data-sub]"));
  var closeSubs = function (except) {
    subs.forEach(function (b) { if (b !== except) b.setAttribute("aria-expanded", "false"); });
  };
  subs.forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      closeSubs(b);
      b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") === "true" ? "false" : "true");
    });
  });
  if (subs.length) {
    document.addEventListener("click", function () { closeSubs(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSubs(); });
  }

  /* Long lists: twelve at a time */
  var list = document.querySelector("[data-more]");
  if (list) {
    var items = Array.prototype.slice.call(list.children);
    var step = 12, shownCount = step;
    var apply = function () { items.forEach(function (el, i) { el.hidden = i >= shownCount; }); };
    apply();
    list.classList.add("is-ready");
    if (items.length > step) {
      var more = document.createElement("button");
      more.type = "button";
      more.className = "btn-primary rows-more";
      more.textContent = "Show more ideas";
      list.insertAdjacentElement("afterend", more);
      more.addEventListener("click", function () {
        var next = items[shownCount];
        shownCount += step;
        apply();
        if (shownCount >= items.length) more.remove();
        var link = next && next.querySelector("h3 a");
        if (link) link.focus({ preventScroll: true });
      });
    }
  }

  /* Site search (client-side, against the build-time index) */
  var searchPage = document.querySelector("[data-search-page]");
  if (searchPage) {
    var input = document.getElementById("q");
    var results = searchPage.querySelector("[data-search-results]");
    var status = searchPage.querySelector("[data-search-status]");
    var indexUrl = searchPage.getAttribute("data-index");
    var index = null;
    var loading = null;
    var debounce = null;

    var esc = function (s) {
      return String(s).replace(/[&<>"]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
      });
    };

    var picture = function (src, alt) {
      var dot = src.lastIndexOf(".");
      var base = src.slice(0, dot);
      return '<picture><source srcset="' + base + '.avif" type="image/avif"><source srcset="' + base + '.webp" type="image/webp">' +
        '<img src="' + src + '" alt="' + esc(alt) + '" loading="lazy" decoding="async"></picture>';
    };

    var clock = '<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="M12 5v7.4h5.4" fill="none" stroke="#fff" stroke-width="2.6"/></svg>';
    var card = function (p) {
      return '<article class="card">' +
        '<a href="/' + p.s + '/" class="photo" tabindex="-1" aria-hidden="true">' + picture(p.i, p.t) + '</a>' +
        '<p class="meta"><a class="pill" href="/' + p.cs + '/">' + esc(p.c) + '</a></p>' +
        '<h3><a href="/' + p.s + '/">' + esc(p.t) + '</a></h3>' +
        '<p class="byline"><span>By <a href="/about/">Khizra</a></span><span class="read">' + clock + esc(p.r.replace(/ min read/i, " Min Read")) + '</span></p></article>';
    };

    var tokenize = function (q) {
      return q.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter(function (t) { return t.length > 1; });
    };

    var score = function (p, terms) {
      var t = p.t.toLowerCase(), e = p.e.toLowerCase(), c = p.c.toLowerCase(), s = p.s;
      var total = 0;
      for (var i = 0; i < terms.length; i++) {
        var term = terms[i];
        var hit = false;
        if (t.indexOf(term) !== -1) { total += 6; hit = true; }
        if (s.indexOf(term) !== -1) { total += 3; hit = true; }
        if (c.indexOf(term) !== -1) { total += 3; hit = true; }
        if (e.indexOf(term) !== -1) { total += 1; hit = true; }
        if (!hit) return 0;
      }
      return total;
    };

    var render = function (q) {
      var terms = tokenize(q);
      if (!terms.length) {
        results.innerHTML = "";
        status.textContent = "Start typing, or try one of the rooms below.";
        return;
      }
      var matches = index
        .map(function (p) { return { p: p, s: score(p, terms) }; })
        .filter(function (m) { return m.s > 0; })
        .sort(function (a, b) { return b.s - a.s; })
        .slice(0, 60);
      results.innerHTML = matches.map(function (m) { return card(m.p); }).join("");
      status.textContent = matches.length
        ? matches.length + (matches.length === 1 ? " result" : " results") + " for “" + q.trim() + "”"
        : "No results for “" + q.trim() + "” — try a shorter word, or browse a room below.";
    };

    var run = function (q) {
      if (index) { render(q); return; }
      if (!loading) {
        status.textContent = "Loading…";
        loading = fetch(indexUrl, { credentials: "same-origin" })
          .then(function (r) { return r.json(); })
          .then(function (data) { index = data; })
          .catch(function () { status.textContent = "Search isn't available right now — browse a room below instead."; });
      }
      loading.then(function () { if (index) render(input.value); });
    };

    var syncUrl = function (q) {
      var url = new URL(window.location.href);
      if (q.trim()) url.searchParams.set("q", q.trim()); else url.searchParams.delete("q");
      window.history.replaceState(null, "", url.toString());
    };

    var initial = new URL(window.location.href).searchParams.get("q") || "";
    if (initial && input) input.value = initial;
    if (initial) run(initial);

    if (input) {
      input.addEventListener("input", function () {
        var q = input.value;
        window.clearTimeout(debounce);
        debounce = window.setTimeout(function () { syncUrl(q); run(q); }, 160);
      });
      var form = input.closest("form");
      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          window.clearTimeout(debounce);
          syncUrl(input.value);
          run(input.value);
        });
      }
    }
  }
})();
