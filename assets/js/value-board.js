/*!
 * 一.chat · 价值看板渲染（services.html #valueBoard）
 * 数据唯一来源：assets/site-data.js 的 SITE_DATA.valueLog。
 * 更新条目只需改 site-data.js 并重新发布，无需改任何页面结构。
 */
(function () {
  "use strict";

  var board = document.getElementById("valueBoard");
  if (!board) return;
  var data = window.SITE_DATA;
  if (!data || typeof data.valueEntries !== "function") return;

  var entries = data.valueEntries();
  if (!entries.length) return;
  var stats = data.valueStats();

  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var html = '<div class="vb-stats">'
    + '<div class="vb-stat"><b>' + stats.total + '</b><span>条价值记录</span></div>'
    + '<div class="vb-stat"><b>' + esc(stats.updated) + '</b><span>最近更新</span></div>'
    + '<div class="vb-stat"><b>实时</b><span>数据驱动 · 改 site-data.js 即生效</span></div>'
    + '</div>'
    + '<ul class="vb-list">';
  entries.forEach(function (e) {
    html += '<li class="vb-item">'
      + '<span class="vb-date">' + esc(e.date) + '</span>'
      + '<span class="vb-tag">' + esc(e.tag || "动态") + '</span>'
      + '<div class="vb-body"><b>' + esc(e.title) + '</b>'
      + (e.detail ? '<p>' + esc(e.detail) + '</p>' : "")
      + '</div></li>';
  });
  html += '</ul>';

  board.innerHTML = html;
  board.classList.add("is-ready");
})();
