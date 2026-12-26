import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { PAGE_PATHS, PAGE_SEO, SITE_URL } from '../src/routes';

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const applyPageSeo = (html: string, page: string, route: string) => {
  const seo = PAGE_SEO[page] || PAGE_SEO.HOME;
  const canonicalUrl = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
  const imageUrl = `${SITE_URL}${seo.image}`;
  const safeTitle = escapeHtml(seo.title);
  const safeDesc = escapeHtml(seo.description);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${imageUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${imageUrl}" />`
    );
};

const output = new URL('../dist/', import.meta.url);
const index = new URL('index.html', output);
const baseHtml = await readFile(index, 'utf8');

await copyFile(index, new URL('404.html', output));
for (const [page, route] of Object.entries(PAGE_PATHS)) {
  if (route === '/') continue;
  const folder = new URL(route.slice(1) + '/', output);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), applyPageSeo(baseHtml, page, route), 'utf8');
  console.log('GitHub Pages entry:', join(route, 'index.html'));
}

