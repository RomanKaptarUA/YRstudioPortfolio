// Працює лише на Cloudflare Pages: віддає готову сторінку мовою відвідувача.
// Англійські сторінки лежать у корені dist/, решта в папках мов, наприклад dist/uk/ (див. src/build.js).
import { defaultLanguage, detectLanguage } from '../src/data/i18n.js';

async function findPage({ request, env, next }) {
  const lang = detectLanguage({
    cookie: request.headers.get('cookie'),
    country: request.cf?.country ?? request.headers.get('cf-ipcountry'),
    acceptLanguage: request.headers.get('accept-language'),
  });
  if (lang === defaultLanguage) return next();

  const url = new URL(request.url);
  url.pathname = `/${lang}${url.pathname}`;
  const page = await env.ASSETS.fetch(new Request(url, request));
  // Cloudflare сам виправляє /works/2d/ на /works/2d. Беремо це для адреси без /uk
  return page.headers.has('location') ? next() : page;
}

export async function onRequest(context) {
  const page = await findPage(context);
  const response = new Response(page.body, page);
  // Як і в src/app.js: мова залежить від людини й країни, тому сторінки ніде не кешуються
  response.headers.set('Cache-Control', 'no-store');
  return response;
}
