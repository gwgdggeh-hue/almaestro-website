/* ==========================================================================
   MADAR — shared behaviour
   Theme persistence, mobile nav, catalog rendering and filtering.
   No dependencies, no build step. Every page loads this file last.
   ========================================================================== */
(function () {
  "use strict";

  var THEME_KEY = "madar-theme";
  /* The store is split into two platforms first, then into these sections
     (الشعب). Only sections that hold real apps are shown on each platform. */
  var CATEGORIES = [
    { slug: "islamic", name: "إسلاميات", icon: "fa-mosque" },
    { slug: "design", name: "تصميم", icon: "fa-palette" },
    { slug: "tools", name: "أدوات", icon: "fa-screwdriver-wrench" },
    { slug: "games", name: "ألعاب", icon: "fa-gamepad" },
    { slug: "education", name: "تعليم", icon: "fa-graduation-cap" },
    { slug: "productivity", name: "إنتاجية", icon: "fa-list-check" },
    { slug: "media", name: "صوت وفيديو", icon: "fa-play" }
  ];
  /* Kept for old links and for tags that are no longer a section of their own. */
  var CATEGORY_NAMES = {
    islamic: "إسلاميات", design: "تصميم", tools: "أدوات", games: "ألعاب",
    education: "تعليم", productivity: "إنتاجية", media: "صوت وفيديو",
    development: "برمجة"
  };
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
    return CATEGORY_NAMES[slug] || slug || "";
  }
  function categoryIcon(slug) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].slug === slug) return CATEGORIES[i].icon;
    return "fa-solid fa-folder";
  }
  function appsOnPlatform(list, platform) {
    return list.filter(function (a) { return a.platform === platform; });
  }
  /* Sections that actually hold apps on this platform, in the store's order. */
  function sectionsOf(list) {
    return CATEGORIES.filter(function (cat) {
      return list.some(function (a) { return a.category === cat.slug; });
    });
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
    var VIEW_KEY = "madar-store-view";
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

  /* Arabic counting for the section pages: 1 تطبيق واحد, 2 تطبيقان, 3-10 تطبيقات, 11+ تطبيقًا. */
  function countText(n, kind) {
    var one = kind === "windows" ? "برنامج" : "تطبيق";
    var two = kind === "windows" ? "برنامجان" : "تطبيقان";
    var few = kind === "windows" ? "برامج" : "تطبيقات";
    var many = kind === "windows" ? "برنامجًا" : "تطبيقًا";
    if (n === 1) return one + " واحد";
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return n + " " + few;
    return n + " " + many;
  }
  /* ---------- platform sections (أندرويد / ويندوز) ---------- */
  function platformCard(platform, all) {
    var meta = PLATFORMS[platform] || { name: platform, icon: "fa-solid fa-cube" };
    var mine = appsOnPlatform(all, platform);
    var sections = sectionsOf(mine);
    var card = el("article", { class: "hub-card hub-card--" + platform });

    card.appendChild(el("header", { class: "hub-card__head" }, [
      el("span", { class: "hub-card__icon" }, [icon(meta.icon)]),
      el("div", { class: "hub-card__title" }, [
        el("h3", { text: platform === "windows" ? "برامج ويندوز" : "تطبيقات أندرويد" }),
        el("p", {
          class: "hub-card__meta",
          text: mine.length
            ? countText(mine.length, platform) + " · " + sections.length + " أقسام"
            : "لسه مفيش " + (platform === "windows" ? "برنامج" : "تطبيق") + " منشور هنا"
        })
      ])
    ]));

    if (sections.length) {
      var chips = el("div", { class: "hub-card__cats" });
      sections.forEach(function (cat) {
        var n = mine.filter(function (a) { return a.category === cat.slug; }).length;
        chips.appendChild(el("a", {
          class: "hub-chip",
          href: "category.html?platform=" + platform + "&cat=" + cat.slug
        }, [
          icon("fa-solid " + cat.icon),
          el("span", { class: "hub-chip__name", text: cat.name }),
          el("span", { class: "hub-chip__count", text: String(n) })
        ]));
      });
      card.appendChild(chips);
    } else {
      card.appendChild(el("p", {
        class: "hub-card__empty",
        text: "أول " + (platform === "windows" ? "برنامج" : "تطبيق") + " يوصل للمراجعة يفتح قسمه هنا، وبعده تظهر الأقسام بالشعبة تلقائيًا."
      }));
    }

    card.appendChild(el("a", { class: "btn btn--ghost btn--sm hub-card__cta", href: platform + ".html" }, [
      el("span", { text: "افتح قسم " + meta.name }),
      icon("fa-solid fa-arrow-left")
    ]));
    return card;
  }

  /* android.html / windows.html — the platform page: its sections, then the apps. */
  function initPlatformHub() {
    var root = document.querySelector("[data-platform-hub]");
    if (!root) return;
    var platform = root.getAttribute("data-platform-hub");
    var meta = PLATFORMS[platform] || { name: platform };
    var all = apps();
    var mine = appsOnPlatform(all, platform);
    var sections = sectionsOf(mine);
    var count = document.querySelector("[data-hub-count]");
    if (count) {
      count.textContent = mine.length
        ? countText(mine.length, platform) + " في " + sections.length + " أقسام"
        : "";
    }

    var tiles = document.querySelector("[data-hub-categories]");
    if (tiles) {
      sections.forEach(function (cat) {
        var n = mine.filter(function (a) { return a.category === cat.slug; }).length;
        tiles.appendChild(el("a", {
          class: "cat-tile",
          href: "category.html?platform=" + platform + "&cat=" + cat.slug
        }, [
          el("span", { class: "cat-tile__icon" }, [icon("fa-solid " + cat.icon)]),
          el("span", {}, [
            el("strong", { text: cat.name }),
            el("span", { text: countText(n, platform) })
          ])
        ]));
      });
    }

    var host = document.querySelector("[data-hub-sections]");
    if (host) {
      sections.forEach(function (cat) {
        var list = mine.filter(function (a) { return a.category === cat.slug; })
          .sort(function (a, b) { return String(b.updated || "").localeCompare(String(a.updated || "")); });
        var grid = el("div", { class: "grid grid--apps" });
        list.forEach(function (app) { grid.appendChild(appCard(app)); });
        var block = el("section", { class: "section--tight hub-section", id: "cat-" + cat.slug }, [
          el("div", { class: "section-head" }, [
            el("div", {}, [
              el("h2", {}, [icon("fa-solid " + cat.icon + " hub-section__icon"), cat.name]),
              el("p", { text: countText(list.length, platform) })
            ]),
            el("a", {
              class: "btn btn--ghost btn--sm",
              href: "category.html?platform=" + platform + "&cat=" + cat.slug
            }, ["افتح القسم"])
          ]),
          grid
        ]);
        host.appendChild(block);
      });
    }

    var empty = document.querySelector("[data-hub-empty]");
    if (empty) empty.hidden = mine.length > 0;
  }

  /* category.html?platform=&cat= — one section of one platform. */
  function initCategoryPage() {
    var grid = document.querySelector("[data-cat-grid]");
    if (!grid) return;
    var params = new URLSearchParams(window.location.search);
    var platform = params.get("platform") === "windows" ? "windows" : "android";
    var slug = params.get("cat") || "";
    var meta = PLATFORMS[platform] || { name: platform };
    var name = categoryName(slug);
    var all = apps();
    var list = all.filter(function (a) { return a.platform === platform && a.category === slug; })
      .sort(function (a, b) { return String(b.updated || "").localeCompare(String(a.updated || "")); });

    document.title = name + " — " + meta.name + " | مَدار";
    var h1 = document.querySelector("[data-cat-title]");
    if (h1) h1.textContent = name;
    var crumb = document.querySelector("[data-cat-crumb]");
    if (crumb) crumb.textContent = name;
    var pcrumb = document.querySelector("[data-cat-platform-crumb]");
    if (pcrumb) { pcrumb.textContent = meta.name; pcrumb.setAttribute("href", platform + ".html"); }
    var count = document.querySelector("[data-cat-count]");
    if (count) {
      count.textContent = list.length
        ? countText(list.length, platform) + " في قسم " + name
        : "لسه مفيش تطبيقات في القسم ده";
    }

    var chips = document.querySelector("[data-cat-chips]");
    if (chips) {
      sectionsOf(appsOnPlatform(all, platform)).forEach(function (cat) {
        var active = cat.slug === slug;
        var chip = el("a", {
          class: "chip" + (active ? " is-active" : ""),
          href: "category.html?platform=" + platform + "&cat=" + cat.slug
        }, [icon("fa-solid " + cat.icon), cat.name]);
        if (active) chip.setAttribute("aria-current", "page");
        chips.appendChild(chip);
      });
    }

    list.forEach(function (app) { grid.appendChild(appCard(app)); });
    grid.hidden = list.length === 0;
    var empty = document.querySelector("[data-cat-empty]");
    if (empty) empty.hidden = list.length > 0;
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

    var hubs = document.querySelector("[data-platform-cards]");
    if (hubs) {
      ["android", "windows"].forEach(function (platform) {
        hubs.appendChild(platformCard(platform, all));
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
    var badges = root.querySelector("[data-detail-badges]");
    if (app.category) {
      badges.appendChild(el("span", { class: "badge", text: categoryName(app.category) }));
    }
    if (Array.isArray(app.tags)) {
      app.tags.forEach(function (slug) {
        if (!slug || slug === app.category) return;
        var label = CATEGORY_NAMES[slug];
        if (!label) return;
        badges.appendChild(el("span", { class: "badge badge--soft", text: "وسم: " + label }));
      });
    }
    var platformCrumb = document.querySelector("[data-detail-platform-crumb]");
    if (platformCrumb) {
      platformCrumb.textContent = platform.name;
      platformCrumb.setAttribute("href", app.platform + ".html");
    }
    var catCrumb = document.querySelector("[data-detail-cat-crumb]");
    if (catCrumb) {
      if (app.category) {
        catCrumb.textContent = categoryName(app.category);
        catCrumb.setAttribute("href", "category.html?platform=" + app.platform + "&cat=" + app.category);
      } else {
        catCrumb.hidden = true;
      }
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

  /* ---------- boot ---------- */
  function boot() {
    initTheme();
    initNav();
    initSupport();
    document.querySelectorAll("[data-year]").forEach(function (node) {
      node.textContent = String(new Date().getFullYear());
    });
    /* Catalog, home and detail read the live manifests first. */
    loadLiveApps().then(function () {
      initHome();
      initPlatformHub();
      initCategoryPage();
      initCatalog();
      initDetail();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
