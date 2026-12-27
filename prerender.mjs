import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { build } from 'vite';

const siteOrigin = process.env.ORYA_SITE_URL ? new URL(process.env.ORYA_SITE_URL) : null;
if (siteOrigin && (!['https:', 'http:'].includes(siteOrigin.protocol) || siteOrigin.username || siteOrigin.password || siteOrigin.search || siteOrigin.hash)) {
  throw new Error('ORYA_SITE_URL must be the public site URL, e.g. https://account.github.io/orya');
}

await build({
  configLoader: 'runner',
  build: {
    ssr: 'main.tsx',
    outDir: 'node_modules/.orya-ssr',
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: 'entry.mjs' } },
  },
});
const { App, metadata, pagePath, pages } = await import('./node_modules/.orya-ssr/entry.mjs');
const template = (await readFile('dist/index.html', 'utf8')).replaceAll(/(href|src)="\.\/(assets|images)\//g, '$1="/$2/');
const escape = (value) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const url = (path) => siteOrigin ? new URL(path, siteOrigin).href : path;
const languages = [0, 1];
const basePath = pagePath('accueil', 0);

for (const page of pages) {
  for (const lang of languages) {
    const path = pagePath(page, lang);
    const outputPath = path.slice(basePath.length);
    const [title, description] = metadata[page][lang];
    const code = lang ? 'ar' : 'fr';
    const markup = renderToString(createElement(App, { page, initialLanguage: lang }));
    const structured = {
      '@context': 'https://schema.org',
      '@type': { accueil: 'WebPage', collection: 'CollectionPage', univers: 'AboutPage', contact: 'ContactPage', plan: 'WebPage' }[page],
      name: title,
      description,
      inLanguage: code,
      ...(siteOrigin ? { url: url(path) } : {}),
      publisher: { '@type': 'Organization', name: 'ORYA', legalName: 'EURL LABO ORYA COMPANY', telephone: '+213540632462' },
    };
    const seo = [
      `<title>${escape(title)}</title>`,
      `<meta name="description" content="${escape(description)}">`,
      '<meta property="og:type" content="website">',
      `<meta property="og:locale" content="${lang ? 'ar_DZ' : 'fr_DZ'}">`,
      `<meta property="og:title" content="${escape(title)}">`,
      `<meta property="og:description" content="${escape(description)}">`,
      ...languages.map((value) => `<link rel="alternate" hreflang="${value ? 'ar' : 'fr'}" href="${escape(url(pagePath(page, value)))}">`),
      `<link rel="alternate" hreflang="x-default" href="${escape(url(pagePath(page, 0)))}">`,
      ...(siteOrigin ? [
        `<link rel="canonical" href="${escape(url(path))}">`,
        `<meta property="og:url" content="${escape(url(path))}">`,
        `<meta property="og:image" content="${escape(url(basePath + 'images/coffrets-1122.webp'))}">`,
        '<meta name="twitter:card" content="summary_large_image">',
      ] : []),
      `<script type="application/ld+json">${JSON.stringify(structured).replaceAll('<', '\\u003c')}</script>`,
    ].join('\n    ');
    const html = template
      .replace('<html lang="fr">', `<html lang="${code}" dir="${lang ? 'rtl' : 'ltr'}">`)
      .replace('<!-- route-metadata -->', () => seo)
      .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
    await mkdir(`dist/${outputPath}`, { recursive: true });
    await writeFile(`dist/${outputPath}index.html`, html);
  }
}

let robots = 'User-agent: *\nAllow: /\n';
if (siteOrigin) {
  const entries = pages.flatMap((page) => languages.map((lang) => {
    const alternates = languages.map((value) => `<xhtml:link rel="alternate" hreflang="${value ? 'ar' : 'fr'}" href="${escape(url(pagePath(page, value)))}" />`);
    return `  <url><loc>${escape(url(pagePath(page, lang)))}</loc>${alternates.join('')}</url>`;
  }));
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`);
  robots += `Sitemap: ${url(basePath + 'sitemap.xml')}\n`;
}
await writeFile('dist/robots.txt', robots);