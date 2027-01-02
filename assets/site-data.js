/*!
 * 一.chat · 站点公共数据（单一数据源）
 * 任何城市/服务城市信息只在这里定义一次，index / tech / leisure 三处共用。
 * 修改后同步推送基线 E:\developer-file\dev\GEO\_homepage_deploy。
 */
(function () {
  "use strict";

  var DATA = {
    updated: "2026-11-18",
    /* 远程为主：全国都能接；onsite=true 的城市可以约当面 */
    remote: { zh: "远程为主 · 全国可接", en: "Remote first · nationwide" },
    cities: [
      { id: "dongguan",  zh: "东莞", en: "Dongguan",  lat: 23.0207, lng: 113.7518, onsite: true, note: { zh: "常驻 · 可当面",        en: "Based here · in person" } },
      { id: "guangzhou", zh: "广州", en: "Guangzhou", lat: 23.1291, lng: 113.2644, onsite: true, note: { zh: "动车 30 分钟 · 周末可约", en: "30 min by train · weekends" } },
      { id: "shenzhen",  zh: "深圳", en: "Shenzhen",  lat: 22.5431, lng: 114.0579, onsite: true, note: { zh: "动车 1 小时 · 可约",      en: "1 h by train · by appointment" } },
      { id: "changchun", zh: "长春", en: "Changchun", lat: 43.8171, lng: 125.3235, onsite: true, note: { zh: "学校所在地 · 学期内可约",  en: "Uni city · term time" } },
      { id: "shanghai",  zh: "上海", en: "Shanghai",  lat: 31.2304, lng: 121.4737, onsite: true, note: { zh: "假期 / 出差可约",        en: "Holidays · trips" } },
      { id: "changsha",  zh: "长沙", en: "Changsha",  lat: 28.2282, lng: 112.9388, onsite: true, note: { zh: "假期 / 出差可约",        en: "Holidays · trips" } }
    ],
    /* 未来城市占位：UI 置灰，标注 coming-soon */
    futureCity: {
      id: "coming-soon",
      status: "coming-soon",
      zh: "更多城市接入中",
      en: "More cities coming soon"
    },
    /* 技能与附加价值动态（services.html 价值看板唯一数据源）：追加新条目即可，页面按时间倒序自动渲染 */
    valueLog: [
      { date: "2027-01-02", tag: "新增服务", title: "360 国内版卸载 + 国际版安装上线", detail: "卸载 360 国内版全家桶并清理残留与开机自启项，安装配置国际版 360 Total Security（无广告推送），附基础设置教学，¥19 起" },
      { date: "2026-12-28", tag: "新增服务", title: "视频号下载器安装配置上线", detail: "开源工具下载校验 + 证书与系统代理配置 + 微信缓存注入检查 + 手把手使用教学，仅限个人学习与自有内容备份用途，¥29 起" },
      { date: "2026-12-21", tag: "技能沉淀", title: "移动端与自动化服务线成型", detail: "DSH Go 手机端配置、DeepSeek Harness 引擎配置、n8n / Dify 工作流自动化均进入正式服务清单" },
      { date: "2026-12-13", tag: "技能沉淀", title: "Codex + DeepSeek 省钱方案与 OpenAI 账号配置交付流程固化", detail: "注册引导、密钥与模型端点配置、跑通验收，单次 1–2 小时" },
      { date: "2026-11-18", tag: "服务范围", title: "可约当面城市更新至 6 城", detail: "东莞（常驻）/ 广州 / 深圳 / 长春 / 上海 / 长沙，其余地区远程同价" }
    ],
    /* 独立地点（不参与服务城市列表，也不进 JSON-LD areaServed）：长春师范大学校区 */
    campus: {
      id: "changchun-normal-university",
      type: "campus",
      status: "campus",
      zh: "长春师范大学",
      en: "Changchun Normal University",
      lat: 43.911905,
      lng: 125.391629,
      address: {
        zh: "吉林省长春市长吉北线677号（长吉校区 / 主校区）",
        en: "677 Changji Line, Changchun, Jilin (Changji Campus / main campus)"
      },
      note: {
        zh: "吉林省属师范大学 · 博士学位授权点建设单位",
        en: "Jilin provincial normal university · doctoral program authorized"
      }
    }
  };

  function byLang(obj, lang) {
    if (!obj) return "";
    return (lang === "en" ? obj.en : obj.zh) || obj.zh || "";
  }

  /* 一行式文本：服务城市：东莞 / 广州 / ... · 更多城市接入中 */
  DATA.cityLine = function (lang) {
    var sep = lang === "en" ? " / " : " / ";
    var names = DATA.cities.map(function (c) { return c.en && lang === "en" ? c.en : c.zh; }).join(sep);
    var head = lang === "en" ? "Service cities: " : "服务城市：";
    var future = lang === "en" ? " (" + byLang(DATA.futureCity, lang) + ")" : "（" + byLang(DATA.futureCity, lang) + "）";
    return head + names + future + (lang === "en" ? " · remote nationwide" : " · 其余地区远程");
  };

  /* 卡片式 HTML（首页服务城市区块用） */
  DATA.cityCards = function (lang) {
    var list = DATA.cities.map(function (c) {
      var name = lang === "en" ? c.en : c.zh;
      var sub = lang === "en" ? c.zh : (c.en || "");
      return '<div class="city" data-city="' + c.id + '" tabindex="0">' +
        '<b>' + name + '</b>' +
        '<span>' + sub + '</span>' +
        '<em>' + byLang(c.note, lang) + '</em>' +
        '</div>';
    });
    list.push('<div class="city is-soon" data-status="' + DATA.futureCity.status + '" aria-disabled="true">' +
      '<b>' + byLang(DATA.futureCity, lang) + '</b>' +
      '<span>' + (lang === "en" ? "occupying a slot" : "预留位") + '</span>' +
      '<em>' + (lang === "en" ? "coming soon" : "coming soon · 暂不接") + '</em>' +
      '</div>');
    return list.join("");
  };

  /* 地图深链：手机点开直接进系统地图 App（高德 / Google Maps） */
  DATA.campusMapHref = function (lang) {
    var c = DATA.campus;
    if (lang === "en") {
      return "https://www.google.com/maps/search/?api=1&query=" + c.lat + "," + c.lng;
    }
    return "https://uri.amap.com/marker?position=" + c.lng + "," + c.lat +
      "&name=" + encodeURIComponent(c.zh) + "&src=yi.chat&coordinate=gaode&callnative=1";
  };

  /* 一行式纯文本：校区 / campus */
  DATA.campusText = function (lang) {
    var c = DATA.campus;
    return (lang === "en" ? c.en : c.zh) + " · " + byLang(c.address, lang);
  };

  /* 可点击的校区行（tech / leisure 的联系区块用，命中区 >= 44px，手机可稳妥点开） */
  DATA.campusHTML = function (lang) {
    var c = DATA.campus;
    var name = lang === "en" ? c.en : c.zh;
    var addr = byLang(c.address, lang);
    var note = byLang(c.note, lang);
    var label = lang === "en" ? "Campus" : "校区";
    var go = lang === "en" ? "Open in maps ↗" : "在地图中打开 ↗";
    return '<span class="campus-tag">' + label + '</span>' +
      '<b class="campus-name">' + name + '</b>' +
      '<span class="campus-addr">' + addr + '</span>' +
      '<em class="campus-note">' + note + '</em>' +
      '<a class="campus-map" href="' + DATA.campusMapHref(lang) + '" target="_blank" rel="noopener">' + go + '</a>';
  };

  /* 卡片式：首页城市网格里的 campus 卡（与 city 卡同款排版，样式走 .city.campus） */
  DATA.campusCard = function (lang) {
    var c = DATA.campus;
    var name = lang === "en" ? c.en : c.zh;
    var sub = lang === "en" ? c.zh : (c.en || "");
    var go = lang === "en" ? "Open in maps ↗" : "在地图中打开 ↗";
    return '<a class="city campus" data-city="' + c.id + '" data-type="campus" href="' + DATA.campusMapHref(lang) + '" target="_blank" rel="noopener">' +
      '<b>' + name + '</b>' +
      '<span>' + sub + '</span>' +
      '<em>' + byLang(c.address, lang) + '</em>' +
      '<i class="campus-go">' + go + '</i>' +
      '</a>';
  };

  /* 高德深链（统一入口）：弹窗里的「在高德打开」只走这一个函数，
     坐标顺序是 <lng>,<lat>，名称按当前语言 encodeURIComponent */
  DATA.amapHref = function (lat, lng, name) {
    return "https://uri.amap.com/marker?position=" + lng + "," + lat +
      "&name=" + encodeURIComponent(name || "");
  };

  /* 地图点位：城市 + 校区统一成同一形状，供 assets/city-map.js 渲染 marker */
  DATA.mapPoints = function (lang) {
    var pts = DATA.cities.map(function (c) {
      return {
        id: c.id,
        type: "city",
        name: lang === "en" ? c.en : c.zh,
        sub: lang === "en" ? c.zh : (c.en || ""),
        address: "",
        note: byLang(c.note, lang),
        lat: c.lat,
        lng: c.lng,
        /* 新增字段（不改既有语义）：弹窗内的「在高德打开」深链 */
        nav: { amap: DATA.amapHref(c.lat, c.lng, lang === "en" ? c.en : c.zh) },
        mapHref: lang === "en"
          ? "https://www.google.com/maps/search/?api=1&query=" + c.lat + "," + c.lng
          : "https://uri.amap.com/marker?position=" + c.lng + "," + c.lat +
            "&name=" + encodeURIComponent(c.zh) + "&src=yi.chat&coordinate=gaode&callnative=1"
      };
    });
    var cp = DATA.campus;
    pts.push({
      id: cp.id,
      type: "campus",
      name: lang === "en" ? cp.en : cp.zh,
      sub: lang === "en" ? cp.zh : (cp.en || ""),
      address: byLang(cp.address, lang),
      note: byLang(cp.note, lang),
      lat: cp.lat,
      lng: cp.lng,
      nav: { amap: DATA.amapHref(cp.lat, cp.lng, lang === "en" ? cp.en : cp.zh) },
      mapHref: DATA.campusMapHref(lang)
    });
    return pts;
  };

  /* 统一弹窗模板：城市和校区共用一套，避免多写一份样式。
     所有弹窗内容只从这里出，city-map.js 不拼任何内联 HTML。
     两个链接都是普通 <a>（无 onclick 字符串），点击走浏览器默认行为 + 地图的委托监听。 */
  DATA.mapPopupHTML = function (p, lang) {
    var tag = p.type === "campus"
      ? '<span class="cm-pop-tag">' + (lang === "en" ? "Campus" : "校区") + '</span>'
      : '<span class="cm-pop-tag">' + (lang === "en" ? "Service city" : "可约当面") + '</span>';
    var amap = p.nav && p.nav.amap;
    return '<div class="cm-pop">' +
      '<div class="cm-pop-head">' + tag + '<b class="cm-pop-name">' + p.name + '</b>' +
      (p.sub ? '<span class="cm-pop-sub">' + p.sub + '</span>' : '') + '</div>' +
      (p.address ? '<p class="cm-pop-addr">' + p.address + '</p>' : '') +
      (p.note ? '<p class="cm-pop-note">' + p.note + '</p>' : '') +
      '<div class="cm-pop-links">' +
      '<a class="cm-pop-go" href="' + p.mapHref + '" target="_blank" rel="noopener">' +
      (lang === "en" ? "Open in maps ↗" : "导航到这里 ↗") + '</a>' +
      (amap ? '<a class="cm-pop-go cm-pop-amap" href="' + amap + '" target="_blank" rel="noopener">' +
        (lang === "en" ? "Open in AMap ↗" : "在高德打开 ↗") + '</a>' : '') +
      '</div>' +
      '</div>';
  };

  /* 价值看板：按日期倒序返回条目，limit 可选 */
  DATA.valueEntries = function (limit) {
    var sorted = DATA.valueLog.slice().sort(function (a, b) { return b.date < a.date ? -1 : 1; });
    return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
  };

  /* 价值看板头部统计：条目数与最近更新日期 */
  DATA.valueStats = function () {
    return {
      total: DATA.valueLog.length,
      updated: DATA.valueEntries(1)[0] ? DATA.valueEntries(1)[0].date : DATA.updated
    };
  };

  window.SITE_DATA = DATA;
})();
