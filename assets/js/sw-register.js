/* 一.chat 弱网缓存注册 + 空闲预热最近文章（无视觉渲染） */
if ('serviceWorker' in navigator) {
  addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').then(function () {
      return navigator.serviceWorker.ready;
    }).then(function () {
      var warm = function () {
        var links = [].slice.call(document.querySelectorAll('a[href^="/posts/"]')).slice(0, 8);
        var i = 0;
        var next = function () {
          if (i >= links.length) return;
          fetch(links[i++].getAttribute('href'), { credentials: 'same-origin' }).catch(function () {}).then(function () {
            setTimeout(next, 400);
          });
        };
        next();
      };
      if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 5000 });
      else setTimeout(warm, 2000);
    }).catch(function () {});
  });
}
