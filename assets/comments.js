(function () {
  var wrap = document.querySelector(".giscus-wrap");
  if (!wrap) return;
  var btn = wrap.querySelector(".giscus-load");
  if (!btn) return;
  var ATTRS = ["repo","repo-id","category","category-id","mapping","term","strict","reactions-enabled","emit-metadata","input-position","theme","lang","loading"];

  function load() {
    var s = document.createElement("script");
    s.src = "https://giscus.app/client.js";
    s.crossOrigin = "anonymous";
    s.async = true;
    for (var i = 0; i < ATTRS.length; i++) {
      var v = wrap.getAttribute("data-" + ATTRS[i]);
      if (v !== null) s.setAttribute("data-" + ATTRS[i], v);
    }
    wrap.innerHTML = "";
    wrap.appendChild(s);
  }

  btn.addEventListener("click", load);
})();
