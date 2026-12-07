#!/usr/bin/env node
/**
 * Internal link check for the static export (master prompt §2, §10).
 * Run after `npm run build`:  node scripts/check-links.mjs [out]
 *
 * Every href="/..." in every out/**.html must resolve to a built file or a
 * redirect in public/_redirects. External links are NOT checked here (no
 * network in CI by design) — run `node scripts/check-links.mjs out --external`
 * on your own machine to HEAD-check them.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'out';
const external = process.argv.includes('--external');

const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html')) files.push(p);
  }
})(out);

const redirects = new Set(
  existsSync('public/_redirects')
    ? readFileSync('public/_redirects', 'utf8')
        .split('\n')
        .filter((l) => l.trim() && !l.startsWith('#'))
        .map((l) => l.split(/\s+/)[0].replace(/\*$/, ''))
    : [],
);

const exists = (path) => {
  const clean = decodeURIComponent(path.split(/[?#]/)[0]);
  if (clean === '' || clean === '/') return existsSync(join(out, 'index.html'));
  if ([...redirects].some((r) => r && (clean === r || (r.endsWith('/') && clean.startsWith(r))))) return true;
  const p = join(out, clean);
  return existsSync(p) && statSync(p).isFile() ? true : existsSync(join(p, 'index.html')) || existsSync(`${p.replace(/\/$/, '')}.html`);
};

const broken = new Map();
const outside = new Set();
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = m[1].replace(/&amp;/g, '&');
    if (url.startsWith('/') && !url.startsWith('//')) {
      if (!exists(url)) (broken.get(url) ?? broken.set(url, new Set()).get(url)).add(file.replace(`${out}/`, ''));
    } else if (/^https?:\/\//.test(url)) outside.add(url);
  }
}

console.log(`checked ${files.length} pages`);
if (broken.size) {
  console.error(`✗ ${broken.size} broken internal link(s):`);
  for (const [url, pages] of broken) console.error(`  ${url}  ← ${[...pages].slice(0, 3).join(', ')}`);
}

if (external) {
  let bad = 0;
  for (const url of outside) {
    try {
      const res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(10000) });
      if (res.status >= 400) {
        bad++;
        console.error(`  ${res.status}  ${url}`);
      }
    } catch (e) {
      bad++;
      console.error(`  ERR  ${url}  (${e.message})`);
    }
  }
  console.log(`external: ${outside.size} checked, ${bad} failing`);
}

process.exit(broken.size ? 1 : 0);
