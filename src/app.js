import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { i18n } from './data/i18n.js';
import { categories, site, studioContacts } from './data/site.js';
import { imageDirs } from './data/content.js';
import pagesRouter from './routes/pages.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(root, 'views'));

// Доступне в усіх шаблонах
app.locals.site = site;
app.locals.categories = categories;
app.locals.studioContacts = studioContacts;

app.use(i18n);
app.use(express.static(path.join(root, 'public')));
// Зображення з усіх папок people/*/images мають спільну адресу /images
for (const dir of imageDirs) app.use('/images', express.static(dir));

// Мова залежить від вибору людини, тому браузер не зберігає сторінки
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
app.use((req, res, next) => {
  res.locals.pageUrl = site.url + req.path;
  next();
});
app.use('/', pagesRouter);

app.use((req, res) => {
  res.status(404).render('pages/error', {
    title: res.locals.t('notFoundTitle'),
    message: res.locals.t('notFoundText'),
  });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).render('pages/error', {
    title: res.locals.t('errorTitle'),
    message: res.locals.t('errorText'),
  });
});

export default app;
