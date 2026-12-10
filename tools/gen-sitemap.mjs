#!/usr/bin/env node
/**
 * gen-sitemap.mjs —— 从构建产物目录自动生成 sitemap.xml
 *
 * 解决的问题：手写 sitemap 的 lastmod 会长期停在某一天（本站现在停在 2026-11-18），
 * AI 爬虫与搜索引擎会把「站点很久没更新」当作低优先级信号。
 *
 * 用法（在项目根目录）：
 *   node tools/gen-sitemap.mjs dist
 *   node tools/gen-sitemap.mjs .                 # 若站点是根目录直出
 *   SITE_ORIGIN=https://xn--4gq.chat node tools/gen-sitemap.mjs dist
 *
 * lastmod 取值优先级：
 *   1) 页面 JSON-LD 里的 dateModified
 *   2) 页面 JSON-LD 里的 datePublished
 *   3) 文件 mtime
 */

import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = process.argv[2] || '.';
const ORIGIN = (process.env.SITE_ORIGIN || 'https://xn--4gq.chat').replace(/\/+$/, '');

const SKIP_DIRS = new Set(['node_modules', '.git', 'assets', 'src', 'tools', '.github', 'drafts', 'tests']);
// 404 不入库；deep-space.html 是 particle-earth-hand.html 的别名页（canonical 指向后者），不单独进 sitemap
const SKIP_FILES = new Set(['404.html', 'deep-space.html']);

/** 递归找出所有 .html */
function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.')) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (SKIP_DIRS.has(name)) continue;
      walk(full, out);
    } else if (name.endsWith('.html') && !SKIP_FILES.has(name)) {
      out.push(full);
    }
  }
  return out;
}

/** 深度搜索对象里的指定字段 */
function deepFind(node, keys, acc = {}) {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    for (const item of node) deepFind(item, keys, acc);
    return acc;
  }
  for (const [k, v] of Object.entries(node)) {
    if (keys.includes(k) && typeof v === 'string' && !acc[k]) acc[k] = v;
    if (v && typeof v === 'object') deepFind(v, keys, acc);
  }
  return acc;
}

/** 从 HTML 中提取 JSON-LD 里的日期 */
function datesFromHtml(html) {
  const out = {};
  const re = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    try {
      const data = JSON.parse(m[1]);
      const found = deepFind(data, ['dateModified', 'datePublished']);
      if (found.dateModified) out.dateModified = found.dateModified;
      if (found.datePublished) out.datePublished = found.datePublished;
    } catch {
      /* 单个坏块不影响整体 */
    }
  }
  return out;
}

const isoDay = (d) => new Date(d).toISOString().slice(0, 10);

function priorityFor(urlPath) {
  if (urlPath === '/') return '1.0';
  if (urlPath === '/tech.html') return '0.95';
  if (urlPath === '/services.html') return '0.9';
  if (urlPath === '/leisure.html') return '0.85';
  if (urlPath === '/posts/') return '0.85';
  if (urlPath.startsWith('/posts/')) return '0.7';
  return '0.7';
}

function changefreqFor(urlPath) {
  if (urlPath === '/' || urlPath === '/posts/' || urlPath === '/tech.html') return 'weekly';
  if (urlPath.startsWith('/posts/')) return 'monthly';
  return 'monthly';
}

const files = walk(ROOT);
const rows = files.map((full) => {
  let urlPath = '/' + relative(ROOT, full).split(sep).join('/');
  if (urlPath.endsWith('/index.html')) urlPath = urlPath.slice(0, -'index.html'.length);
  const html = readFileSync(full, 'utf8');
  const d = datesFromHtml(html);
  const lastmod = isoDay(d.dateModified || d.datePublished || statSync(full).mtime);
  return { urlPath, lastmod };
});

rows.sort((a, b) => a.urlPath.localeCompare(b.urlPath));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows
  .map(
    (r) => `  <url>
    <loc>${ORIGIN}${r.urlPath}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${changefreqFor(r.urlPath)}</changefreq>
    <priority>${priorityFor(r.urlPath)}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

writeFileSync(join(ROOT, 'sitemap.xml'), xml, 'utf8');
console.log(`sitemap.xml 已写入 ${join(ROOT, 'sitemap.xml')} · ${rows.length} 条 URL`);
const stale = rows.filter((r) => r.lastmod < '2026-11-01');
if (stale.length) {
  console.log(`提示：${stale.length} 条 URL 的 lastmod 早于 2026-11-01，确认这些页面是否真的没变过：`);
  for (const s of stale) console.log('  -', s.urlPath, s.lastmod);
}
