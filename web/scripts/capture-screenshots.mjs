#!/usr/bin/env node
/**
 * Fresh homepage screenshots of the live client sites → public/images/work/<slug>.jpg
 * and the manifest src/content/screenshots.ts (used by ProjectVisual).
 *
 * One-time setup (does not change package.json):
 *   npm i --no-save playwright
 *   npx playwright install chromium
 * Then:
 *   npm run screenshots              # all sites below
 *   npm run screenshots -- idsa aprico   # only these
 *   npm run screenshots -- --index-only  # no browser: just list your own JPGs
 *                                        # (public/images/work/<slug>.jpg, 1600×1000) in the manifest
 *
 * Look at every image afterwards. If a cookie banner or a popup is still
 * visible, run that one again or take it by hand (1600×1000 JPG, same name).
 * A Sanity "cover" image always wins over these files.
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * slug → live URL. Only projects that are public on the site AND whose link is
 * the site you actually built. Commented out = waiting for Marko's decision.
 */
const SITES = {
  zignify: 'https://zignify.net/',
  idsa: 'https://www.idsociety.org/',
  'lumina-lumiere': '', // no public link in projects.ts — add one to capture
  'social-hype': 'https://socialhype.ca/',
  'swan-learning-center': 'https://www.swanlearningcenter.com/',
  kudanil: 'https://kudanil.com/',
  aprico: 'https://www.aprico.life/',
  'septeni-global': 'https://www.septeniglobal.com/',
  'jdh-capital': 'https://www.jdhcap.com/',
  // 'mitsubishi-electric': 'https://mitsubishielectric.kencar.net/', // open question: may the link stay public?
  // 'ses-intelsat': 'https://www.ses.com/', // ses.com is not the site you built — use a screenshot of your own work instead
};

// Hide the usual cookie / chat widgets so they do not cover the page.
const HIDE_CSS = `
  [id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i],
  #CybotCookiebotDialog, .cky-consent-container, #onetrust-banner-sdk, .cmplz-cookiebanner,
  [id*="gdpr" i], [class*="gdpr" i], iframe[src*="intercom"], iframe[src*="crisp"],
  [class*="popup" i][style*="fixed"], .klaviyo-form, #hubspot-messages-iframe-container { display: none !important; }
  html, body { overflow: auto !important; }
`;

const W = 1600;
const H = 1000;
const indexOnly = process.argv.includes('--index-only');
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));

let chromium;
if (!indexOnly) {
  try {
    ({ chromium } = await import('playwright'));
  } catch {
    console.error('Playwright is missing. Run:\n  npm i --no-save playwright\n  npx playwright install chromium');
    process.exit(1);
  }
}

const outDir = join('public', 'images', 'work');
mkdirSync(outDir, { recursive: true });

const manifestPath = join('src', 'content', 'screenshots.ts');
const existing = {};
if (existsSync(manifestPath)) {
  for (const m of readFileSync(manifestPath, 'utf8').matchAll(/'([a-z0-9-]+)': \{ src: '([^']+)', width: (\d+), height: (\d+), date: '([^']+)' \}/g)) {
    existing[m[1]] = { src: m[2], width: Number(m[3]), height: Number(m[4]), date: m[5] };
  }
}

const today = new Date().toISOString().slice(0, 10);
const results = { ...existing };
const browser = indexOnly ? null : await chromium.launch();
const context = browser ? await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, locale: 'en-GB' }) : null;

for (const [slug, url] of indexOnly ? [] : Object.entries(SITES)) {
  if (!url || (only.length && !only.includes(slug))) continue;
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
  } catch {
    // Some sites never go fully idle (chat widgets, analytics) — the page is usually there anyway.
  }
  try {
    await page.addStyleTag({ content: HIDE_CSS });
    await page.waitForTimeout(2500); // fonts, hero animations
    const file = join(outDir, `${slug}.jpg`);
    await page.screenshot({ path: file, type: 'jpeg', quality: 82, clip: { x: 0, y: 0, width: W, height: H } });
    results[slug] = { src: `/images/work/${slug}.jpg`, width: W, height: H, date: today };
    console.log(`✓ ${slug}  ${url}`);
  } catch (e) {
    console.error(`✗ ${slug}  ${url}  (${e.message.split('\n')[0]})`);
  }
  await page.close();
}
if (browser) await browser.close();

// Your own screenshots (e.g. mitsubishi-electric.jpg) join the manifest too — 1600×1000 expected.
for (const file of readdirSync(outDir).filter((f) => /^[a-z0-9-]+\.(jpe?g|webp|png)$/.test(f))) {
  const slug = file.replace(/\.(jpe?g|webp|png)$/, '');
  if (!results[slug] || results[slug].src !== `/images/work/${file}`) {
    results[slug] = { src: `/images/work/${file}`, width: W, height: H, date: statSync(join(outDir, file)).mtime.toISOString().slice(0, 10) };
  }
}

const lines = Object.entries(results)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([slug, s]) => `  '${slug}': { src: '${s.src}', width: ${s.width}, height: ${s.height}, date: '${s.date}' },`);

writeFileSync(
  manifestPath,
  `/**
 * Local project screenshots — GENERATED by \`npm run screenshots\`
 * (scripts/capture-screenshots.mjs). Do not edit by hand.
 * Order of use in ProjectVisual: Sanity cover → this file → generated visual.
 */
export interface Screenshot {
  src: string;
  width: number;
  height: number;
  /** yyyy-mm-dd the screenshot was taken. */
  date: string;
}

export const screenshots: Record<string, Screenshot> = {
${lines.join('\n')}
};
`,
);
console.log(`\n${lines.length} screenshot(s) in ${manifestPath}. Check every image in public/images/work/ before you commit.`);
