(function () {
  var input = document.querySelector(".search-input");
  var list = document.getElementById("search-results");
  var hint = document.getElementById("search-hint");
  var form = document.querySelector(".search-form");
  var data = window.BLOG_SEARCH_INDEX || [];
  if (!input || !list || !hint) return;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function mark(text, terms) {
    var out = "", i = 0, low = text.toLowerCase();
    while (i < text.length) {
      var at = -1, len = 0;
      for (var k = 0; k < terms.length; k++) {
        var p = low.indexOf(terms[k], i);
        if (p >= 0 && (at < 0 || p < at)) { at = p; len = terms[k].length; }
      }
      if (at < 0) { out += esc(text.slice(i)); break; }
      out += esc(text.slice(i, at)) + "<mark>" + esc(text.slice(at, at + len)) + "</mark>";
      i = at + len;
    }
    return out;
  }

  function snippet(text, terms) {
    var low = text.toLowerCase(), at = -1;
    for (var k = 0; k < terms.length && at < 0; k++) at = low.indexOf(terms[k]);
    if (at < 0) return text.slice(0, 90);
    var from = Math.max(0, at - 30);
    return (from > 0 ? "… " : "") + text.slice(from, from + 110) + (from + 110 < text.length ? " …" : "");
  }

  function run(query) {
    var q = String(query || "").trim();
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) {
      list.innerHTML = "";
      hint.textContent = "输入关键词开始搜索，多个词用空格分开。";
      return;
    }
    var hits = [];
    for (var i = 0; i < data.length; i++) {
      var it = data[i];
      var title = it.t.toLowerCase();
      var tags = (it.g || []).join(" ").toLowerCase();
      var body = (it.c || "").toLowerCase();
      var all = title + " " + tags + " " + body;
      var ok = true, score = 0;
      for (var k = 0; k < terms.length; k++) {
        if (all.indexOf(terms[k]) < 0) { ok = false; break; }
        if (title.indexOf(terms[k]) >= 0) score += 3;
        else if (tags.indexOf(terms[k]) >= 0) score += 2;
        else score += 1;
      }
      if (ok) hits.push({ it: it, score: score, index: i });
    }
    hits.sort(function (a, b) { return b.score - a.score || a.index - b.index; });
    if (!hits.length) {
      list.innerHTML = "";
      hint.textContent = "没有找到包含「" + q + "」的文章。";
      return;
    }
    var html = "";
    var max = Math.min(hits.length, 50);
    for (var n = 0; n < max; n++) {
      var h = hits[n].it;
      html += "<li><span class=\"arc-date\">" + esc(h.d) + "</span>" +
        "<span class=\"search-item\"><a href=\"" + esc(h.u) + "\">" + mark(h.t, terms) + "</a>" +
        "<span class=\"search-snippet\">" + mark(snippet(h.c || "", terms), terms) + "</span></span></li>";
    }
    list.innerHTML = html;
    hint.textContent = "找到 " + hits.length + " 篇" + (hits.length > max ? "，显示前 " + max + " 篇" : "") + "。";
  }

  function syncUrl(q) {
    try {
      history.replaceState(null, "", "search.html?q=" + encodeURIComponent(q));
    } catch (e) { /* 本地双击打开时部分浏览器不允许改地址，忽略即可 */ }
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      run(input.value);
      syncUrl(input.value);
    });
  }
  input.addEventListener("input", function () { run(input.value); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== input) {
      e.preventDefault();
      input.focus();
    }
  });

  var start = "";
  try { start = new URLSearchParams(location.search).get("q") || ""; } catch (e) { start = ""; }
  if (start) input.value = start;
  run(input.value);
})();
