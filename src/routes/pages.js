import { Router } from 'express';
import { contacts, findProject, projects } from '../data/content.js';
import { categories, findCategory } from '../data/site.js';

const router = Router();

// Проєкти всіх вкладок є на кожній сторінці, щоб показувати їх під час наведення
const panels = categories.map((category) => ({
  category,
  projects: projects.filter((p) => p.category === category.slug),
}));

router.get('/', (req, res) => {
  res.render('pages/home', { title: '', current: '', panels, contacts });
});

router.get('/works/:category', (req, res, next) => {
  const category = findCategory(req.params.category);
  if (!category) return next();
  res.render('pages/home', { title: res.locals.tr(category.label), current: category.slug, panels, contacts });
});

router.get('/projects/:slug', (req, res, next) => {
  const project = findProject(req.params.slug);
  if (!project) return next();
  res.render('pages/project', { title: res.locals.tr(project.title), project });
});

export default router;
