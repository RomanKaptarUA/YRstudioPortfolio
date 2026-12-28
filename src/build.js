// Складає готовий сайт у dist/ для Cloudflare Pages: npm run build
import { once } from 'node:events';
import { cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import app from './app.js';
import { imageDirs, projects } from './data/content.js';
import { defaultLanguage, languages } from './data/i18n.js';
import { categories } from './data/site.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = path.join(root, 'dist');
const publicDir = path.join(root, 'public');
const visible = (file) => !path.basename(file).startsWith('.');

// Windows і Mac не розрізняють Shop.webp і shop.webp, а Cloudflare розрізняє
async function assertImages() {
  const files = new Set((await Promise.all(imageDirs.map((dir) => readdir(dir)))).flat());
  for (const [slug, url] of projects.flatMap((p) => [[p.slug, p.image], [p.slug, p.cover]])) {
    const name = decodeURIComponent(path.posix.basename(url));
    if (name && !files.has(name)) {
      throw new Error(`Проєкт "${slug}": немає зображення "${name}". Перевірте назву, великі й малі літери теж.`);
    }
  }
}

// Стилі, скрипти й зображення. _routes.json каже Cloudflare віддавати їх напряму, без вибору мови.
async function copyAssets() {
  await cp(publicDir, dist, { recursive: true });
  for (const dir of imageDirs) {
    await cp(dir, path.join(dist, 'images'), { recursive: true, filter: visible });
  }
  const entries = await readdir(publicDir, { withFileTypes: true });
  const paths = entries.map((e) => (e.isDirectory() ? `/${e.name}/*` : `/${e.name}`));
  const routes = { version: 1, include: ['/*'], exclude: [...new Set(['/images/*', ...paths])] };
  await writeFile(path.join(dist, '_routes.json'), JSON.stringify(routes, null, 2));
}

// Відкриває сторінки сайту й зберігає їх: англійські в корінь, решту в папки мов
async function savePages() {
  const pages = [
    ['/', 'index.html'],
    ...categories.map(({ slug }) => [`/works/${slug}`, `works/${slug}.html`]),
    ...projects.map(({ slug }) => [`/projects/${encodeURIComponent(slug)}`, `projects/${slug}.html`]),
    ['/404', '404.html', 404],
  ];
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    for (const [url, file, status = 200] of pages) {
      for (const { code } of languages) {
        const response = await fetch(`http://127.0.0.1:${server.address().port}${url}`, {
          headers: { cookie: `language=${code}` },
        });
        const html = await response.text();
        if (response.status !== status) throw new Error(`Сторінка ${url} (${code}) відповіла ${response.status}`);
        const target = path.join(dist, code === defaultLanguage ? '' : code, file);
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, html);
      }
    }
  } finally {
    server.close();
    server.closeAllConnections();
  }
  return pages.length;
}

await assertImages();
await rm(dist, { recursive: true, force: true, maxRetries: 5 });
await copyAssets();
const count = await savePages();
console.log(`Готово: ${count} сторінок, мов: ${languages.length}, папка dist/`);
