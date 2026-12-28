# gta-campus-standalone

`index.html` 是 GTA 霓虹校园地图的**自包含单文件版**：Leaflet 1.9.4 与 colorfilter 1.2.5 走公共 CDN（jsDelivr，失败回落 unpkg），地图逻辑、样式内联在同一文件里，无需任何本地资源即可打开。

它作为归档副本保留，与根目录的 `gta-campus.html`（拆分版：`assets/leaflet/` + `assets/css/gta-campus.css` + `assets/js/gta-campus.js` 全部本地托管）并存，两者互不引用、互不影响。

- 不参与 `tools/build.mjs`；也不在 `tools/check-js-syntax.mjs` 的扫描范围内（该闸门只扫根目录与 `posts/`）
- 因此本页的内联 `<style>` / `<script>` 属于有意为之，**不要**按 AGENTS.md 的“禁止内联”规则去改造它
- `gta-campus.nginx.conf` 是将来迁到自建服务器（腾讯云等）时的 location 参考片段，GitHub Pages 不读取它
- 地图瓦片来自高德（`webrd0{1-4}.is.autonavi.com`，style=8），坐标已按高德瓦片校准，不做 WGS84→GCJ 转换
