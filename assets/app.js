/* ==========================================================================
   MADAR — shared behaviour
   Theme persistence, mobile nav, catalog rendering and filtering.
   No dependencies, no build step. Every page loads this file last.
   ========================================================================== */
(function () {
  "use strict";

  var THEME_KEY = "madar-theme";
  var CATEGORIES = [
    { slug: "education", name: "تعليم", icon: "fa-graduation-cap" },
    { slug: "productivity", name: "إنتاجية", icon: "fa-list-check" },
    { slug: "tools", name: "أدوات", icon: "fa-screwdriver-wrench" },
    { slug: "design", name: "تصميم", icon: "fa-palette" },
    { slug: "development", name: "برمجة", icon: "fa-code" },
    { slug: "media", name: "صوت وفيديو", icon: "fa-play" },
    { slug: "games", name: "ألعاب", icon: "fa-gamepad" }
  ];
  var PLATFORMS = {
    android: { name: "أندرويد", icon: "fa-brands fa-android", badge: "badge--android" },
    windows: { name: "ويندوز", icon: "fa-brands fa-windows", badge: "badge--windows" }
  };

  /* ---------- tiny DOM helpers ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (key === "class") node.className = attrs[key];
        else if (key === "text") node.textContent = attrs[key];
        else if (key === "html") node.innerHTML = attrs[key];
        else node.setAttribute(key, attrs[key]);
      });
    }
    (children || []).forEach(function (child) {
      if (child) node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }
  function icon(className, extraClass) {
    return el("i", { class: (extraClass ? extraClass + " " : "") + className, "aria-hidden": "true" });
  }
  function safeUrl(value) {
    if (typeof value !== "string") return "";
    var trimmed = value.trim();
    return /^(https?:\/\/|\/|\.\/|assets\/)/i.test(trimmed) ? trimmed : "";
  }
  function categoryName(slug) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].slug === slug) return CATEGORIES[i].name;
    return slug || "";
  }
  function apps() {
    var list = window.MADAR_APPS;
    return Array.isArray(list) ? list.filter(function (a) { return a && a.id && a.name && !a.hidden; }) : [];
  }
  /* Decimal megabytes, the same unit the hand-written sizes use (21.7 MB). */
  function formatSize(bytes) {
    if (typeof bytes !== "number" || !isFinite(bytes) || bytes <= 0) return "";
    return (bytes / 1000000).toFixed(1) + " MB";
  }
  /* An entry may point at a live version.json instead of carrying a version.
     Its version, size and download link are read from that file at page load,
     so publishing a build updates the card with nothing edited here. If the
     file cannot be read the entry keeps no link rather than a stale one. */
  function loadLiveApps() {
    var jobs = apps().filter(function (a) { return a.manifest; }).map(function (app) {
      return fetch(app.manifest, { cache: "no-cache" })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (data) {
          if (!data) return;
          if (data.versionName) app.version = String(data.versionName);
          var size = formatSize(data.size);
          if (size) app.size = size;
          var url = safeUrl(data.apkUrl);
          if (url) app.downloadUrl = url;
        })
        .catch(function () {});
    });
    return Promise.all(jobs);
  }

  /* ---------- theme ---------- */
  function syncTheme() {
    var dark = document.documentElement.classList.contains("dark-mode");
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الليلي");
      btn.setAttribute("title", dark ? "الوضع الفاتح" : "الوضع الليلي");
      var glyph = btn.querySelector("[data-theme-icon]");
      if (glyph) glyph.className = dark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    });
  }
  function initTheme() {
    syncTheme();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = document.documentElement.classList.contains("dark-mode") ? "light" : "dark";
        document.documentElement.classList.toggle("dark-mode", next === "dark");
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
        syncTheme();
      });
    });
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function (event) {
        var stored = null;
        try { stored = localStorage.getItem(THEME_KEY); } catch (e) {}
        if (!stored) {
          document.documentElement.classList.toggle("dark-mode", event.matches);
          syncTheme();
        }
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
    }
  }

  /* ---------- mobile navigation ---------- */
  function initNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a") && window.innerWidth <= 960) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- app card ---------- */
  function appCard(app) {
    var platform = PLATFORMS[app.platform] || { name: app.platform || "", icon: "fa-solid fa-cube", badge: "" };
    var iconBox = el("div", { class: "app-card__icon" });
    var iconSrc = safeUrl(app.icon);
    if (iconSrc) iconBox.appendChild(el("img", { src: iconSrc, alt: "", loading: "lazy" }));
    else iconBox.appendChild(icon(platform.icon));

    var title = el("h3", { class: "app-card__title" }, [
      el("a", { href: "app.html?id=" + encodeURIComponent(app.id), text: app.name })
    ]);
    var head = el("div", { class: "app-card__head" }, [
      iconBox,
      el("div", {}, [title, el("p", { class: "app-card__dev", text: app.developer || "" })])
    ]);

    var tags = el("div", { class: "app-card__tags" }, [
      el("span", { class: "badge " + platform.badge }, [icon(platform.icon), platform.name]),
      app.category ? el("span", { class: "badge", text: categoryName(app.category) }) : null
    ]);

    var metaParts = [app.version, app.size].filter(Boolean);
    var meta = el("span", { class: "app-card__meta" }, []);
    metaParts.forEach(function (value, index) {
      if (index) meta.appendChild(document.createTextNode("·"));
      meta.appendChild(el("span", { text: value, dir: "ltr" }));
    });
    var download = safeUrl(app.downloadUrl)
      ? el("a", { class: "btn btn--accent btn--sm", href: safeUrl(app.downloadUrl), target: "_blank", rel: "noopener noreferrer" }, [icon("fa-solid fa-download"), "تحميل"])
      : el("a", { class: "btn btn--ghost btn--sm", href: "app.html?id=" + encodeURIComponent(app.id) }, ["التفاصيل"]);

    return el("article", { class: "app-card" }, [
      head,
      el("p", { class: "app-card__desc", text: app.summary || "" }),
      tags,
      el("div", { class: "app-card__foot" }, [meta, download])
    ]);
  }

  /* ---------- catalog page ---------- */
  function initCatalog() {
    var grid = document.querySelector("[data-app-grid]");
    if (!grid) return;

    var all = apps();
    var state = { q: "", platform: "all", category: "all", sort: "newest" };
    var params = new URLSearchParams(window.location.search);
    if (params.get("q")) state.q = params.get("q");
    if (params.get("platform")) state.platform = params.get("platform");
    if (params.get("category")) state.category = params.get("category");

    var searchInput = document.querySelector('[data-filter="q"]');
    var viewButtons = document.querySelectorAll("[data-view]");
    var VIEW_KEY = "madar-library-view";
    var view = "grid";
    try { view = localStorage.getItem(VIEW_KEY) || "grid"; } catch (e) {}
    if (params.get("view") === "list" || params.get("view") === "grid") view = params.get("view");
    function applyView() {
      grid.classList.toggle("is-list", view === "list");
      viewButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-view") === view ? "true" : "false");
      });
    }
    viewButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        view = btn.getAttribute("data-view");
        try { localStorage.setItem(VIEW_KEY, view); } catch (e) {}
        applyView();
      });
    });
    var sortSelect = document.querySelector('[data-filter="sort"]');
    var categoryChips = document.querySelector('[data-filter-group="category"]');
    var platformChips = document.querySelector('[data-filter-group="platform"]');
    var status = document.querySelector("[data-results-status]");
    var tools = document.querySelector("[data-catalog-tools]");
    var featured = document.querySelector("[data-featured]");
    var featuredEmpty = document.querySelector("[data-featured-empty]");
    var storeEmpty = document.querySelector("[data-empty-store]");
    if (tools) tools.hidden = all.length === 0;
    if (storeEmpty) storeEmpty.hidden = all.length > 0;
    if (featured && featuredEmpty) {
      if (all.length) {
        all.slice(0, 3).forEach(function (app) { featured.appendChild(appCard(app)); });
        featured.hidden = false;
        featuredEmpty.hidden = true;
      } else {
        featured.hidden = true;
        featuredEmpty.hidden = false;
      }
    }
    ["android", "windows"].forEach(function (platform) {
      var node = document.querySelector("[data-count-" + platform + "]");
      if (!node) return;
      var n = all.filter(function (a) { return a.platform === platform; }).length;
      node.textContent = n ? n + " تطبيق" : "لا يوجد بعد";
    });
    var emptyFiltered = document.querySelector("[data-empty-filtered]");

    if (searchInput) searchInput.value = state.q;
    if (sortSelect) sortSelect.value = state.sort;

    if (categoryChips) {
      categoryChips.appendChild(chipButton("all", "كل التصنيفات", "fa-solid fa-layer-group"));
      CATEGORIES.forEach(function (cat) {
        categoryChips.appendChild(chipButton(cat.slug, cat.name, "fa-solid " + cat.icon));
      });
    }
    function chipButton(value, label, iconClass) {
      var btn = el("button", { class: "chip", type: "button", "data-value": value }, [
        iconClass ? icon(iconClass) : null, label
      ]);
      btn.addEventListener("click", function () {
        var group = btn.closest("[data-filter-group]");
        state[group.getAttribute("data-filter-group")] = value;
        render();
      });
      return btn;
    }

    if (platformChips) {
      platformChips.querySelectorAll(".chip").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.platform = btn.getAttribute("data-value");
          render();
        });
      });
    }
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.q = searchInput.value.trim();
        render();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value;
        render();
      });
    }

    function matches(app) {
      if (state.platform !== "all" && app.platform !== state.platform) return false;
      if (state.category !== "all" && app.category !== state.category) return false;
      if (!state.q) return true;
      var haystack = [app.name, app.developer, app.summary, app.description, categoryName(app.category)].join(" ").toLowerCase();
      return state.q.toLowerCase().split(/\s+/).every(function (word) { return haystack.indexOf(word) !== -1; });
    }

    function render() {
      var list = all.filter(matches);
      list.sort(function (a, b) {
        if (state.sort === "name") return String(a.name).localeCompare(String(b.name), "ar");
        return String(b.updated || "").localeCompare(String(a.updated || ""));
      });

      document.querySelectorAll("[data-filter-group]").forEach(function (group) {
        var key = group.getAttribute("data-filter-group");
        group.querySelectorAll(".chip").forEach(function (btn) {
          btn.setAttribute("aria-pressed", btn.getAttribute("data-value") === state[key] ? "true" : "false");
        });
      });

      grid.textContent = "";
      list.forEach(function (app) { grid.appendChild(appCard(app)); });

      var storeEmpty = all.length === 0;
      if (emptyFiltered) emptyFiltered.hidden = storeEmpty || list.length > 0;
      grid.hidden = list.length === 0;

      if (status) {
        status.textContent = storeEmpty
          ? "لا توجد تطبيقات منشورة بعد"
          : (list.length ? list.length + " تطبيق مطابق" : "لا توجد نتائج مطابقة");
      }

      var next = new URLSearchParams();
      if (state.q) next.set("q", state.q);
      if (state.platform !== "all") next.set("platform", state.platform);
      if (state.category !== "all") next.set("category", state.category);
      var query = next.toString();
      try {
        window.history.replaceState(null, "", query ? "?" + query : window.location.pathname);
      } catch (e) {}
    }

    var reset = document.querySelector("[data-reset-filters]");
    if (reset) {
      reset.addEventListener("click", function () {
        state.q = ""; state.platform = "all"; state.category = "all";
        if (searchInput) searchInput.value = "";
        render();
      });
    }

    render();
  }

  /* ---------- home page ---------- */
  function initHome() {
    var grid = document.querySelector("[data-home-grid]");
    if (!grid) return;
    var all = apps().slice().sort(function (a, b) {
      return String(b.updated || "").localeCompare(String(a.updated || ""));
    });
    var latest = all.slice(0, 6);
    latest.forEach(function (app) { grid.appendChild(appCard(app)); });
    grid.hidden = latest.length === 0;
    var empty = document.querySelector("[data-home-empty]");
    if (empty) empty.hidden = latest.length > 0;
    var count = document.querySelector("[data-home-count]");
    if (count) count.textContent = all.length ? all.length + " تطبيق" : "";

    var cats = document.querySelector("[data-home-categories]");
    if (cats) {
      CATEGORIES.forEach(function (cat) {
        var n = all.filter(function (a) { return a.category === cat.slug; }).length;
        cats.appendChild(el("a", { class: "cat-card", href: "store.html?category=" + cat.slug }, [
          el("span", { class: "cat-card__icon" }, [icon("fa-solid " + cat.icon)]),
          el("span", {}, [
            el("strong", { text: cat.name }),
            el("span", { text: n ? n + " تطبيق" : "لا يوجد بعد" })
          ])
        ]));
      });
    }
  }

  /* ---------- detail page ---------- */
  function initDetail() {
    var root = document.querySelector("[data-app-detail]");
    if (!root) return;
    var id = new URLSearchParams(window.location.search).get("id") || "";
    var app = apps().filter(function (item) { return item.id === id; })[0];
    var missing = document.querySelector("[data-app-missing]");
    if (!app) {
      root.hidden = true;
      if (missing) missing.hidden = false;
      document.title = "التطبيق غير موجود | مَدار";
      return;
    }
    if (missing) missing.hidden = true;
    document.title = app.name + " — تحميل | مَدار";

    var platform = PLATFORMS[app.platform] || { name: app.platform || "", icon: "fa-solid fa-cube", badge: "" };
    var iconSrc = safeUrl(app.icon);

    var heroIcon = root.querySelector("[data-detail-icon]");
    heroIcon.textContent = "";
    if (iconSrc) heroIcon.appendChild(el("img", { src: iconSrc, alt: "شعار " + app.name }));
    else heroIcon.appendChild(icon(platform.icon));

    root.querySelector("[data-detail-name]").textContent = app.name;
    root.querySelector("[data-detail-dev]").textContent = app.developer || "";
    root.querySelector("[data-detail-summary]").textContent = app.summary || "";
    root.querySelector("[data-detail-badges]").appendChild(
      el("span", { class: "badge " + platform.badge }, [icon(platform.icon), platform.name])
    );
    if (app.category) {
      root.querySelector("[data-detail-badges]").appendChild(
        el("span", { class: "badge", text: categoryName(app.category) })
      );
    }

    var crumb = document.querySelector("[data-detail-crumb]");
    if (crumb) crumb.textContent = app.name;

    var specs = root.querySelector("[data-detail-specs]");
    [
      ["الإصدار", app.version],
      ["الحجم", app.size],
      ["آخر تحديث", app.updated],
      ["الترخيص", app.license],
      ["التصنيف", categoryName(app.category)]
    ].forEach(function (row) {
      if (!row[1]) return;
      specs.appendChild(el("tr", {}, [el("th", { text: row[0] }), el("td", {}, [el("bdi", { text: row[1] })])]));
    });

    var body = root.querySelector("[data-detail-description]");
    String(app.description || "").split(/\n{2,}/).forEach(function (para) {
      if (para.trim()) body.appendChild(el("p", { text: para.trim() }));
    });

    var gallery = root.querySelector("[data-detail-gallery]");
    var shots = Array.isArray(app.screenshots) ? app.screenshots.map(safeUrl).filter(Boolean) : [];
    if (gallery) {
      var gallerySection = gallery.closest("[data-gallery-section]");
      if (shots.length) {
        shots.forEach(function (src, index) {
          gallery.appendChild(el("figure", {}, [
            el("img", { src: src, alt: "لقطة شاشة " + (index + 1) + " من " + app.name, loading: "lazy" })
          ]));
        });
        if (gallerySection) gallerySection.hidden = false;
      } else if (gallerySection) {
        gallerySection.hidden = true;
      }
    }

    var download = root.querySelector("[data-detail-download]");
    var url = safeUrl(app.downloadUrl);
    if (url) {
      download.href = url;
      download.setAttribute("target", "_blank");
      download.setAttribute("rel", "noopener noreferrer");
      download.hidden = false;
    } else {
      download.hidden = true;
    }

    var related = document.querySelector("[data-detail-related]");
    if (related) {
      var siblings = apps().filter(function (item) {
        return item.id !== app.id && (item.category === app.category || item.platform === app.platform);
      }).slice(0, 3);
      siblings.forEach(function (item) { related.appendChild(appCard(item)); });
      var relatedSection = related.closest("[data-related-section]");
      if (relatedSection) relatedSection.hidden = siblings.length === 0;
    }
  }

  /* ---------- library ---------- */
  var BOOK_CATEGORIES = [
    { slug: "tafsir", name: "تفسير", icon: "fa-book-open-reader" },
    { slug: "hadith", name: "حديث", icon: "fa-scroll" },
    { slug: "fiqh", name: "فقه", icon: "fa-scale-balanced" },
    { slug: "arabic", name: "لغة عربية", icon: "fa-feather-pointed" },
    { slug: "adab", name: "أدب", icon: "fa-feather" },
    { slug: "history", name: "تاريخ", icon: "fa-landmark" }
  ];

  function books() {
    var list = window.MADAR_LIBRARY;
    return Array.isArray(list) ? list.filter(function (b) { return b && b.id && b.title; }) : [];
  }
  function bookCategoryName(slug) {
    for (var i = 0; i < BOOK_CATEGORIES.length; i++) if (BOOK_CATEGORIES[i].slug === slug) return BOOK_CATEGORIES[i].name;
    return slug || "";
  }

  function bookCard(book) {
    var cover = el("span", { class: "book-card__cover", "aria-hidden": "true" }, [icon("fa-solid fa-book")]);
    var body = el("div", { class: "book-card__body" }, [
      el("h3", { text: book.title }),
      el("p", { class: "book-card__author", text: book.author + (book.death ? " · " + book.death : "") }),
      el("p", { class: "book-card__summary", text: book.summary || "" })
    ]);
    var link = el("a", { class: "book-card__link", href: "book.html?id=" + encodeURIComponent(book.id) }, [cover, body]);

    var foot = el("div", { class: "book-card__foot" }, [
      el("span", { class: "badge", text: bookCategoryName(book.category) })
    ]);
    if (book.coverage === "complete") {
      foot.appendChild(el("span", { class: "badge badge--pdf" }, [icon("fa-solid fa-file-pdf"), "PDF كامل"]));
    } else if (book.coverage === "partial") {
      foot.appendChild(el("span", { class: "badge badge--pdf" }, [icon("fa-solid fa-file-pdf"), book.pdfLabel || "أجزاء"]));
    } else {
      foot.appendChild(el("span", { class: "pdf-none", text: "لا يوجد PDF" }));
    }
    var dl = safeUrl(book.pdfUrl);
    if (dl) {
      foot.appendChild(el("a", {
        class: "btn btn--sm btn--ghost", href: dl, target: "_blank", rel: "noopener noreferrer",
        "aria-label": "تحميل PDF: " + book.title
      }, [icon("fa-solid fa-download"), "PDF"]));
    }
    return el("article", { class: "book-card" }, [link, foot]);
  }

  function initLibrary() {
    var grid = document.querySelector("[data-library-grid]");
    if (!grid) return;
    var all = books();
    var state = { q: "", category: "all" };
    var params = new URLSearchParams(window.location.search);
    if (params.get("q")) state.q = params.get("q");
    if (params.get("category")) state.category = params.get("category");

    var searchInput = document.querySelector('[data-filter="q"]');
    var viewButtons = document.querySelectorAll("[data-view]");
    var VIEW_KEY = "madar-library-view";
    var view = "grid";
    try { view = localStorage.getItem(VIEW_KEY) || "grid"; } catch (e) {}
    if (params.get("view") === "list" || params.get("view") === "grid") view = params.get("view");
    function applyView() {
      grid.classList.toggle("is-list", view === "list");
      viewButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-view") === view ? "true" : "false");
      });
    }
    viewButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        view = btn.getAttribute("data-view");
        try { localStorage.setItem(VIEW_KEY, view); } catch (e) {}
        applyView();
      });
    });
    var chips = document.querySelector('[data-filter-group="category"]');
    var status = document.querySelector("[data-library-status]");
    var emptyAll = document.querySelector("[data-library-empty]");
    var emptyNone = document.querySelector("[data-library-none]");

    if (searchInput) searchInput.value = state.q;

    if (chips) {
      var counts = {};
      all.forEach(function (b) { counts[b.category] = (counts[b.category] || 0) + 1; });
      var mk = function (value, label, count) {
        var btn = el("button", { class: "chip", type: "button", "data-value": value, "aria-pressed": "false" }, [
          label, count != null ? el("span", { class: "chip__count", text: String(count) }) : null
        ]);
        btn.addEventListener("click", function () { state.category = value; render(); });
        return btn;
      };
      chips.appendChild(mk("all", "كل الأقسام", all.length));
      BOOK_CATEGORIES.forEach(function (cat) { chips.appendChild(mk(cat.slug, cat.name, counts[cat.slug] || 0)); });
    }
    if (searchInput) searchInput.addEventListener("input", function () { state.q = searchInput.value.trim(); render(); });
    applyView();

    function matches(b) {
      if (state.category !== "all" && b.category !== state.category) return false;
      if (!state.q) return true;
      var hay = [b.title, b.author, b.summary, bookCategoryName(b.category)].join(" ").toLowerCase();
      return state.q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
    }

    function render() {
      var list = all.filter(matches);
      if (chips) chips.querySelectorAll(".chip").forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-value") === state.category ? "true" : "false");
      });
      grid.textContent = "";
      list.forEach(function (b) { grid.appendChild(bookCard(b)); });
      grid.hidden = list.length === 0;
      if (emptyAll) emptyAll.hidden = all.length > 0;
      if (emptyNone) emptyNone.hidden = all.length === 0 || list.length > 0;
      if (status) status.textContent = all.length === 0 ? "لا توجد روابط بعد" : (list.length ? list.length + " رابطًا" : "لا توجد نتائج مطابقة");
      var next = new URLSearchParams();
      if (state.q) next.set("q", state.q);
      if (state.category !== "all") next.set("category", state.category);
      try { window.history.replaceState(null, "", next.toString() ? "?" + next.toString() : window.location.pathname); } catch (e) {}
    }

    var reset = document.querySelector("[data-library-reset]");
    if (reset) reset.addEventListener("click", function () { state.q = ""; state.category = "all"; if (searchInput) searchInput.value = ""; render(); });
    render();
  }

  /* ---------- book detail ---------- */
  function initBook() {
    var root = document.querySelector("[data-book-detail]");
    if (!root) return;
    var id = new URLSearchParams(window.location.search).get("id") || "";
    var book = books().filter(function (b) { return b.id === id; })[0];
    var missing = document.querySelector("[data-book-missing]");
    if (!book) {
      root.hidden = true;
      if (missing) missing.hidden = false;
      document.title = "العمل غير موجود | مَدار";
      return;
    }
    if (missing) missing.hidden = true;
    document.title = book.title + " — " + book.author + " | مَدار";
    root.querySelector("[data-book-title]").textContent = book.title;
    root.querySelector("[data-book-author]").textContent = book.author + (book.death ? " (ت " + book.death + ")" : "");
    root.querySelector("[data-book-summary]").textContent = book.summary || "";
    root.querySelector("[data-book-category]").textContent = bookCategoryName(book.category);
    var crumb = document.querySelector("[data-book-crumb]");
    if (crumb) crumb.textContent = book.title;
    var src = safeUrl(book.source);
    var link = root.querySelector("[data-book-source]");
    if (link && src) { link.href = src; link.hidden = false; }
    var label = root.querySelector("[data-book-source-label]");
    if (label) label.textContent = book.sourceLabel || "المصدر";
    var dlBtn = root.querySelector("[data-book-download]");
    var dlUrl = safeUrl(book.pdfUrl);
    if (dlBtn) {
      if (dlUrl) {
        dlBtn.href = dlUrl;
        dlBtn.setAttribute("target", "_blank");
        dlBtn.setAttribute("rel", "noopener noreferrer");
        dlBtn.hidden = false;
        var dlNote = root.querySelector("[data-book-pdf-label]");
        if (dlNote) dlNote.textContent = book.coverage === "complete" ? "ملف PDF كامل" : (book.pdfLabel || "أجزاء متاحة");
      } else {
        dlBtn.hidden = true;
      }
    }
    var noPdf = root.querySelector("[data-book-no-pdf]");
    if (noPdf) noPdf.hidden = !!dlUrl;
    var coverage = root.querySelector("[data-book-coverage]");
    if (coverage) {
      if (book.coverageNote) { coverage.textContent = book.coverageNote; coverage.hidden = false; }
      else { coverage.hidden = true; }
    }
    var desc = root.querySelector("[data-book-description]");
    if (desc) {
      desc.appendChild(el("p", { text: "المؤلف: " + book.author + (book.death ? " (ت " + book.death + "هـ)" : "") + ". القسم: " + bookCategoryName(book.category) + "." }));
      desc.appendChild(el("p", { text: "الرابط في جانب الصفحة يفتح نسخة مجانية من العمل على " + (book.sourceLabel || "archive.org") + "." }));
    }
    var related = document.querySelector("[data-book-related]");
    if (related) {
      var sib = books().filter(function (b) { return b.id !== book.id && b.category === book.category; }).slice(0, 3);
      sib.forEach(function (b) { related.appendChild(bookCard(b)); });
      var sec = related.closest("[data-book-related-section]");
      if (sec) sec.hidden = sib.length === 0;
    }
  }

  /* ---------- support / copy ---------- */
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var box = document.createElement("textarea");
        box.value = text;
        box.setAttribute("readonly", "");
        box.style.position = "fixed";
        box.style.top = "-1000px";
        box.style.opacity = "0";
        document.body.appendChild(box);
        box.select();
        box.setSelectionRange(0, text.length);
        var ok = document.execCommand("copy");
        document.body.removeChild(box);
        ok ? resolve() : reject(new Error("copy failed"));
      } catch (e) { reject(e); }
    });
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  function initSupport() {
    var buttons = document.querySelectorAll("[data-copy-btn]");
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      var original = btn.innerHTML;
      var timer = null;
      btn.addEventListener("click", function () {
        var value = String(btn.getAttribute("data-copy-btn") || "").replace(/\D/g, "");
        if (!value) return;
        copyText(value).then(function () {
          btn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> تم النسخ';
        }).catch(function () {
          btn.innerHTML = "تعذّر النسخ";
        }).then(function () {
          if (timer) clearTimeout(timer);
          timer = setTimeout(function () { btn.innerHTML = original; }, 2000);
        });
      });
    });
  }

  /* ---------- reader (full texts) ---------- */
  function textBooks() {
    var list = window.MADAR_TEXTS;
    return Array.isArray(list) ? list : [];
  }

  function initReader() {
    var root = document.querySelector("[data-reader-detail]");
    if (!root) return;
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id") || "";
    var book = textBooks().filter(function (b) { return b && b.id === id; })[0];
    var missing = document.querySelector("[data-reader-missing]");
    var article = document.querySelector("[data-reader]");
    if (!book) {
      root.hidden = true;
      if (missing) missing.hidden = false;
      document.title = "النص غير موجود | مَدار";
      return;
    }
    if (missing) missing.hidden = true;

    var total = book.chunks || 1;
    var n = parseInt(params.get("c") || "1", 10);
    if (!(n >= 1 && n <= total)) n = 1;

    document.title = book.title + " — " + book.author + " | مَدار";
    var setText = function (sel, value) {
      var node = document.querySelector(sel);
      if (node) node.textContent = value;
    };
    setText("[data-reader-title]", book.title);
    setText("[data-reader-meta]", book.author + (book.death ? " (ت " + book.death + ")" : "") + " · " + book.category);
    setText("[data-reader-crumb]", book.title);
    var src = document.querySelector("[data-reader-source]");
    if (src && book.source) src.setAttribute("href", book.source);
    var note = document.querySelector("[data-reader-note]");
    if (note) {
      if (book.note) { note.textContent = book.note; note.hidden = false; }
      else { note.hidden = true; }
    }

    var position = total > 1 ? "الجزء " + n + " من " + total : "";
    setText("[data-reader-position]", position);
    setText("[data-reader-position-bottom]", position);
    if (total > 1) {
      ["[data-reader-nav-top]", "[data-reader-nav-bottom]"].forEach(function (sel) {
        var nav = document.querySelector(sel);
        if (nav) nav.hidden = false;
      });
    }
    var link = function (sel, target) {
      var a = document.querySelector(sel);
      if (!a) return;
      if (!target) { a.hidden = true; return; }
      a.setAttribute("href", target);
      a.hidden = false;
    };
    var base = "read.html?id=" + encodeURIComponent(id) + "&c=";
    var prev = n > 1 ? base + (n - 1) : "";
    var next = n < total ? base + (n + 1) : "";
    link("[data-reader-prev]", prev);
    link("[data-reader-prev-bottom]", prev);
    link("[data-reader-next]", next);
    link("[data-reader-next-bottom]", next);

    var file = "assets/library-text/" + id + "/chunk-" + ("000" + n).slice(-3) + ".txt";
    var showError = function (message) {
      article.textContent = "";
      var p = document.createElement("p");
      p.className = "reader__status";
      p.textContent = message;
      article.appendChild(p);
    };
    if (!window.fetch) {
      showError("تعذّر تحميل النص في هذا المتصفح. جرّب متصفحًا أحدث.");
      return;
    }
    window.fetch(file).then(function (res) {
      if (!res.ok) throw new Error("http " + res.status);
      return res.text();
    }).then(function (text) {
      article.textContent = "";
      var frag = document.createDocumentFragment();
      text.split(/\n{2,}/).forEach(function (block) {
        var value = block.trim();
        if (!value) return;
        var p = document.createElement("p");
        p.textContent = value;
        frag.appendChild(p);
      });
      article.appendChild(frag);
    }).catch(function () {
      showError("تعذّر تحميل النص. أعد تحميل الصفحة، وإن تكرر الأمر أبلغنا عبر صفحة التواصل.");
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    initTheme();
    initNav();
    initLibrary();
    initBook();
    initReader();
    initSupport();
    document.querySelectorAll("[data-year]").forEach(function (node) {
      node.textContent = String(new Date().getFullYear());
    });
    /* Catalog, home and detail read the live manifests first. */
    loadLiveApps().then(function () {
      initHome();
      initCatalog();
      initDetail();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
