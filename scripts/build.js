// Static build: copies public/ and src/ to dist/, renders content pages, sitemap and robots.
// Env: SITE_URL (default https://gerardd95.github.io/eu-einvoice-tool), ANALYTICS_SNIPPET (optional raw HTML, e.g. Cloudflare Web Analytics beacon).
import { cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { pages, SITE_NAME } from './pages.js';

const SITE = (process.env.SITE_URL || 'https://gerardd95.github.io/eu-einvoice-tool').replace(/\/$/, '');
const analytics = process.env.ANALYTICS_SNIPPET || '';

const layout = ({ title, description, slug, lang = 'en', body, jsonld }) => `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${SITE}${slug ? `/${slug}.html` : '/'}">
<link rel="stylesheet" href="style.css">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:type" content="website">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head><body>
<header><a class="brand" href="./">${SITE_NAME}</a><nav><a href="xrechnung.html">XRechnung</a><a href="factur-x.html">Factur-X</a><a href="e-factuur.html">E-factuur</a><a href="e-invoicing-eu.html">EU overview</a></nav></header>
${body.startsWith('<main') ? body : `<main class="prose">${body}</main>`}
<footer>Free formatting tool, no legal or tax advice. Your invoice data stays in your browser. <a href="privacy.html">Privacy</a> · <a href="disclaimer.html">Disclaimer</a></footer>
${analytics}
</body></html>`;

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('src', 'dist/src', { recursive: true });
for (const f of ['style.css', 'app.js', '_headers']) await cp(`public/${f}`, `dist/${f}`);

const home = await readFile('public/index.body.html', 'utf8');
await writeFile('dist/index.html', layout({
  title: 'Free EU e-invoice generator & validator: XRechnung, Factur-X, UBL',
  description: 'Create and validate EN 16931 e-invoices (XRechnung UBL, Factur-X/ZUGFeRD CII) for free in your browser. No signup, no upload.',
  body: home,
  jsonld: { '@context': 'https://schema.org', '@type': 'WebApplication', name: SITE_NAME, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, url: SITE },
}));
for (const p of pages) await writeFile(`dist/${p.slug}.html`, layout(p));

const urls = ['', ...pages.map((p) => `${p.slug}.html`)];
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${urls.length} pages for ${SITE}`);
