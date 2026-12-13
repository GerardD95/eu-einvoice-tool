// Static build: copies public/ and src/ to dist/, renders localized home pages and content pages, sitemap (with hreflang) and robots.
// Env: SITE_URL (default https://gerardd95.github.io/eu-einvoice-tool), ANALYTICS_SNIPPET (optional raw HTML), SUPPORT_URL (optional).
import { cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { pages, SITE_NAME } from './pages.js';
import { pagesI18n } from './pages-i18n.js';
import { copy, homeBody } from './home.js';

const SITE = (process.env.SITE_URL || 'https://gerardd95.github.io/eu-einvoice-tool').replace(/\/$/, '');
const SUPPORT = process.env.SUPPORT_URL || 'https://github.com/GerardD95/eu-einvoice-tool/issues';
const analytics = process.env.ANALYTICS_SNIPPET || '';
const LANGS = ['en', 'de', 'nl'];
const NAMES = { en: 'English', de: 'Deutsch', nl: 'Nederlands' };
const homeSlug = (l) => (l === 'en' ? '' : `${l}/`);
const url = (slug) => `${SITE}/${slug}`;

const layout = ({ title, description, slug, lang = 'en', body, jsonld, alt = {} }) => {
  const t = copy[lang];
  const r = lang === 'en' ? '' : '../';
  const alts = { [lang]: slug, ...alt };
  const hreflang = Object.entries(alts).map(([l, s]) => `<link rel="alternate" hreflang="${l}" href="${url(s)}">`).join('\n')
    + (alts.en !== undefined ? `\n<link rel="alternate" hreflang="x-default" href="${url(alts.en)}">` : '');
  const switcher = LANGS.map((l) => {
    const target = alts[l] ?? homeSlug(l);
    return `<a href="${r}${target || './'}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`;
  }).join('');
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url(slug)}">
${hreflang}
<link rel="stylesheet" href="${r}style.css">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:type" content="website">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head><body>
<a class="skip" href="#main">${t.skip}</a>${t.skipForm?`<a class="skip" href="#gen-form">${t.skipForm}</a>`:''}
<header><a class="brand" href="./"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M5 2h11l5 5v17H5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 2v5h5M9 17l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>${SITE_NAME}</a><nav aria-label="Menu">${t.nav.map(([u, l]) => `<a href="${r}${u}">${l}</a>`).join('')}</nav><div class="lang" aria-label="Language">${switcher}</div></header>
${body.startsWith('<main') ? body : `<main id="main" class="prose">${body}</main>`}
<footer>${t.footer}<br><a href="${r}${t.privacy[0]}">${t.privacy[1]}</a> · <a href="${r}${t.disclaimer[0]}">${t.disclaimer[1]}</a> · <a href="${r}${t.impressum[0]}">${t.impressum[1]}</a> · <a href="https://github.com/GerardD95/eu-einvoice-tool" rel="noopener">GitHub (MIT)</a></footer>
${analytics}
<script src="${r}count.js" data-key="eu-einvoice-tool" defer></script>
</body></html>`;
};

await rm('dist', { recursive: true, force: true });
await mkdir('dist/de', { recursive: true });
await mkdir('dist/nl', { recursive: true });
await cp('src', 'dist/src', { recursive: true });
for (const f of ['style.css', 'app.js', 'count.js', '_headers', '149cfcec0aedd96df5bb1a2a0af5d48d.txt']) await cp(`public/${f}`, `dist/${f}`);
await cp('public/fonts', 'dist/fonts', { recursive: true });

const urls = [];
const homeAlts = Object.fromEntries(LANGS.map((l) => [l, homeSlug(l)]));
for (const lang of LANGS) {
  const t = copy[lang];
  const slug = homeSlug(lang);
  await writeFile(`dist/${slug}index.html`, layout({
    title: t.title, description: t.description, slug, lang, alt: homeAlts,
    body: homeBody(lang, { support: SUPPORT }),
    jsonld: { '@context': 'https://schema.org', '@type': 'WebApplication', name: SITE_NAME, inLanguage: lang, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, url: url(slug) },
  }));
  urls.push({ slug, alts: homeAlts });
}
for (const p of [...pages, ...pagesI18n]) {
  const slug = `${p.slug}.html`;
  const alt = Object.fromEntries(Object.entries(p.alt || {}).map(([l, s]) => [l, `${s}.html`]));
  await writeFile(`dist/${slug}`, layout({ ...p, slug, alt }));
  urls.push({ slug, alts: { [p.lang]: slug, ...alt } });
}
// Old URL kept alive for existing links
await writeFile('dist/e-factuur.html', `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=nl/e-factureren-verplicht.html"><link rel="canonical" href="${url('nl/e-factureren-verplicht.html')}"><meta name="robots" content="noindex"><a href="nl/e-factureren-verplicht.html">E-factureren</a>`);

const entry = (u) => `<url><loc>${url(u.slug)}</loc>${Object.entries(u.alts).map(([l, s]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(s)}"/>`).join('')}</url>`;
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map(entry).join('\n')}\n</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${urls.length} pages for ${SITE}`);
