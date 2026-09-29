/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

'use strict';

// One-shot migration of website/docs to the react.dev-style structure.
// Driven by scripts/content-map.js. Usage: node scripts/migrate-content.js
//
// - git mv every mapped file
// - rewrite frontmatter (id, title, slug, sidebar_label, sidebar_custom_props)
// - rewrite relative markdown links and MDX imports between docs
// - rewrite absolute /docs/... links in docs and blog posts
// - remove DocsRating usages
// - add a <Wip /> marker to every migrated page
// - write scripts/redirects.json (old URL -> new URL)

const fs = require('fs');
const path = require('path');
const {execFileSync} = require('child_process');
const {entries, extraRedirects} = require('./content-map');

const WEBSITE = path.resolve(__dirname, '..');
const DOCS = path.join(WEBSITE, 'docs');
const BLOG = path.join(WEBSITE, 'blog');

function read(p) {
  return fs.readFileSync(p, 'utf8');
}

function parseFrontmatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) {
    return {fm: {}, body: src, raw: null};
  }
  const fm = {};
  const lines = m[1].split(/\r?\n/);
  let key = null;
  for (const line of lines) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (kv) {
      key = kv[1];
      let value = kv[2];
      if (value === '') {
        fm[key] = [];
      } else {
        if (/^(['"]).*\1$/.test(value)) {
          value = value.slice(1, -1);
        }
        fm[key] = value;
      }
    } else if (key && /^\s*-\s+/.test(line) && Array.isArray(fm[key])) {
      fm[key].push(line.replace(/^\s*-\s+/, ''));
    }
  }
  return {fm, body: src.slice(m[0].length), raw: m[0]};
}

function yamlString(v) {
  if (/^[A-Za-z0-9_./@<>()-]+$/.test(v) && !/^[@<]/.test(v)) {
    return v;
  }
  return JSON.stringify(v);
}

function serializeFrontmatter(fm) {
  const out = ['---'];
  for (const [k, v] of Object.entries(fm)) {
    if (v == null) continue;
    if (Array.isArray(v)) {
      if (v.length === 0) continue;
      out.push(`${k}:`);
      v.forEach(item => out.push(`  - ${item}`));
    } else if (typeof v === 'object') {
      out.push(`${k}:`);
      Object.entries(v).forEach(([kk, vv]) => out.push(`  ${kk}: ${yamlString(String(vv))}`));
    } else {
      out.push(`${k}: ${yamlString(String(v))}`);
    }
  }
  out.push('---', '');
  return out.join('\n');
}

function normalizeUrl(u) {
  let s = u.split('#')[0].split('?')[0];
  if (!s.startsWith('/')) s = '/' + s;
  if (!s.endsWith('/')) s += '/';
  return s;
}

// ---------------------------------------------------------------------------
// Build lookup tables
// ---------------------------------------------------------------------------
const byOldFile = new Map();
const oldUrlToNew = new Map(); // normalized old URL -> new URL
entries.forEach(e => {
  const abs = path.join(DOCS, e.from);
  if (!fs.existsSync(abs)) {
    console.warn(`[skip] missing source ${e.from}`);
    return;
  }
  const {fm} = parseFrontmatter(read(abs));
  let oldUrl;
  if (fm.slug) {
    oldUrl = '/docs' + (fm.slug.startsWith('/') ? fm.slug : '/' + fm.slug);
  } else {
    oldUrl = '/docs/' + e.from.replace(/\.mdx?$/, '');
  }
  e.oldUrl = normalizeUrl(oldUrl);
  e.oldFm = fm;
  byOldFile.set(e.from, e);
  if (e.url) {
    oldUrlToNew.set(e.oldUrl, e.url);
    // "next" (current docs) URLs as well
    oldUrlToNew.set(normalizeUrl(e.oldUrl.replace(/^\/docs\//, '/docs/next/')), e.url);
  }
});
extraRedirects.forEach(([from, to]) => {
  if (!oldUrlToNew.has(normalizeUrl(from))) oldUrlToNew.set(normalizeUrl(from), to);
});

function mapUrl(oldAbsUrl) {
  const [pathPart, hash] = oldAbsUrl.split('#');
  const key = normalizeUrl(pathPart);
  const target = oldUrlToNew.get(key);
  if (!target) return null;
  return target + (hash ? '#' + hash : '');
}

// ---------------------------------------------------------------------------
// Rewrite links inside a file
// ---------------------------------------------------------------------------
const unresolved = [];

function rewriteBody(body, entry) {
  const oldDir = path.dirname(path.join(DOCS, entry.from));
  const newDir = path.dirname(path.join(DOCS, entry.to));
  const oldUrlDir = entry.oldUrl; // ends with /

  // Split by fenced code blocks so we never touch code samples.
  const parts = body.split(/(```[\s\S]*?```)/g);
  return parts
    .map(part => {
      if (part.startsWith('```')) return part;
      // MDX imports of local .mdx partials
      part = part.replace(/^(import\s+[^;\n]+\s+from\s+)(['"])([^'"]+\.mdx?)\2(.*)$/gm, (m, pre, q, spec, post) => {
        if (!spec.startsWith('.') && !spec.startsWith('@site/docs/')) return m;
        const absOld = spec.startsWith('@site/docs/')
          ? path.join(DOCS, spec.replace('@site/docs/', ''))
          : path.resolve(oldDir, spec);
        const relOld = path.relative(DOCS, absOld);
        const target = byOldFile.get(relOld);
        const absNew = target ? path.join(DOCS, target.to) : absOld;
        let rel = path.relative(newDir, absNew);
        if (!rel.startsWith('.')) rel = './' + rel;
        return `${pre}${q}${rel}${q}${post}`;
      });
      // Markdown links
      part = part.replace(/(\]\()([^)\s]+)(\))/g, (m, open, href, close) => {
        const rewritten = rewriteHref(href, oldDir, newDir, oldUrlDir, entry);
        return rewritten ? `${open}${rewritten}${close}` : m;
      });
      // JSX href/to="..."
      part = part.replace(/((?:href|to)=["'])([^"']+)(["'])/g, (m, open, href, close) => {
        const rewritten = rewriteHref(href, oldDir, newDir, oldUrlDir, entry);
        return rewritten ? `${open}${rewritten}${close}` : m;
      });
      return part;
    })
    .join('');
}

function rewriteHref(href, oldDir, newDir, oldUrlDir, entry) {
  if (/^(https?:|mailto:|#)/.test(href)) return null;
  const [pathPart, hash] = href.split('#');
  const suffix = hash ? '#' + hash : '';
  // File-relative link to an .mdx file
  if (/\.mdx?$/.test(pathPart)) {
    const absOld = pathPart.startsWith('@site/docs/')
      ? path.join(DOCS, pathPart.replace('@site/docs/', ''))
      : path.resolve(oldDir, pathPart);
    const relOld = path.relative(DOCS, absOld);
    const target = byOldFile.get(relOld);
    if (!target) {
      if (!fs.existsSync(absOld)) unresolved.push(`${entry.from}: ${href}`);
      return null;
    }
    let rel = path.relative(newDir, path.join(DOCS, target.to));
    if (!rel.startsWith('.')) rel = './' + rel;
    return rel + suffix;
  }
  // Absolute /docs/... URL
  if (pathPart.startsWith('/docs')) {
    const mapped = mapUrl(pathPart);
    if (mapped) return mapped + suffix;
    unresolved.push(`${entry.from}: ${href}`);
    return null;
  }
  if (pathPart.startsWith('/')) {
    const mapped = mapUrl(pathPart);
    return mapped ? mapped + suffix : null;
  }
  // URL-relative link (resolved against the old page URL)
  if (pathPart.startsWith('.') || /^[a-z0-9-]/i.test(pathPart)) {
    const abs = new URL(pathPart, 'https://relay.dev' + oldUrlDir).pathname;
    const mapped = mapUrl(abs);
    if (mapped) return mapped + suffix;
    unresolved.push(`${entry.from}: ${href} (resolved ${abs})`);
    return null;
  }
  return null;
}

function stripDocsRating(body) {
  return body
    .replace(/^import DocsRating from ['"]@site\/src\/core\/DocsRating['"];?\s*$/gm, '')
    .replace(/^\s*<DocsRating\s*\/>\s*$/gm, '');
}

function addWip(body) {
  if (/<Wip\b/.test(body)) return body;
  const lines = body.split('\n');
  // after leading imports
  let i = 0;
  while (i < lines.length && (lines[i].trim() === '' || lines[i].startsWith('import '))) i++;
  // if an H1 follows, place the marker after it
  let insertAt = i;
  for (let j = i; j < Math.min(lines.length, i + 5); j++) {
    if (/^# /.test(lines[j])) {
      insertAt = j + 1;
      break;
    }
  }
  lines.splice(insertAt, 0, '', '<Wip />', '');
  return lines.join('\n').replace(/\n{4,}/g, '\n\n\n');
}

function gitMv(from, to) {
  // Retry a few times: IDE git watchers occasionally hold .git/index.lock.
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      execFileSync('git', ['mv', '-f', from, to], {cwd: WEBSITE, stdio: 'pipe'});
      return;
    } catch (e) {
      if (attempt === 9 || !String(e.stderr).includes('index.lock')) throw e;
      const until = Date.now() + 300;
      while (Date.now() < until) {}
    }
  }
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------
const redirects = [];
entries.forEach(entry => {
  if (!byOldFile.has(entry.from)) return;
  const absOld = path.join(DOCS, entry.from);
  const absNew = path.join(DOCS, entry.to);
  const src = read(absOld);
  const {fm, body} = parseFrontmatter(src);

  let newBody = rewriteBody(body, entry);
  newBody = stripDocsRating(newBody);

  let out;
  if (entry.partial) {
    out = newBody;
  } else {
    const id = path.basename(entry.to, '.mdx');
    // Title: prefer the explicit new title, keep the H1 text if the body has one.
    const h1 = newBody.match(/^# (.+)$/m);
    const title = entry.title ?? fm.title ?? (h1 ? h1[1] : id);
    if (h1) {
      // Remove the in-body H1: the theme renders the title from frontmatter.
      newBody = newBody.replace(/^# .+\n?/m, '');
    }
    const newFm = {
      id,
      title,
      slug: entry.url,
      sidebar_label: entry.label ?? title,
      description: fm.description ?? undefined,
      keywords: Array.isArray(fm.keywords) && fm.keywords.length ? fm.keywords : undefined,
    };
    const custom = {};
    if (entry.tag) custom.tag = entry.tag;
    if (entry.version) custom.version = entry.version;
    if (Object.keys(custom).length) newFm.sidebar_custom_props = custom;
    // Preserve other frontmatter keys we don't manage
    Object.entries(fm).forEach(([k, v]) => {
      if (!(k in newFm) && !['id', 'title', 'slug', 'sidebar_label', 'hide_title'].includes(k)) newFm[k] = v;
    });
    newBody = addWip(newBody);
    out = serializeFrontmatter(newFm) + '\n' + newBody.replace(/^\n+/, '');
    redirects.push({from: entry.oldUrl, to: entry.url});
    redirects.push({from: normalizeUrl(entry.oldUrl.replace(/^\/docs\//, '/docs/next/')), to: entry.url});
  }

  fs.mkdirSync(path.dirname(absNew), {recursive: true});
  if (absOld !== absNew) {
    gitMv(absOld, absNew);
  }
  fs.writeFileSync(absNew, out);
  console.log(`moved ${entry.from} -> ${entry.to}`);
});

// Blog: rewrite absolute /docs links
fs.readdirSync(BLOG)
  .filter(f => /\.mdx?$/.test(f))
  .forEach(f => {
    const p = path.join(BLOG, f);
    const src = read(p);
    const fake = {from: 'blog/' + f, oldUrl: '/blog/'};
    const parts = src.split(/(```[\s\S]*?```)/g);
    const out = parts
      .map(part => {
        if (part.startsWith('```')) return part;
        return part.replace(/(\]\()([^)\s]+)(\))/g, (m, open, href, close) => {
          if (!href.startsWith('/docs')) return m;
          const [pathPart, hash] = href.split('#');
          const mapped = mapUrl(pathPart);
          if (!mapped) {
            unresolved.push(`${fake.from}: ${href}`);
            return m;
          }
          return `${open}${mapped}${hash ? '#' + hash : ''}${close}`;
        });
      })
      .join('');
    if (out !== src) {
      fs.writeFileSync(p, out);
      console.log(`rewrote links in blog/${f}`);
    }
  });

extraRedirects.forEach(([from, to]) => redirects.push({from: normalizeUrl(from), to}));

// Dedupe
const seen = new Set();
const finalRedirects = redirects.filter(r => {
  const k = r.from;
  if (seen.has(k) || r.to == null) return false;
  seen.add(k);
  return true;
});
fs.writeFileSync(path.join(__dirname, 'redirects.json'), JSON.stringify(finalRedirects, null, 2) + '\n');
console.log(`\nwrote ${finalRedirects.length} redirects to scripts/redirects.json`);

// Remove now-empty directories
function prune(dir) {
  if (!fs.existsSync(dir)) return;
  fs.readdirSync(dir).forEach(f => {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) prune(p);
  });
  if (fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
}
['getting-started', 'tutorial', 'guided-tour', 'guides', 'api-reference', 'principles-and-architecture', 'debugging', 'error-reference', 'glossary'].forEach(d => prune(path.join(DOCS, d)));

if (unresolved.length) {
  console.log('\nUnresolved links (fix by hand):');
  unresolved.forEach(u => console.log('  ' + u));
}
