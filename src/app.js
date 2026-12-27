import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { site } from './data/site.js';
import { people } from './data/people/index.js';
import pagesRouter from './routes/pages.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(root, 'views'));

// Доступні в усіх шаблонах
app.locals.site = site;
app.locals.people = people;

app.use(express.static(path.join(root, 'public')));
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
