import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const config = JSON.parse(await readFile(new URL('./indexnow-config.json', import.meta.url), 'utf8'));
export const origin = config.origin;
export const key = config.key; // Public ownership proof, intentionally not a private credential.
export const keyLocation = `${origin}/${key}.txt`;
const stateVersion = 1;

export function canonicalURL(value) {
  const url = new URL(value);
  if (url.origin !== origin || url.username || url.password || url.search || url.hash) {
    throw new Error(`Not a public canonical StartSaldo URL: ${value}`);
  }
  return url.href;
}

export function sitemapURLs(xml) {
  if (!/<urlset\b/.test(xml) || !/<\/urlset>/.test(xml)) throw new Error('Invalid or incomplete sitemap');
  const urls = [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map((match) => canonicalURL(match[1].trim()
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')));
  if (!urls.length || urls.length > 10000) throw new Error('Unexpected sitemap size');
  return [...new Set(urls)].sort();
}

export function fingerprint(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  if (!main) throw new Error('Missing server-rendered main content');
  const title = html.match(/<title\b[^>]*>[\s\S]*?<\/title>/i)?.[0] ?? '';
  const metadata = (html.match(/<meta\b[^>]*>/gi) ?? []).filter((tag) => /(?:name|property)=["'](?:description|og:title|og:description)["']/i.test(tag)).sort().join('');
  const content = main.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/\s(?:class|style|id|data-[\w-]+)=(?:"[^"]*"|'[^']*')/gi, '').replace(/\s+/g, ' ').trim();
  return createHash('sha256').update(title + metadata + content).digest('hex');
}

export function changedURLs(previous, current) {
  return [...new Set([...Object.keys(previous), ...Object.keys(current)])]
    .filter((url) => previous[url] !== current[url]).map(canonicalURL).sort();
}

async function request(url, options = {}) {
  return fetch(url, { ...options, signal: AbortSignal.timeout(30000), redirect: 'error' });
}

export async function verifyKey(fetcher = request) {
  const response = await fetcher(keyLocation);
  if (response.status !== 200 || (await response.text()).trim() !== key) {
    throw new Error('The IndexNow key file is not published correctly on www.startsaldo.ch yet');
  }
}

export async function submit(urls, fetcher = request) {
  if (!urls.length) return undefined;
  const urlList = [...new Set(urls.map(canonicalURL))];
  if (urlList.length > 10000) throw new Error('IndexNow batch exceeds 10,000 URLs');
  const response = await fetcher('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList }),
  });
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`IndexNow rejected submission [${response.status}]: ${await response.text()}`);
  }
  console.log(`IndexNow ${response.status}: ${urlList.length} URLs received${response.status === 202 ? '; ownership verification pending' : ''}. This does not guarantee indexing.`);
  return response.status;
}

export async function run(args = process.argv.slice(2)) {
  const dryRun = args.includes('--dry-run');
  const testAt = args.indexOf('--test-url');
  if (testAt >= 0) {
    const url = canonicalURL(args[testAt + 1]);
    await verifyKey();
    const response = await request(url);
    if (response.status !== 200) throw new Error(`Test page is not reachable [${response.status}]`);
    await submit([url]);
    return;
  }
  // Refuse all submissions until the production key is really available.
  if (!dryRun) await verifyKey();
  const response = await request(`${origin}/sitemap.xml`);
  if (!response.ok) throw new Error(`Sitemap unavailable [${response.status}]`);
  const urls = sitemapURLs(await response.text());
  const current = {};
  // Sequential requests avoid a burst of crawler traffic on the production site.
  for (const url of urls) {
    const page = await request(url);
    if (page.status !== 200) throw new Error(`Public page unavailable [${page.status}]: ${url}`);
    const html = await page.text();
    const robots = (html.match(/<meta\b[^>]*name=["'](?:robots|bingbot)["'][^>]*>/gi) ?? []).join('');
    if (/noindex/i.test(robots + (page.headers.get('x-robots-tag') ?? ''))) throw new Error(`Sitemap contains a noindex page: ${url}`);
    current[url] = fingerprint(html);
  }
  const statePath = process.env['INDEXNOW_STATE_PATH'] ?? '.indexnow/state.json';
  let previous = {};
  try {
    const saved = JSON.parse(await readFile(statePath, 'utf8'));
    if (saved.version !== stateVersion || saved.origin !== origin || !saved.pages || typeof saved.pages !== 'object') throw new Error('Invalid IndexNow state');
    previous = saved.pages;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const changed = changedURLs(previous, current);
  console.log(`${urls.length} public pages checked; ${changed.length} new, changed or removed URLs.`);
  if (dryRun) { console.log('Dry run only; no submission or state changes.'); return; }
  await submit(changed);
  // Advance the baseline only after accepted submission; failures retry at the next run.
  await mkdir(dirname(statePath), { recursive: true });
  await writeFile(statePath, JSON.stringify({ version: stateVersion, origin, pages: current }, null, 2) + '\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  run().catch((error) => { console.error(error.message); process.exitCode = 1; });
}