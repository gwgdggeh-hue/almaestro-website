/* ==========================================================================
   MADAR — visitor counting
   A small pageview counter for a static site with no server.

   Each pageview sends one hit to a free public counter service (Abacus),
   which keeps a running number per key. Nothing about the visitor is stored:
   no cookie, no identifier, no referrer — only the page name and the day.

   Keys
     site              every pageview on the site
     page-<name>       one per page, e.g. page-store
     app-<slug>        app detail pages, e.g. app-madar
     day-YYYY-MM-DD    pageviews per day

   Google Analytics
     Set GA_ID below to a GA4 measurement ID ("G-XXXXXXXXXX") and the page
     loads gtag.js and sends the same pageview there. Left empty until the
     property exists; nothing is guessed.
   ========================================================================== */
(function () {
  "use strict";

  var GA_ID = "";                              /* e.g. "G-XXXXXXXXXX" */
  var NAMESPACE = "madar-gwgdggeh";
  var COUNTER = "https://abacus.jasoncameron.dev";

  function pageKey() {
    var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    var params = new URLSearchParams(location.search);
    var id = params.get("id");
    if (file === "app.html" && id) return "app-" + id;
    return "page-" + file.replace(/\.html$/, "");
  }

  function dayKey() {
    var now = new Date();
    var m = ("0" + (now.getMonth() + 1)).slice(-2);
    var d = ("0" + now.getDate()).slice(-2);
    return "day-" + now.getFullYear() + "-" + m + "-" + d;
  }

  function count(key) {
    if (!key) return;
    var url = COUNTER + "/hit/" + NAMESPACE + "/" + encodeURIComponent(key);
    if (window.fetch) {
      window.fetch(url, { mode: "cors", cache: "no-store", keepalive: true, credentials: "omit" })
        .catch(function () { /* a blocked counter must never affect the page */ });
    }
  }

  function startGoogleAnalytics() {
    if (!GA_ID) return;
    var tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
    document.head.appendChild(tag);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
  }

  function start() {
    count("site");
    count(pageKey());
    count(dayKey());
    startGoogleAnalytics();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  /* A tiny read helper for the stats page: the same counter's /get endpoint. */
  window.MADAR_COUNTER = {
    namespace: NAMESPACE,
    base: COUNTER,
    read: function (key) {
      return window.fetch(COUNTER + "/get/" + NAMESPACE + "/" + encodeURIComponent(key), { cache: "no-store" })
        .then(function (res) { return res.ok ? res.json() : { value: null }; })
        .then(function (data) { return typeof data.value === "number" ? data.value : null; })
        .catch(function () { return null; });
    }
  };
})();
