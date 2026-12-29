// tools/check-js-syntax.mjs — G7：全站 HTML 内嵌 <script> + 自写独立 JS 语法静态校验（不执行代码）。
//
//   node tools/check-js-syntax.mjs            # 扫描根目录 + posts/ 全部 HTML
//
// 背景：2026-12-23 英文标题 `The "You" View` 的 ASCII 双引号未转义，截断 JS 字符串，
//       tech/leisure 整站脚本崩溃、文章区空白（正文 3.7k 字）。本闸门让此类事故在部署前即被拦截。
// 规则：跳过 src 外链脚本、ld+json / application/json 数据块、type="module"（vm.Script 不支持模块语法）。
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT_RE = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;

const files = [
  ...readdirSync(ROOT).filter(f => f.endsWith('.html')).map(f => join(ROOT, f)),
  ...readdirSync(join(ROOT, 'posts')).filter(f => f.endsWith('.html')).map(f => join(ROOT, 'posts', f)),
];
const standalone = [
  ...readdirSync(ROOT).filter(f => f.endsWith('.js')).map(f => join(ROOT, f)),
  ...['assets/js', 'assets/data'].flatMap(d => {
    const p = join(ROOT, d);
    return readdirSync(p, { withFileTypes: true }).flatMap(e =>
      e.isDirectory()
        ? readdirSync(join(p, e.name)).filter(f => f.endsWith('.js')).map(f => join(p, e.name, f))
        : e.name.endsWith('.js') ? [join(p, e.name)] : []);
  }),
];

let bad = 0, blocks = 0;
for (const file of standalone) {
  blocks++;
  try {
    new vm.Script(readFileSync(file, 'utf8'), { filename: file });
  } catch (e) {
    bad++;
    console.error(`✗ ${file.slice(ROOT.length + 1)}：${e.message}`);
  }
}
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(SCRIPT_RE)) {
    const tag = m[0].slice(0, m[0].indexOf('>') + 1);
    if (/\bsrc\s*=|ld\+json|application\/json|type\s*=\s*["']module/i.test(tag)) continue;
    const code = m[1];
    if (!code.trim()) continue;
    blocks++;
    // 该脚本块在 HTML 中的起始行（1 基），用于把 JS 行号换算回 HTML 行号
    const baseLine = html.slice(0, m.index).split('\n').length;
    try {
      new vm.Script(code, { filename: file });
    } catch (e) {
      bad++;
      const rel = file.slice(ROOT.length + 1);
      const mm = /:(\d+)\n/.exec(e.stack || '');
      const jsLine = mm ? Number(mm[1]) : 0;
      console.error(`✗ ${rel}  HTML 约第 ${baseLine + jsLine - 1} 行：${e.message}`);
      const srcLine = code.split('\n')[jsLine - 1];
      if (srcLine) console.error(`    ${srcLine.trim().slice(0, 160)}`);
    }
  }
}
console.log(bad
  ? `\nG7 FAIL：${bad} 个脚本块语法错误（共检查 ${files.length} 页 / ${blocks} 块）`
  : `G7 PASS：${files.length} 页 / ${blocks} 个脚本（内嵌+独立文件）语法全部合法`);
process.exit(bad ? 1 : 0);
