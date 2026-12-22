#!/usr/bin/env node
/**
 * Zero-dependency local Jekyll preview compiler & static verifier.
 * Usage:
 *   node scripts/preview.mjs           -> Compile _site/ and serve http://127.0.0.1:4000
 *   node scripts/preview.mjs --verify  -> Compile and verify all routes, assets, and content rules
 */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, '_site');
const verifyMode = process.argv.includes('--verify');
const buildOnly = process.argv.includes('--build-only') || verifyMode;
const portArg = process.argv.find(a => a.startsWith('--port='));
const PORT = portArg ? Number(portArg.split('=')[1]) : 4000;

const site = {
  title: 'Tao Fang',
  description: 'Tao Fang — Personal engineering and research homepage. Multi-Agent Systems, Model Context Protocol (MCP), Full-Stack & Backend Architecture, and Applied Deep Learning.',
  url: '',
  baseurl: '',
  time: new Date().toISOString(),
  owner: {
    name: 'Tao Fang',
    avatar: 'avatar.jpg',
    affiliation: 'Xiamen University · Institute of Artificial Intelligence',
    email: 'ningyan@jxnu.edu.cn',
    github: 'iftheones'
  },
  links: [
    { title: 'About Me', url: '/' },
    { title: 'Projects', url: '/projects/' },
    { title: 'Publications', url: '/publications/' }
  ]
};

function parseFrontMatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].replace(/^["']|["']$/g, '');
  }
  return { data, body: m[2] };
}

function renderInlineMd(text) {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

function markdownToHtml(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let inList = false;
  let htmlBlockDepth = 0;

  for (let rawLine of lines) {
    const trimmed = rawLine.trim();

    if (/^<(div|table|figure|svg|p|ul|section)\b/i.test(trimmed)) {
      if (inList) { out.push('</ul>'); inList = false; }
      const opens = (rawLine.match(/<(div|table|figure|svg|section)\b/gi) || []).length;
      const closes = (rawLine.match(/<\/(div|table|figure|svg|section)>/gi) || []).length;
      htmlBlockDepth += (opens - closes);
      out.push(rawLine);
      continue;
    }
    if (htmlBlockDepth > 0) {
      const opens = (rawLine.match(/<(div|table|figure|svg|section)\b/gi) || []).length;
      const closes = (rawLine.match(/<\/(div|table|figure|svg|section)>/gi) || []).length;
      htmlBlockDepth = Math.max(0, htmlBlockDepth + opens - closes);
      out.push(rawLine);
      continue;
    }

    if (trimmed === '') {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push('');
      continue;
    }

    if (/^---\s*$/.test(trimmed)) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push('<hr>');
    } else if (/^###\s+(.+)$/.test(trimmed)) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<h3>${renderInlineMd(trimmed.replace(/^###\s+/, ''))}</h3>`);
    } else if (/^##\s+(.+)$/.test(trimmed)) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<h2>${renderInlineMd(trimmed.replace(/^##\s+/, ''))}</h2>`);
    } else if (/^#\s+(.+)$/.test(trimmed)) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<h1>${renderInlineMd(trimmed.replace(/^#\s+/, ''))}</h1>`);
    } else if (/^-\s+(.+)$/.test(trimmed)) {
      if (!inList) { out.push('<ul>'); inList = true; }
      out.push(`<li>${renderInlineMd(trimmed.replace(/^-\s+/, ''))}</li>`);
    } else if (trimmed.startsWith('<')) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(rawLine);
    } else {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<p>${renderInlineMd(trimmed)}</p>`);
    }
  }
  if (inList) out.push('</ul>');
  return out.join('\n');
}

function getProp(obj, expr) {
  return expr.trim().split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : ''), obj);
}

function evalExpr(expr, ctx) {
  const parts = expr.split('|').map(s => s.trim());
  let val = parts[0];
  if ((val.startsWith("'") && val.endsWith("'")) || (val.startsWith('"') && val.endsWith('"'))) {
    val = val.slice(1, -1);
  } else {
    val = getProp(ctx, val);
  }
  for (let i = 1; i < parts.length; i++) {
    const f = parts[i];
    let m;
    if (f === 'relative_url') {
      val = String(val);
    } else if ((m = f.match(/^append:\s*(.+)$/))) {
      let rhs = m[1].trim();
      rhs = (rhs.startsWith("'") || rhs.startsWith('"')) ? rhs.slice(1, -1) : getProp(ctx, rhs);
      val = String(val) + String(rhs);
    } else if ((m = f.match(/^replace:\s*'([^']*)',\s*'([^']*)'$/))) {
      val = String(val).split(m[1]).join(m[2]);
    } else if (f.startsWith('date:')) {
      val = String(new Date().getFullYear());
    }
  }
  return val;
}

function renderLiquid(tpl, ctx) {
  tpl = tpl.replace(/\{%\s*include\s+([a-zA-Z0-9_.-]+)\s*%\}/g, (_, inc) => {
    const p = path.join(ROOT, '_includes', inc);
    return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
  });
  tpl = tpl.replace(/\{%\s*assign\s+current_url\s*=\s*page\.url\s*\|\s*replace:'index\.html',''\s*%\}/g, '');
  tpl = tpl.replace(/\{%\s*for\s+link\s+in\s+site\.links\s*%\}([\s\S]*?)\{%\s*endfor\s*%\}/g, (_, inner) => {
    const cur = (ctx.page.url || '/').replace('index.html', '');
    return ctx.site.links.map(link => {
      let chunk = inner.replace(/\{%\s*if\s+current_url\s*==\s*link\.url\s*%\}([\s\S]*?)\{%\s*endif\s*%\}/g,
        (__, cls) => (cur === link.url ? cls : ''));
      return renderLiquid(chunk, { ...ctx, link });
    }).join('');
  });
  tpl = tpl.replace(/\{%\s*if\s+([a-zA-Z0-9_.]+)\s*%\}([\s\S]*?)(?:\{%\s*else\s*%\}([\s\S]*?))?\{%\s*endif\s*%\}/g,
    (_, cond, truthy, falsy = '') => (getProp(ctx, cond) ? truthy : falsy));
  tpl = tpl.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_, expr) => {
    if (expr.trim() === 'content') return ctx.content || '';
    return String(evalExpr(expr, ctx));
  });
  return tpl;
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function buildSite() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  copyDir(path.join(ROOT, 'assets'), path.join(OUT, 'assets'));
  copyDir(path.join(ROOT, 'images'), path.join(OUT, 'images'));

  const layout = fs.readFileSync(path.join(ROOT, '_layouts', 'page.html'), 'utf8');
  const pages = [
    { file: 'index.md', url: '/', out: 'index.html' },
    { file: 'projects.md', url: '/projects/', out: 'projects/index.html' },
    { file: 'publications.md', url: '/publications/', out: 'publications/index.html' }
  ];

  for (const p of pages) {
    const raw = fs.readFileSync(path.join(ROOT, p.file), 'utf8');
    const { data, body } = parseFrontMatter(raw);
    const pageCtx = { ...data, url: p.url };
    const renderedBody = renderLiquid(markdownToHtml(body), { site, page: pageCtx });
    const fullHtml = renderLiquid(layout, { site, page: pageCtx, content: renderedBody });
    const outPath = path.join(OUT, p.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, fullHtml, 'utf8');
  }
  console.log(`[build] Compiled ${pages.length} pages into ${OUT}`);
}

buildSite();

if (verifyMode) {
  const pages = ['index.html', 'projects/index.html', 'publications/index.html'];
  const errors = [];
  const forbiddenPatterns = [
    { re: /GASST/i, name: 'GASST' },
    { re: /1\s*\/\s*198/, name: '1/198 rank' },
    { re: /ICPC/i, name: 'ICPC' },
    { re: /MCM|Finalist/i, name: 'MCM/Finalist' },
    { re: /\b(?:Slurm|Singularity|398)\b|3\.15\s*PB/i, name: 'HPC cluster details' },
    { re: /[\u4e00-\u9fff]/, name: 'Chinese characters in HTML' }
  ];

  for (const p of pages) {
    const full = path.join(OUT, p);
    if (!fs.existsSync(full)) { errors.push('Missing: ' + p); continue; }
    const html = fs.readFileSync(full, 'utf8');
    if (html.includes('{{') || html.includes('{%')) errors.push('Unrendered Liquid in ' + p);
    if (!html.includes('data-theme="dark"')) errors.push('Missing default dark theme on ' + p);
    const proseOnly = html.replace(/<svg[\s\S]*?<\/svg>/gi, '');
    for (const pat of forbiddenPatterns) {
      if (pat.re.test(proseOnly)) errors.push(`${p} contains forbidden item: ${pat.name}`);
    }
    const refs = [...html.matchAll(/(?:src|href|data-full)="(\/[^"]*)"/g)].map(m => m[1]);
    for (const ref of refs) {
      if (ref.startsWith('//')) continue;
      const target = path.join(OUT, ref.endsWith('/') ? ref + 'index.html' : ref);
      if (!fs.existsSync(target)) errors.push(`${p} -> broken ref: ${ref}`);
      else if (fs.statSync(target).size === 0) errors.push(`${p} -> empty asset: ${ref}`);
    }
    console.log(`[OK] ${p} (${html.length} bytes, ${refs.length} local refs & rules verified)`);
  }
  if (errors.length) {
    console.error('VERIFICATION FAILED:', errors);
    process.exit(1);
  }
  console.log('ALL CHECKS PASSED: 0 ERRORS');
} else if (!buildOnly) {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg'
  };
  http.createServer((req, res) => {
    let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    if (urlPath.endsWith('/')) urlPath += 'index.html';
    let filePath = path.join(OUT, urlPath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  }).listen(PORT, '127.0.0.1', () => {
    console.log(`[preview] Serving portfolio at http://127.0.0.1:${PORT}`);
  });
}
