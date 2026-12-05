/**
 * Build a tagged link following docs/utm.md.
 * Usage: npx tsx scripts/utm.ts https://mkweb-dev.com/for-agencies/ coldemail email agencies-2026-12 [content]
 */
const [base, source, medium, campaign, content] = process.argv.slice(2);
if (!base || !source || !medium || !campaign) {
  process.stderr.write('Usage: utm.ts <url> <source> <medium> <campaign> [content]\n');
  process.exit(1);
}
const clean = (v: string) => v.trim().toLowerCase().replace(/\s+/g, '-');
const url = new URL(base);
url.searchParams.set('utm_source', clean(source));
url.searchParams.set('utm_medium', clean(medium));
url.searchParams.set('utm_campaign', clean(campaign));
if (content) url.searchParams.set('utm_content', clean(content));
process.stdout.write(url.toString() + '\n');
