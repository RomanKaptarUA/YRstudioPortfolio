import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { site } from './data/site.js';
import { imageDirs } from './data/content.js';
import pagesRouter from './routes/pages.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(root, 'views'));

// Доступне в усіх шаблонах
app.locals.site = site;

app.use(express.static(path.join(root, 'public')));
// Зображення з усіх папок people/*/images мають спільну адресу /images
for (const dir of imageDirs) app.use('/images', express.static(dir));

app.use('/', pagesRouter);

app.use((req, res) => {
  res.status(404).render('pages/error', {
    title: 'Сторінку не знайдено',
    message: 'Такої сторінки немає.',
  });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).render('pages/error', {
    title: 'Помилка',
    message: 'Щось пішло не так. Спробуйте пізніше.',
  });
});

export default app;
