#!/usr/bin/env node
/**
 * geo-check.mjs —— 上线后的 GEO 自检脚本（零依赖，Node 18+）
 *
 * 用法：
 *   node tools/geo-check.mjs                       # 默认检查 https://xn--4gq.chat
 *   node tools/geo-check.mjs http://127.0.0.1:8080 # 检查本地预览
 *   node tools/geo-check.mjs https://xn--4gq.chat --verbose
 *
 * 检查项：
 *   1. robots.txt 可访问、含 Sitemap 指令、放行主要 AI 爬虫
 *   2. llms.txt 可访问、体积不超标、含分区、关键页面链接可达
 *   3. sitemap.xml 可解析，其中每条 URL：200 / 单 h1 / JSON-LD 可解析 / 正文够长 / canonical 自指
 *   4. 文章页必须含 Article，项目页必须含 SoftwareApplication，首页必须含 Person + WebSite
 *   5. 文章索引页 /posts/ 必须存在且静态列出全部文章链接（不依赖 JS）
 *   6. 全站文章数与页面文案里宣称的「N 篇」是否一致
 *
 * 退出码：0 全通过；1 有 FAIL。
 */

const BASE = (process.argv[2] || 'https://xn--4gq.chat').replace(/\/+$/, '');
const VERBOSE = process.argv.includes('--verbose');

const results = [];
const pass = (name, msg = '') => results.push({ ok: true, name, msg });
const fail = (name, msg = '') => results.push({ ok: false, name, msg });
const warn = (name, msg = '') => results.push({ ok: true, warn: true, name, msg });

async function fetchText(url, tries = 4) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, {
        headers: { 'user-agent': 'Mozilla/5.0 (compatible; GEO-Check/1.0; +https://xn--4gq.chat)' },
        redirect: 'follow',
      });
      const body = await res.text();
      // GitHub Pages / Fastly 会限流：503 / 429 要退避重试，别当成页面坏了
      if ((res.status === 503 || res.status === 429) && i < tries - 1) {
        await sleep(1500 * (i + 1));
        continue;
      }
      return { status: res.status, body, bytes: Buffer.byteLength(body, 'utf8') };
    } catch (e) {
      lastErr = e;
      await sleep(800 * (i + 1));
    }
  }
  return { status: -1, body: '', bytes: 0, error: String(lastErr) };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function ldBlocks(html) {
  const out = [];
  const re = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) out.push(m[1]);
  return out;
}

function collectTypes(node, acc = []) {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    for (const item of node) collectTypes(item, acc);
    return acc;
  }
  if (node['@type']) acc.push([].concat(node['@type']).join(','));
  for (const v of Object.values(node)) if (v && typeof v === 'object') collectTypes(v, acc);
  return acc;
}

async function checkPage(url, { expect = [] } = {}) {
  const key = url.replace(BASE, '') || '/';
  const r = await fetchText(url);
  if (r.status !== 200) return fail(`${key} 状态码`, `HTTP ${r.status}`);

  const h1 = (r.body.match(/<h1[\s>]/gi) || []).length;
  const canon = ((r.body.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i) || [])[1] || '').trim();
  const text = visibleText(r.body);
  const blocks = ldBlocks(r.body);

  let types = [];
  let bad = 0;
  for (const b of blocks) {
    try {
      types = types.concat(collectTypes(JSON.parse(b)));
    } catch {
      bad++;
    }
  }

  const problems = [];
  const soft = [];
  if (h1 !== 1) problems.push(`h1=${h1}（应为 1）`);
  if (!canon) problems.push('缺 canonical');
  else {
    const canonAbs = /^https?:/i.test(canon) ? canon : BASE + canon;
    if (!/^https?:/i.test(canon)) soft.push('canonical 用相对路径（建议改绝对 URL）');
    if (canonAbs.replace(/\/$/, '') !== url.trim().replace(/\/$/, '')) problems.push(`canonical 指向 ${canonAbs}`);
  }
  if (blocks.length === 0) problems.push('无 JSON-LD');
  if (bad) problems.push(`${bad} 个 JSON-LD 解析失败`);
  if (text.length < 600) problems.push(`正文仅 ${text.length} 字`);
  for (const t of expect) if (!types.some((x) => x.includes(t))) problems.push(`缺 ${t}`);

  if (problems.length) fail(key, problems.join('；'));
  else if (soft.length) warn(key, soft.join('；'));
  else pass(key, `${text.length} 字 · ${types.length} 个类型${VERBOSE ? ' · ' + [...new Set(types)].slice(0, 6).join('/') : ''}`);
  return { url, text, types, ok: problems.length === 0 };
}

async function pool(tasks, limit = 4) {
  const out = [];
  let i = 0;
  const workers = Array.from({ length: limit }, async () => {
    while (i < tasks.length) {
      const idx = i++;
      out[idx] = await tasks[idx]();
      await sleep(500);
    }
  });
  await Promise.all(workers);
  return out;
}

(async () => {
  console.log(`GEO 自检：${BASE}\n`);

  /* ---------- 1. robots.txt ---------- */
  const robots = await fetchText(`${BASE}/robots.txt`);
  if (robots.status !== 200) fail('robots.txt 可访问', `HTTP ${robots.status}`);
  else {
    const need = ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Bytespider', 'Google-Extended'];
    const missing = need.filter((ua) => !robots.body.includes(ua));
    const noSitemap = !/Sitemap:\s*https?:\/\//i.test(robots.body);
    if (missing.length) fail('robots.txt 放行 AI 爬虫', `缺 ${missing.join(', ')}`);
    else pass('robots.txt 放行 AI 爬虫', `${need.length} 个 UA 已覆盖`);
    noSitemap ? fail('robots.txt 声明 Sitemap', '未找到 Sitemap 行') : pass('robots.txt 声明 Sitemap');
    if (/Disallow:\s*\/\s*$/m.test(robots.body)) fail('robots.txt 无全站封禁', '存在 Disallow: /');
  }

  /* ---------- 2. llms.txt ---------- */
  const llms = await fetchText(`${BASE}/llms.txt`);
  if (llms.status !== 200) fail('llms.txt 可访问', `HTTP ${llms.status}`);
  else {
    llms.bytes > 20000
      ? warn('llms.txt 体积', `${(llms.bytes / 1024).toFixed(1)}KB，建议 ≤20KB，长文拆到 llms-full.txt`)
      : pass('llms.txt 体积', `${(llms.bytes / 1024).toFixed(1)}KB`);
    const sections = (llms.body.match(/^##\s+/gm) || []).length;
    sections >= 5 ? pass('llms.txt 分区', `${sections} 个二级分区`) : fail('llms.txt 分区', `仅 ${sections} 个，建议 ≥5`);
    const links = [...new Set((llms.body.match(/https:\/\/xn--4gq\.chat[^\s)\]"']*/g) || []))];
    links.length >= 8 ? pass('llms.txt 关键页面链接', `${links.length} 条`) : fail('llms.txt 关键页面链接', `${links.length} 条，建议 ≥8`);
    const appendix = await fetchText(`${BASE}/llms-full.txt`);
    appendix.status === 200 ? pass('llms-full.txt 存在') : warn('llms-full.txt', `HTTP ${appendix.status}，建议把长资料放这里`);
  }

  /* ---------- 3. sitemap + 逐页 ---------- */
  const sm = await fetchText(`${BASE}/sitemap.xml`);
  let postUrls = [];
  if (sm.status !== 200) {
    fail('sitemap.xml 可访问', `HTTP ${sm.status}`);
  } else {
    const locs = [...sm.body.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
    postUrls = locs.filter((u) => /\/posts\/[a-z0-9-]+\.html$/.test(u));
    locs.length ? pass('sitemap.xml 解析', `${locs.length} 条 URL`) : fail('sitemap.xml 解析', '0 条 URL');

    const lastmods = [...sm.body.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1]);
    const stale = lastmods.filter((d) => d < '2026-11-01').length;
    stale ? warn('sitemap 时效', `${stale}/${lastmods.length} 条 lastmod 早于 2026-11-01，建议用 gen-sitemap.mjs 重生成`) : pass('sitemap 时效');

    // 只有文章详情页（/posts/xxx.html）要求 Article；/posts/ 索引页是 CollectionPage，归普通页
    const kind = (u) => (/\/posts\/[a-z0-9-]+\.html$/.test(u) ? 'post' : /(smartclass|orderboss|liaoyuanhuo|turbocore|particle-earth)/.test(u) ? 'project' : 'page');
    const tasks = locs.map((u) => () => {
      const k = kind(u);
      const expect = k === 'post' ? ['Article'] : k === 'project' ? ['SoftwareApplication'] : u === `${BASE}/` ? ['Person', 'WebSite'] : [];
      return checkPage(u, { expect });
    });
    await pool(tasks, 2);
  }

  /* ---------- 4. 静态文章索引 ---------- */
  const idx = await fetchText(`${BASE}/posts/`);
  if (idx.status !== 200) {
    fail('/posts/ 文章索引页', `HTTP ${idx.status}（列表靠 JS 渲染时，非 JS 爬虫拿不到文章入口）`);
  } else {
    const links = (idx.body.match(/href="(?:https:\/\/xn--4gq\.chat)?\/posts\/[a-z0-9-]+\.html"/g) || []).length;
    const h1 = (idx.body.match(/<h1[\s>]/gi) || []).length;
    links >= 20 ? pass('/posts/ 静态文章链接', `${links} 条`) : fail('/posts/ 静态文章链接', `${links} 条，应等于文章总数`);
    h1 === 1 ? pass('/posts/ 单 h1') : fail('/posts/ 单 h1', `h1=${h1}`);
  }

  /* ---------- 5. 数字口径一致性 ---------- */
  const home = await fetchText(`${BASE}/`);
  if (home.status === 200) {
    const claimed = [...home.body.matchAll(/(\d{2,3})\s*篇/g)].map((m) => Number(m[1]));
    const actual = postUrls.length;
    const maxClaim = claimed.length ? Math.max(...claimed) : 0;
    if (maxClaim && actual && maxClaim !== actual) {
      warn('文章数口径', `首页宣称 ${maxClaim} 篇，实际可抓取 ${actual} 篇 —— AI 引用时会自相矛盾，建议统一`);
    } else if (maxClaim) pass('文章数口径', `${actual} 篇一致`);
  }

  /* ---------- 输出 ---------- */
  const fails = results.filter((r) => !r.ok);
  const warns = results.filter((r) => r.warn);
  for (const r of results) {
    const tag = r.ok ? (r.warn ? 'WARN' : 'PASS') : 'FAIL';
    console.log(`${tag}  ${r.name}${r.msg ? ' — ' + r.msg : ''}`);
  }
  console.log(`\n合计 ${results.length} 项：PASS ${results.filter((r) => r.ok && !r.warn).length} · WARN ${warns.length} · FAIL ${fails.length}`);
  process.exit(fails.length ? 1 : 0);
})();
