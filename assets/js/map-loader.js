/* assets/js/map-loader.js — Leaflet 懒加载
 * 1) leaflet.css / leaflet.js / city-map.js 合计 ~166KB，原来在首屏同步阻塞；
 * 2) 这里等地图容器进入视口前 600px 再注入，lazy 加载后依旧按顺序执行；
 * 3) 不支持 IntersectionObserver 的旧浏览器直接立即加载，功能不降级。
 */
(function () {
  "use strict";
  /* 锚点：首页有静态容器 [data-city-map]；
     tech / leisure 的地图容器是 city-map.js 生成后挂到 .campus-line 下方的，
     静态页里不存在，所以退到「校区行 / 城市行」当锚点。 */
  var box = document.querySelector("[data-city-map]") ||
            document.querySelector(".campus-line") ||
            document.querySelector(".city-line") ||
            document.querySelector(".citymap");
  if (!box) {
    /* 实在找不到锚点（页面结构变了）：直接加载，宁可不省这 166KB 也不能没地图 */
    inject();
    return;
  }
  var started = false;

  function inject() {
    if (started) return;
    started = true;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "/assets/leaflet/leaflet.css";
    document.head.appendChild(l);

    var s = document.createElement("script");
    s.src = "/assets/leaflet/leaflet.js";
    s.async = false;
    s.onload = function () {
      var c = document.createElement("script");
      c.src = "/assets/city-map.js";
      c.async = false;
      document.body.appendChild(c);
    };
    document.body.appendChild(s);
  }

  if (!("IntersectionObserver" in window)) { inject(); return; }
  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) { io.disconnect(); inject(); return; }
    }
  }, { rootMargin: "600px 0px", threshold: 0 });
  io.observe(box);
})();
