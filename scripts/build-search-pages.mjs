import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const directory = 'dist/portfolio/browser';
const origin = 'https://kotturi.netlify.app';
const pages = JSON.parse(await readFile('src/app/seo-pages.json', 'utf8'));
const template = await readFile(join(directory, 'index.html'), 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const publicPaths = Object.keys(pages).filter(path => path !== 'chat');
const links = publicPaths.map(path => `<a href="/${path}">${escape(pages[path].title)}</a>`).join(' · ');

for (const [path, page] of Object.entries(pages)) {
  const title = escape(page.title);
  const description = escape(page.description);
  const html = template.replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
    .replace(/<meta\s+name="description"[^>]*>/, `<meta name="description" content="${description}">`)
    .replace('</head>', `<link rel="canonical" href="${origin}/${path}"><meta name="robots" content="${path === 'chat' ? 'noindex,follow' : 'index,follow'}"></head>`)
    .replace(/<app-root([^>]*)><\/app-root>/, `<app-root$1><main><h1>${title}</h1><p>${description}</p><nav>${links}</nav></main></app-root>`);
  await mkdir(join(directory, path), { recursive: true });
  await writeFile(join(directory, path, 'index.html'), html);
}

const urls = publicPaths.map(path => `  <url><loc>${origin}/${path}</loc></url>`).join('\n');
await writeFile(join(directory, 'sitemap.xml'), `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile(join(directory, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
